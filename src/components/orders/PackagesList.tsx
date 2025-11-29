import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import BottomSheet from '../Dialogs/BottomSheet';
import { colors } from '../../theme/colors';
import IconButton from '../../componentsV2/buttons/IconButtons/IconButton';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Overline, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import DefaultPackageImage from '@/img/default-package-img.png';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import WestIcon from '@mui/icons-material/West';
import FilterChip from '../../componentsV2/chips/FilterChip';
import { useRouter } from 'next/router';
import {
  LengthUnit,
  toGidString,
  useCreateCustomPackage,
  useCreatePackage,
  usePackItems,
  useShippingPackagesForShop,
  useShopBySlug,
  useShopOrder,
  useUpdatePackage
} from '../../api';
import { PackageCardFieldsType, SizeUnitTypes } from '../../FormUtils/packageCardForm';
import Input from '../../componentsV2/inputs/Input';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { customPackageForm } from '../../FormUtils/customPackageForm';
import FullWidthFloatingButton from '../Buttons/FullWidthFloatingButton';

interface PackagesListProps {
  setOpenBottomSheet?: (value: boolean) => void;
  packages?: PackageCardFieldsType[];
  setPackages?: Dispatch<SetStateAction<PackageCardFieldsType[]>>;
  orderPackageId?: string;
  refetch?: () => void;
}

export const sizeUnits: SizeUnitTypes[] = ['in', 'cm'];

