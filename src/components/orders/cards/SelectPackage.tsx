import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import BottomSheet from '../../Dialogs/BottomSheet';
import { colors } from '../../../theme/colors';
import IconButton from '../../../componentsV2/buttons/IconButtons/IconButton';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import { styled } from '@mui/material/styles';

import { colorTokens } from '../../../theme/color-tokens';
import WestIcon from '@mui/icons-material/West';
import { useRouter } from 'next/router';
import {
  LengthUnit,
  toGidString,
  useCreateCustomPackage,
  useCreatePackage,
  useShippingPackagesForShop,
  useShopBySlug,
  useShopOrder,
  useUpdatePackage
} from '../../../api';
import { PackageCardFieldsType, SizeUnitTypes } from '../../../FormUtils/packageCardForm';
import { customPackageForm } from '../../../FormUtils/customPackageForm';
import PackagesList from '../PackagesList';

interface SelectPackageProps {
  openBottomSheet: boolean;
  setOpenBottomSheet: (value: boolean) => void;
  onClosesheet?: () => void;
  packages?: PackageCardFieldsType[];
  setPackages?: Dispatch<SetStateAction<PackageCardFieldsType[]>>;
  orderPackageId?: string;
  refetch?: () => void;
}

export const sizeUnits: SizeUnitTypes[] = ['in', 'cm'];

const SelectPackage: FC<SelectPackageProps> = ({
  openBottomSheet,
  setOpenBottomSheet,
  onClosesheet,
  packages,
  setPackages,
  orderPackageId,
  refetch
}) => {
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { shopOrder } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));
  const { shippingPackagesForShop } = useShippingPackagesForShop(shop ? shop?.id : '');
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(customPackageForm);
  const [createCustomPackage, { loading }] = useCreateCustomPackage();
  const [createPackage, { loading: createPackageLoading }] = useCreatePackage();
  const [updatePackage] = useUpdatePackage();
  const [USPSErrorMessage, setUSPSErrorMessage] = useState('');

  const handlePackageUpdate = async (packageId: string, custom: boolean) => {
    if (packages && setPackages && orderPackageId) {
      if (shopOrder?.id) {
        updatePackage({
          shopOrderId: shopOrder?.id,
          carrierPackageId: packageId,
          orderPackageId: orderPackageId,
          isCustomPackage: custom
        }).then(() => {
          setOpenBottomSheet(false);
          refetch?.();
        });
      }
    } else {
      if (shopOrder?.id) {
        createPackage({
          shopOrderId: shopOrder?.id,
          carrierPackageId: packageId,
          isCustomPackage: custom
        }).then(() => {
          push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
        });
      }
    }
  };

  const validateDimensions = (length: number, width: number, height: number, unit: string) => {
    const inchConversion = unit === 'cm' ? 0.393701 : 1;
    const lengthInches = length * inchConversion;
    const widthInches = width * inchConversion;
    const heightInches = height * inchConversion;

    const girth = 2 * (widthInches + heightInches);
    const lengthPlusGirth = lengthInches + girth;

    if (lengthPlusGirth > 108) {
      return unit === 'cm'
        ? `Package dimensions exceed the USPS limit. Combined length and girth cannot exceed 108 in (274 cm).
        `
        : `Package dimensions exceed the USPS limit. Combined length and girth cannot exceed 108 in (274 cm).
          `;
    }

    const minThickness = unit === 'cm' ? 0.01778 : 0.007;
    if (length < minThickness || width < minThickness || height < minThickness) {
      return unit === 'cm'
        ? `All dimensions must be at least 0.01778 cm thick`
        : `All dimensions must be at least 0.007 inches thick`;
    }

    return '';
  };

  const UpdatePackage = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${event.target.id} is required.`;
    }

    if (['length', 'width', 'height', 'lengthUnit'].includes(fieldName)) {
      const newFormState = {
        ...formState,
        [fieldName]: { ...formState[fieldName], value }
      };
      const dimensionError = validateDimensions(
        parseFloat(newFormState.length.value),
        parseFloat(newFormState.width.value),
        parseFloat(newFormState.height.value),
        newFormState.lengthUnit.value
      );
      if (dimensionError) {
        setUSPSErrorMessage(dimensionError);
      } else {
        setUSPSErrorMessage('');
      }
    }

    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  useEffect(() => {
    validateForm();
  }, [formState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in formState) {
      const value = formState[field as keyof typeof formState].value;
      const error = formState[field as keyof typeof formState].error;
      const required = formState[field as keyof typeof formState].required;
      if (required && (!value.trim() || error)) {
        isValid = false;
        break;
      }
    }
    setIsFormValid(isValid);
    return isValid;
  };

  const HandleLengthUnit = (unit: string) => {
    if (unit === 'in' || unit === LengthUnit.INCHES) {
      return LengthUnit.INCHES;
    } else if (unit === 'cm' || unit === LengthUnit.CENTIMETERS) {
      return LengthUnit.CENTIMETERS;
    }
  };

  const handleSaveCustomPackage = () => {
    if (shop?.id) {
      createCustomPackage({
        shopId: shop?.id,
        userPackageCreateRequest: {
          height: parseFloat(formState.height.value),
          length: parseFloat(formState.length.value),
          lengthUnit: HandleLengthUnit(formState.lengthUnit.value) as LengthUnit,
          width: parseFloat(formState.length.value),
          name: formState.name.value as string
        }
      }).then((res) => {
        if (res?.shippingUserPackage?.id && shopOrder) {
          if (orderPackageId) {
            updatePackage({
              shopOrderId: shopOrder?.id,
              carrierPackageId: res?.shippingUserPackage?.id,
              orderPackageId: orderPackageId,
              isCustomPackage: true
            }).then(() => {
              refetch?.();
            });
          } else {
            createPackage({
              shopOrderId: shopOrder?.id,
              carrierPackageId: res?.shippingUserPackage?.id,
              isCustomPackage: true
            }).then(() => {
              push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
            });
          }
        }
      });
    }
  };

  const groupPackages = shippingPackagesForShop?.carrierPackages?.reduce((acc, item) => {
    const { packageType } = item;
    if (!acc[packageType]) {
      acc[packageType] = [];
    }
    acc[packageType].push(item);
    return acc;
  }, {} as Record<string, typeof shippingPackagesForShop['carrierPackages'][0][]>);

  return (
    <>
      <BottomSheet
        contentPadding="0px"
        bodyColor={colors.white}
        fullScreen
        title="Select Package"
        open={openBottomSheet}
        onClose={() => (onClosesheet ? onClosesheet() : setOpenBottomSheet(false))}
        leftButton={
          <IconButton onClick={() => (onClosesheet ? onClosesheet() : setOpenBottomSheet(false))}>
            <Box marginLeft={'24px'}>
              <WestIcon />
            </Box>
          </IconButton>
        }
      >
        <PackagesList
          setOpenBottomSheet={setOpenBottomSheet}
          packages={packages}
          setPackages={setPackages}
          orderPackageId={orderPackageId}
          refetch={refetch}
        />
      </BottomSheet>
    </>
  );
};

export default SelectPackage;

export const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};
  &.Mui-checked {
    color: ${colors.purple500};
  }
  & .MuiSvgIcon-root {
    font-size: 28px;
  }
  &.MuiCheckbox-indeterminate .MuiSvgIcon-root {
    color: ${colorTokens.iconAccent};
  }
`;