const PackagesList: FC<PackagesListProps> = ({
  setOpenBottomSheet,
  packages,
  setPackages,
  orderPackageId,
  refetch
}) => {
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { shopOrder } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));
  const { shippingPackagesForShop } = useShippingPackagesForShop(shop ? shop?.id : '');
  const [openCustomPackage, setOpenCustomPackage] = useState(false);
  const [saveCustomPackage, setSaveCustomPackage] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(customPackageForm);
  const [createCustomPackage, { loading }] = useCreateCustomPackage();
  const [createPackage, { loading: createPackageLoading }] = useCreatePackage();
  const [updatePackage] = useUpdatePackage();
  const [USPSErrorMessage, setUSPSErrorMessage] = useState('');
  const [packItems, { loading: packItemsLoading }] = usePackItems();

  const unPackedItems = shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === 'PICKED');
  const addAllItems = unPackedItems?.reduce((acc: any, item: any) => {
    const id = item.orderLineItem?.id;
    if (!acc[id]) {
      acc[id] = {
        ...item,
        quantity: item.quantity
      };
    } else {
      acc[id].quantity += item.quantity;
    }
    return acc;
  }, {});

  const handlePackageUpdate = async (packageId: string, custom: boolean) => {
    if (packages && setPackages && orderPackageId) {
      if (shopOrder?.id) {
        updatePackage({
          shopOrderId: shopOrder?.id,
          carrierPackageId: packageId,
          orderPackageId: orderPackageId,
          isCustomPackage: custom
        }).then(() => {
          setOpenBottomSheet?.(false);
          refetch?.();
        });
      }
    } else {
      if (shopOrder?.id) {
        createPackage({
          shopOrderId: shopOrder?.id,
          carrierPackageId: packageId,
          isCustomPackage: custom
        }).then((res) => {
          if (shopOrder?.id && res?.orderPackage?.id) {
            const quantities = Object.values(addAllItems);
            packItems({
              shopOrderId: shopOrder?.id,
              orderPackageId: res?.orderPackage?.id,
              orderLineItemQuantities: quantities?.map((x: any) => ({
                orderLineItemId: x?.orderLineItemId,
                quantity: x.quantity
              }))
            });
          }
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
          width: parseFloat(formState.width.value),
          name: formState.name.value as string
        }
      }).then((res) => {
        if (res?.shippingUserPackage?.id && shopOrder) {
          setOpenBottomSheet?.(false);
          if (orderPackageId) {
            updatePackage({
              shopOrderId: shopOrder?.id,
              carrierPackageId: res?.shippingUserPackage?.id,
              orderPackageId: orderPackageId,
              isCustomPackage: true
            }).then(() => {
              setOpenCustomPackage(false);
              refetch?.();
            });
          } else {
            createPackage({
              shopOrderId: shopOrder?.id,
              carrierPackageId: res?.shippingUserPackage?.id,
              isCustomPackage: true
            }).then(() => {
              setOpenCustomPackage(false);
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

  const handleCloseCustomPackage = () => {
    setFormState(customPackageForm);
    setOpenCustomPackage(false);
  };

  const getPackageColors = (tag: string) => {
    const normalizedTag = tag?.toLowerCase().trim();

    switch (true) {
      case normalizedTag.includes('priority mail flat rate'):
        return {
          backgroundColor: colors.green100,
          textColor: colorTokens.textSuccess
        };
      case normalizedTag.includes('priority mail'):
        return {
          backgroundColor: colors.orange100,
          textColor: colorTokens.textAccent
        };
      default:
        return {
          backgroundColor: colors.purple100,
          textColor: colors.purple700
        };
    }
  };

  return (
    <>
      <Stack paddingBottom={'84px'}>
        <FullWidthFloatingButton
          text={'Custom Package'}
          icon={<AddOutlinedIcon className="white-icon" />}
          onClick={() => {
            setOpenCustomPackage(true);
          }}
        />

        {shippingPackagesForShop?.userPackages && shippingPackagesForShop?.userPackages?.length > 0 && (
          <>
            <Box
              bgcolor={colors.gray100}
              paddingLeft={'16px'}
              paddingTop={'4px'}
              paddingBottom={'4px'}
              display={'flex'}
              alignItems={'start'}
              flexDirection={'column'}
            >
              <Overline size="sm" textAlign={'start'}>
                CUSTOM
              </Overline>
              <Paragraph size="sm">
                Use custom packaging when using your own boxes and for Ground Advantage shipping rates
              </Paragraph>
            </Box>
            {shippingPackagesForShop?.userPackages?.map((item, index) => (
              <Grid
                key={index}
                padding={'16px'}
                display={'flex'}
                gap={'16px'}
                borderBottom={`1px solid ${colors.gray500}`}
                onClick={() => handlePackageUpdate?.(item.id, true)}
              >
                <Grid item xs={3}>
                  <img src={DefaultPackageImage.src} />
                </Grid>
                <Grid item xs={8}>
                  <FilterChip
                    label={'Custom Package'}
                    labelSize="2xs"
                    fontWeight="bold"
                    backgroundColor={colors.purple100}
                    color={colorTokens.textPrimary}
                    border={'none'}
                  />
                  <Paragraph size="lg" fontWeight="bold" marginTop={'4px'}>
                    {item?.name}
                  </Paragraph>
                  <Paragraph size="sm" color={colors.gray700}>
                    {`${item?.dimensions?.length}" x ${item?.dimensions?.width}" x ${item?.dimensions?.height}"`}
                  </Paragraph>
                </Grid>
              </Grid>
            ))}
          </>
        )}
        {groupPackages &&
          Object.keys(groupPackages)
            .sort((a, b) => {
              if (a === 'POLY_BAG') return -1;
              if (b === 'POLY_BAG') return 1;
              return a.localeCompare(b);
            })
            .map((groupKey) => (
              <>
                <Box
                  height={'29px'}
                  bgcolor={colors.gray100}
                  paddingLeft={'16px'}
                  display={'flex'}
                  alignItems={'center'}
                >
                  <Overline size="sm" textAlign={'start'}>
                    {groupKey.replace(/_/g, ' ')}
                  </Overline>
                </Box>
                {groupPackages[groupKey]?.map((item, index) => (
                  <Grid
                    padding={'16px'}
                    display={'flex'}
                    gap={'16px'}
                    borderBottom={`1px solid ${colors.gray500}`}
                    onClick={() => handlePackageUpdate?.(item?.id, false)}
                  >
                    <Grid item xs={3}>
                      <img
                        src={item?.imageUrl || DefaultPackageImage.src}
                        width={72}
                        height={72}
                        style={{ objectFit: 'contain' }}
                      />
                    </Grid>

                    <Grid item xs={8}>
                      <FilterChip
                        label={item?.tag || ''}
                        labelSize="2xs"
                        fontWeight="bold"
                        backgroundColor={
                          item?.packageType === 'POLY_BAG'
                            ? colors.yellow100
                            : getPackageColors(item?.tag ?? '').backgroundColor
                        }
                        color={
                          item?.packageType === 'POLY_BAG'
                            ? colorTokens.textWarning
                            : getPackageColors(item?.tag ?? '').textColor
                        }
                        border={'none'}
                      />

                      <Paragraph size="lg" fontWeight="bold" marginTop={'4px'}>
                        {item?.packageType === 'POLY_BAG' ? 'Poly Bag' : item?.name}
                      </Paragraph>
                      <Paragraph size="sm" color={colors.gray700}>
                        {item?.packageType === 'POLY_BAG'
                          ? 'Any Size'
                          : `${item?.dimensions?.length}" x ${item?.dimensions?.width}" x ${item?.dimensions?.height}"`}
                      </Paragraph>
                    </Grid>
                  </Grid>
                ))}
              </>
            ))}
        <BottomSheet
          contentPadding="0px"
          bodyColor={colors.white}
          title="Custom Package"
          open={openCustomPackage}
          onClose={() => handleCloseCustomPackage()}
          leftButton={
            <IconButton onClick={() => handleCloseCustomPackage()}>
              <Box marginLeft={'24px'}>
                <WestIcon />
              </Box>
            </IconButton>
          }
        >
          <Box padding={'16px'}>
            <Input label="Name Your Package" size="medium" required onChange={(e) => UpdatePackage('name', e)} />
            <Paragraph size="xs" paddingLeft={'16px'} paddingRight={'16px'}>
              Please provide a name for this package size
            </Paragraph>
            <Stack direction="row" columnGap="8px" marginTop={'24px'} marginBottom={'16px'}>
              {(['length', 'width', 'height', 'lengthUnit'] as Array<'length' | 'width' | 'height' | 'lengthUnit'>).map(
                (dimension) => (
                  <Input
                    margin="0px"
                    required={dimension === 'lengthUnit' ? false : true}
                    label={
                      dimension === 'lengthUnit'
                        ? 'Units'
                        : dimension.charAt(0).toUpperCase() + dimension.slice(1).toLowerCase()
                    }
                    name={`packageSize.dimensions.${dimension}`}
                    shrinkLabel={true}
                    placeholder="0"
                    type="number"
                    select={dimension === 'lengthUnit'}
                    options={dimension === 'lengthUnit' ? sizeUnits : undefined}
                    defaultValue={dimension === 'lengthUnit' ? 'in' : ''}
                    onChange={(e) => UpdatePackage(dimension, e)}
                    error={dimension !== 'lengthUnit' && Boolean(USPSErrorMessage)}
                  />
                )
              )}
            </Stack>
            {USPSErrorMessage && (
              <Paragraph size="xs" color={colors.red500} marginBottom={'16px'}>
                {USPSErrorMessage}
              </Paragraph>
            )}

            <Box display={'flex'} alignItems={'center'} marginBottom={'16px'}>
              <StyledCheckbox checked={saveCustomPackage} onClick={() => setSaveCustomPackage(!saveCustomPackage)} />
              <Paragraph size="sm">Save this package to be used for future orders</Paragraph>
            </Box>
            <ContainedButton
              fullWidth
              size="large"
              disabled={!isFormValid || Boolean(USPSErrorMessage)}
              loading={loading || createPackageLoading}
              onClick={() => {
                handleSaveCustomPackage();
              }}
            >
              Continue
            </ContainedButton>
          </Box>
        </BottomSheet>
      </Stack>
    </>
  );
};

export default PackagesList;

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
