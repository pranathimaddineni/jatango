import React, { useState, FC, Dispatch, SetStateAction, useCallback, useEffect } from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import ButtonBase from '@mui/material/ButtonBase';

import Input from '@/componentsV2/inputs/Input';
import { colorTokens } from '@/theme/color-tokens';
import { Paragraph } from '@/theme/text-variants';
import { useRouter } from 'next/router';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SelectPackage, { sizeUnits } from '../../components/orders/cards/SelectPackage';
import { debounce } from 'lodash';
import ShippingOptions from '../Shipping/ShippingOptions';
import { colors } from '../../theme/colors';
import PackageBox from '../../img/packageBox.svg';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import OutlineButton from '../buttons/OutlineButton';
import FullScreenPopUp from '../../components/Dialogs/FullScreenDialog';
import Close from '@mui/icons-material/Close';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ItemsToPack from '../Shipping/ItemsToPack';
import {
  LengthUnit,
  ShippingPackageType,
  toGidString,
  usePackItems,
  useShipmentRates,
  useShopOrder,
  useUpdatePackage,
  WeightUnit
} from '../../api';
import SaveIcon from '../../img/save.svg';
import Image from 'next/image';
import ContainedButton from '../buttons/ContainedButton';
import RefreshIcon from '@mui/icons-material/Refresh';
import ProgressSpinner from '../../components/ProgressSpinner';
import { SnackbarStatus } from '../../components/forms/ShippingForm';
import SnackbarComponent from '../snackbars/Snackbar';
import ColorBox from '../ColorBox';
import BottomSheet from '../../components/Dialogs/BottomSheet';

const units = ['lbs/oz', 'kg'];
interface PackageCardFormProps {
  setOpenBottomSheet?: Dispatch<SetStateAction<boolean>>;
  packages: any[];
  setPackages: Dispatch<SetStateAction<any[]>>;
  uniquePackage: any;
  headerColor?: string;
  refetch?: () => void;
}

export type ShippingOptionDetails = {
  orderPackageId: string;
  rateId: string;
  shippingFee: string | number;
};

const PackageCardForm: FC<PackageCardFormProps> = ({ packages, setPackages, uniquePackage, headerColor, refetch }) => {
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const [selectPackages, setSelectPackages] = useState(false);
  const [lineItemQuantities, setLineItemQuantities] = useState<any[]>([]);
  const [packItemsModal, setPackItemsModal] = useState(false);
  const [isLineItems, setIsLineItems] = useState(false);
  const [editId, setEditId] = useState('');
  const [showShippingOptions, setShowShippingOptions] = useState<boolean>(false);
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [USPSErrorMessage, setUSPSErrorMessage] = useState('');
  const [packItems, { loading: packItemsLoading }] = usePackItems();
  const [updatePackage, { loading: updatePackageLoading }] = useUpdatePackage();
  const [shipmentRates, { loading: shipmentRatesLoading }] = useShipmentRates();
  const { query } = useRouter();
  const { shopOrder } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));
  const packedPackages = packages?.filter((x) => x.orderFulfilmentLineItems?.length > 0);
  const matchedPackage = packages.find((pkg) => pkg.number === uniquePackage.number);
  const products = shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === 'PICKED');

  const isWeightExceeded = (weightValues: any, weightUnit: string) => {
    if (weightUnit === 'lbs/oz') {
      const pounds = parseFloat(weightValues.lbs) || 0;
      const ounces = parseFloat(weightValues.oz) || 0;
      const totalPounds = pounds + ounces / 16;
      return pounds > 70 || totalPounds > 70;
    } else if (weightUnit === 'kg') {
      return parseFloat(weightValues.kg) > 31.75; // 70 pounds is approximately 31.75 kg
    }
    return false;
  };

  const GetShipmentRates = () => {
    if (shopOrder?.id) {
      shipmentRates({
        shopOrderId: shopOrder?.id,
        orderPackageId: uniquePackage?.orderPackageId
      }).then((res) => {
        if (res) {
          setPackages((prevPackages: any[]) =>
            prevPackages.map((pkg) =>
              pkg.orderPackageId === uniquePackage?.orderPackageId
                ? {
                    ...pkg,
                    shippingOption: res?.rate,
                    amount: res?.rate?.[0]?.amount,
                    rateId: res?.rate?.[0]?.objectId
                  }
                : pkg
            )
          );
          if (res?.errors && res.errors.length > 0) {
            setOpenSnackbar({
              open: true,
              description: res.errors[0].message
            });
          }
        }
      });
    }
  };

  const HandleLengthUnit = (unit: string) => {
    if (unit === 'in' || unit === LengthUnit.INCHES) {
      return LengthUnit.INCHES;
    } else if (unit === 'cm' || unit === LengthUnit.CENTIMETERS) {
      return LengthUnit.CENTIMETERS;
    }
  };

  const HandleUnitValue = (unit: string) => {
    if (unit === 'in' || unit === LengthUnit.INCHES) {
      return 'in';
    } else if (unit === 'cm' || unit === LengthUnit.CENTIMETERS) {
      return 'cm';
    }
  };
  const debouncedUpdatePackage = useCallback(
    debounce((fieldName: string, value: string | number) => {
      setPackages((prevPackages) =>
        prevPackages.map((pkg) => {
          if (pkg.number === uniquePackage.number) {
            let updatedPackage = { ...pkg };
            if (['lbs', 'oz', 'kg'].includes(fieldName)) {
              updatedPackage.weightValues = {
                ...updatedPackage.weightValues,
                [fieldName]: value
              };
            } else if (['length', 'width', 'unit'].includes(fieldName)) {
              updatedPackage.dimensions = {
                ...updatedPackage?.dimensions,
                [fieldName]: value
              };
            } else {
              (updatedPackage as any)[fieldName] = value;
            }

            return updatedPackage;
          }
          return pkg;
        })
      );
    }, 300),
    [uniquePackage?.number, setPackages]
  );

  const isPackageFilled = (pkg: any) => {
    const { weightValues, weightUnit, dimensions, packageType } = pkg;
    const isWeightFilled =
      weightUnit === 'lbs/oz'
        ? parseFloat(weightValues?.lbs) > 0 || parseFloat(weightValues?.oz) > 0 // Changed to OR operator
        : parseFloat(weightValues?.kg) > 0;

    const areDimensionsFilled =
      packageType === ShippingPackageType.POLY_BAG
        ? parseFloat(dimensions?.length) > 0 && parseFloat(dimensions?.width) > 0
        : true;

    return isWeightFilled && areDimensionsFilled;
  };

  const handleUpdatePackage = (packageDetails: any) => {
    const payload: any = {
      shopOrderId: shopOrder?.id,
      orderPackageId: uniquePackage?.orderPackageId
    };

    if (isPackageFilled(packageDetails)) {
      if (packageDetails.weightUnit === 'lbs/oz') {
        payload.primaryWeight = parseFloat(packageDetails.weightValues?.lbs) || 0;
        payload.primaryWeightUnit = WeightUnit.POUNDS;
        payload.secondaryWeight = parseFloat(packageDetails.weightValues?.oz) || 0;
        payload.secondaryWeightUnit = WeightUnit.OUNCES;
      } else if (packageDetails.weightUnit === 'kg') {
        payload.primaryWeight = parseFloat(packageDetails.weightValues?.kg) || 0;
        payload.primaryWeightUnit = WeightUnit.KILOGRAMS;
        payload.secondaryWeight = parseFloat(packageDetails.weightValues?.g) || 0;
        payload.secondaryWeightUnit = WeightUnit.GRAMS;
      }
      if (packageDetails.packageType === ShippingPackageType.POLY_BAG) {
        payload.length = parseFloat(packageDetails.dimensions?.length) || 0;
        payload.width = parseFloat(packageDetails.dimensions?.width) || 0;
        payload.lengthUnit = HandleLengthUnit(packageDetails.dimensions?.unit) || LengthUnit.INCHES;
      }

      try {
        updatePackage(payload).then((res) => {
          if (res?.errors && res.errors.length > 0) {
            setOpenSnackbar({
              open: true,
              description: res.errors[0].message
            });
          }

          if (shopOrder?.id) {
            GetShipmentRates();
          }
        });
      } catch (error: any) {
        setOpenSnackbar({
          open: true,
          description: String(error)
        });
      }
    }
  };

  useEffect(() => {
    if (uniquePackage) {
      const { weightValues, weightUnit } = uniquePackage;
      let totalWeight = 0;

      if (weightUnit === 'lbs/oz') {
        totalWeight = parseFloat(weightValues.lbs || '0') + parseFloat(weightValues.oz || '0') / 16;
      } else if (weightUnit === 'kg') {
        totalWeight = parseFloat(weightValues.kg || '0') * 2.20462; // Convert kg to lbs
      }

      if (totalWeight > 70) {
        setUSPSErrorMessage('Package weight exceeds the USPS shipping weight limit of 70 lbs');
      } else if (totalWeight > 0) {
        setUSPSErrorMessage('');
      }
    }
  }, [uniquePackage]);

  useEffect(() => {
    if (shopOrder?.id && isPackageFilled(uniquePackage) && !Boolean(USPSErrorMessage)) {
      GetShipmentRates();
    }
  }, [shopOrder]);
  // const UpdatePackageDetails = (fieldName: string, event: any) => {
  //   const { value } = event.target;
  //   debouncedUpdatePackage(fieldName, value);
  // };
  const UpdatePackageDetails = (fieldName: string, event: any) => {
    const { value } = event.target;
    debouncedUpdatePackage(fieldName, value);

    const updatedPackage = { ...uniquePackage };
    if (['lbs', 'oz', 'kg'].includes(fieldName)) {
      updatedPackage.weightValues = {
        ...updatedPackage.weightValues,
        [fieldName]: value
      };
    }
  };

  useEffect(() => {
    if (uniquePackage?.orderFulfilmentLineItems.length > 0) {
      setIsLineItems(true);
      setSelectPackages(false);
    } else {
      setIsLineItems(false);
    }
  }, [uniquePackage?.orderFulfilmentLineItems.length]);

  const savePacktems = (quantities: any) => {
    if (shopOrder?.id) {
      packItems({
        shopOrderId: shopOrder?.id,
        orderPackageId: uniquePackage?.orderPackageId,
        orderLineItemQuantities: quantities?.map((x: any) => ({
          orderLineItemId: x?.orderLineItemId,
          quantity: x.quantity
        }))
      }).then(() => {
        refetch?.();
        GetShipmentRates();
        setPackItemsModal(false);
        setEditId('');
      });
    }
  };

  const groupedFulfilmentItems = uniquePackage?.orderFulfilmentLineItems?.reduce((acc: any, item: any) => {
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

  const groupedFulfilmentLineItems = Object.values(groupedFulfilmentItems);
  const unPackedItems = shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === 'PICKED');
  const addRemainingItems = unPackedItems?.reduce((acc: any, item: any) => {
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

  return (
    <>
      <Box>
        <Box
          padding={'16px'}
          border={`1px solid ${colors.gray500}`}
          display={'flex'}
          justifyContent={'space-between'}
          borderRadius={'8px'}
          alignItems={'center'}
        >
          <Box display={'flex'} gap={'16px'} alignItems={'center'}>
            <PackageBox />
            <Box>
              <Paragraph size="md" fontWeight={'bold'}>
                {uniquePackage?.name === 'Soft Pack' ? 'Poly Bag' : uniquePackage?.name}
              </Paragraph>

              <Paragraph size="sm" color={colors.gray700}>
                {uniquePackage?.dimensions?.length}” x {uniquePackage?.dimensions?.width}” x{' '}
                {uniquePackage?.dimensions?.height}”
              </Paragraph>
            </Box>
          </Box>
          <IconButton onClick={() => setOpenBottomSheet(true)}>
            <EditOutlinedIcon />
          </IconButton>
        </Box>
        {(uniquePackage?.orderFulfilmentLineItems?.length > 1 || packages?.length > 0) && (
          <Box padding={'8px'} border={`1px solid ${colors.gray500}`} borderRadius={'8px'} marginTop={'24px'}>
            <Box
              display={'flex'}
              justifyContent={'space-between'}
              alignItems={'center'}
              padding={'8px'}
              onClick={() => setSelectPackages(!selectPackages)}
            >
              <Paragraph size="md">
                Items
                {!isLineItems && (
                  <Paragraph size="2xs" color={colorTokens.borderSelected} component="span" marginLeft={'4px'}>
                    (recommended)
                  </Paragraph>
                )}
              </Paragraph>
              <IconButton
                onClick={() => {
                  isLineItems && setPackItemsModal(true);
                }}
              >
                {isLineItems ? (
                  <EditOutlinedIcon
                    onClick={() => {
                      setEditId(uniquePackage?.orderPackageId);
                    }}
                  />
                ) : selectPackages ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </IconButton>
            </Box>

            {isLineItems ? (
              <Box border={`1px solid ${colorTokens.borderDefault}`} borderRadius={'8px'}>
                {groupedFulfilmentLineItems?.map((item: any, index: number) => {
                  const filteredprod = item;
                  return (
                    filteredprod && (
                      <Box
                        borderBottom={
                          uniquePackage?.orderFulfilmentLineItems > 1 &&
                          index + 1 !== uniquePackage?.orderFulfilmentLineItems.length
                            ? `1px solid ${colorTokens.borderDefault}`
                            : ''
                        }
                        padding={'8px 16px 8px 16px'}
                        display={'flex'}
                        gap={'20px'}
                        alignItems={'center'}
                      >
                        <Paragraph size="md" fontWeight={'bold'}>
                          {item?.quantity}X
                        </Paragraph>
                        {filteredprod?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc ? (
                          <ProductImage
                            src={filteredprod?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                            alt=""
                            height={64}
                            width={64}
                          />
                        ) : (
                          <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
                        )}
                        <Box display="flex" flexDirection="column">
                          <Paragraph size="md" fontWeight={'bold'}>
                            {filteredprod?.orderLineItem?.name}
                          </Paragraph>

                          <Paragraph size="md" variant="body2" mr={'8px'}>
                            {filteredprod.orderLineItem.variant.optionValues?.nodes?.find(
                              (node: any) => (node as { __typename?: string })?.__typename === 'ColorOptionValue'
                            ) && (
                              <>
                                <ColorBox
                                  color={
                                    (
                                      filteredprod.orderLineItem.variant.optionValues.nodes.find(
                                        (node: any) => node?.__typename === 'ColorOptionValue'
                                      ) as { color?: string }
                                    )?.color
                                  }
                                />
                                {
                                  (
                                    filteredprod.orderLineItem.variant.optionValues.nodes.find(
                                      (node: any) =>
                                        (node as { __typename?: string })?.__typename === 'ColorOptionValue'
                                    ) as { label?: string }
                                  )?.label
                                }
                                {', '}
                              </>
                            )}
                            {filteredprod.orderLineItem.variant.optionValues?.nodes?.find(
                              (node: any) => (node as { __typename?: string })?.__typename === 'TextOptionValue'
                            )?.label || ''}
                          </Paragraph>
                        </Box>
                      </Box>
                    )
                  );
                })}
              </Box>
            ) : (
              selectPackages && (
                <Box>
                  <Paragraph size="xs" color={colors.gray700} marginLeft={'8px'}>
                    Add items you want to include in this package.
                  </Paragraph>
                  <DottedBox>
                    {products &&
                    products?.length > 0 &&
                    uniquePackage?.orderFulfilmentLineItems?.length === 0 &&
                    packages?.length - packedPackages?.length === 1 ? (
                      <Box display={'flex'} gap={'8px'}>
                        <OutlineButton
                          color={colorTokens.textDefault}
                          borderColor={colorTokens.textDefault}
                          size="medium"
                          onClick={() => {
                            setPackItemsModal(true);
                          }}
                        >
                          Select Items
                        </OutlineButton>
                        <OutlineButton size="medium" onClick={() => savePacktems(Object.values(addRemainingItems))}>
                          Add Remaining
                        </OutlineButton>
                      </Box>
                    ) : products?.length === 0 ? (
                      <Box display={'inline'}>
                        <Paragraph size="sm" color={colorTokens?.textAlert} textAlign={'center'}>
                          All Items Already Packaged
                        </Paragraph>
                        <Paragraph size="xs" color={colorTokens.textSubtle} textAlign={'center'}>
                          Remove items from other packages to add them here.
                        </Paragraph>
                      </Box>
                    ) : (
                      <OutlineButton onClick={() => setPackItemsModal(true)}>
                        Select Items for Package #{uniquePackage?.number}
                      </OutlineButton>
                    )}
                  </DottedBox>
                </Box>
              )
            )}
          </Box>
        )}
      </Box>
      {uniquePackage?.packageType === ShippingPackageType.POLY_BAG && (
        <Stack paddingTop={'16px'}>
          <Grid container spacing="8px">
            <>
              <Grid item xs={4}>
                <Input
                  required
                  label="Length"
                  name="length"
                  shrinkLabel
                  placeholder="0"
                  type="number"
                  min={0}
                  defaultValue={uniquePackage.dimensions.length}
                  noNegative={true}
                  onChange={(e) => UpdatePackageDetails('length', e)}
                />
              </Grid>
              <Grid item xs={4}>
                <Input
                  required
                  label="Width"
                  name="width"
                  shrinkLabel
                  placeholder="0"
                  type="number"
                  min={0}
                  defaultValue={uniquePackage.dimensions.width}
                  noNegative={true}
                  onChange={(e) => UpdatePackageDetails('width', e)}
                />
              </Grid>
              <Grid item xs={4}>
                <Input
                  label="units"
                  shrinkLabel={true}
                  select={true}
                  options={sizeUnits}
                  defaultValue={HandleUnitValue(uniquePackage.dimensions.unit) || sizeUnits[0]}
                  onChange={(e) => UpdatePackageDetails('unit', e)}
                />
              </Grid>
            </>
          </Grid>
        </Stack>
      )}
      <Stack>
        <Paragraph size="xs" marginBottom={'8px'}>
          Total Weight Including Package
        </Paragraph>
        <Grid container spacing="8px">
          {uniquePackage?.weightUnit === 'lbs/oz' ? (
            <>
              <Grid item xs={4}>
                <Input
                  required={!uniquePackage.weightValues.oz} // Required if oz is empty
                  label="Pounds"
                  name="weightValues.lbs"
                  endIcon={'lbs'}
                  shrinkLabel
                  placeholder="0"
                  type="number"
                  noNegative={true}
                  value={uniquePackage.weightValues.lbs || ''}
                  onChange={(e) => UpdatePackageDetails('lbs', e)}
                  error={Boolean(USPSErrorMessage)}
                />
              </Grid>
              <Grid item xs={4}>
                <Input
                  required={!uniquePackage.weightValues.lbs} // Required if lbs is empty
                  label="Ounces"
                  name="weightValues.oz"
                  endIcon={'oz'}
                  shrinkLabel
                  placeholder="0"
                  type="number"
                  noNegative={true}
                  value={uniquePackage.weightValues.oz || ''}
                  onChange={(e) => UpdatePackageDetails('oz', e)}
                  error={Boolean(USPSErrorMessage)}
                />
              </Grid>
              <Grid item xs={4}>
                <Input
                  label="units"
                  shrinkLabel={true}
                  select={true}
                  options={units}
                  defaultValue={units[0]}
                  onChange={(e) => UpdatePackageDetails('weightUnit', e)}
                />
              </Grid>
              {isWeightExceeded(matchedPackage.weightValues, matchedPackage.weightUnit) && (
                <Box marginLeft={'16px'}>
                  <Paragraph size="sm" color={colorTokens.textAlert} marginTop="8px">
                    Package weight exceeds the USPS shipping weight limit of 70 lbs{' '}
                  </Paragraph>
                </Box>
              )}
            </>
          ) : (
            <>
              <Grid item xs={6}>
                <Input
                  required
                  label="Kilograms"
                  name="Kilograms"
                  endIcon={'kg'}
                  shrinkLabel
                  placeholder="0"
                  type="number"
                  noNegative={true}
                  value={uniquePackage.weightValues.kg || ''}
                  onChange={(e) => UpdatePackageDetails('kg', e)}
                  error={Boolean(USPSErrorMessage)}
                />
              </Grid>
              <Grid item xs={4}>
                <Input
                  label="units"
                  shrinkLabel={true}
                  select={true}
                  options={units}
                  defaultValue={units[1]}
                  onChange={(e) => UpdatePackageDetails('weightUnit', e)}
                />
              </Grid>
              {isWeightExceeded(matchedPackage.weightValues, matchedPackage.weightUnit) && (
                <Box marginLeft={'16px'}>
                  <Paragraph size="sm" color={colorTokens.textAlert} marginTop="8px">
                    Package weight exceeds the USPS shipping weight limit of 70 lbs{' '}
                  </Paragraph>
                </Box>
              )}
            </>
          )}
        </Grid>
      </Stack>
      <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
        <Paragraph size="sm" fontWeight={'bold'} color={colorTokens.textDefault}>
          Shipping Service:
        </Paragraph>
        {uniquePackage?.shippingOption && uniquePackage?.shippingOption?.length > 0 && (
          <Box display={'flex'} gap={'8px'}>
            <Box>
              <IconButton size="small" onClick={() => handleUpdatePackage(uniquePackage)}>
                {updatePackageLoading ? <ProgressSpinner size="1rem" /> : <RefreshIcon />}
              </IconButton>
            </Box>
            <Box>
              <OutlineButton
                size="small"
                onClick={() => {
                  setShowShippingOptions(true);
                }}
              >
                See More
              </OutlineButton>
            </Box>
          </Box>
        )}
      </Box>
      <BottomSheet
        title={'Shipping Options'}
        open={showShippingOptions}
        leftButton={
          <StyledIconButton onClick={() => setShowShippingOptions(false)}>
            <BackIcon />
          </StyledIconButton>
        }
        bodyColor={colors.white}
        onClose={() => setShowShippingOptions(false)}
        children={uniquePackage?.shippingOption?.map((item: any, index: number) => {
          return (
            <Box key={index}>
              <ShippingOptions
                rate={item}
                package={uniquePackage}
                packages={packages}
                setPackages={setPackages}
                index={index}
                setShowShippingOptions={setShowShippingOptions}
              />
            </Box>
          );
        })}
      />
      {uniquePackage?.shippingOption || (uniquePackage?.rate && uniquePackage?.shippingOption?.length > 0) ? (
        <Box>
          <ShippingOptions
            rate={uniquePackage?.rate || uniquePackage?.shippingOption?.[0]}
            package={uniquePackage}
            packages={packages}
            setPackages={setPackages}
            lowest={true}
          />
        </Box>
      ) : (
        <SelectShipping key={matchedPackage.number}>
          {shipmentRatesLoading ? (
            <ProgressSpinner size="1rem" />
          ) : (
            <Box>
              <Box display={'flex'} justifyContent={'center'} paddingBottom={'8px'}>
                <ContainedButton
                  size="small"
                  // color="white" Throwing an error. Color is already white by default
                  disabled={!isPackageFilled(matchedPackage) || Boolean(USPSErrorMessage)}
                  onClick={() => handleUpdatePackage(uniquePackage)}
                  loading={updatePackageLoading}
                >
                  Generate
                </ContainedButton>
              </Box>
              <Paragraph size="xs" color={colorTokens.textSubtle}>
                Enter required fields(*) to see your options
              </Paragraph>
            </Box>
          )}
        </SelectShipping>
      )}

      <FullScreenPopUp
        heading={'Pack Order'}
        open={packItemsModal}
        iconPosition="left"
        bodyColor={'white'}
        Icon={<Close />}
        onClose={() => {
          setPackItemsModal(false);
          setEditId('');
        }}
        children={
          <>
            <ItemsToPack
              shopOrder={shopOrder}
              packageNumber={uniquePackage?.number}
              showPacked={uniquePackage?.orderFulfilmentLineItems?.length > 0}
              headerColor={headerColor}
              setLineItemQuantities={setLineItemQuantities}
              editId={editId}
              uniquePackage={uniquePackage}
            />
            <Box padding={'16px'}>
              <OutlineButton
                size="large"
                fullWidth
                onClick={() => savePacktems(lineItemQuantities)}
                disabled={lineItemQuantities?.map((x) => x?.orderLineItemId).length === 0}
                loading={packItemsLoading}
              >
                <Box marginRight={'4px'} display={'flex'} alignItems={'center'}>
                  <SaveIcon />
                </Box>{' '}
                Save Package
              </OutlineButton>
            </Box>
          </>
        }
        ContentPadding="0px"
      />
      {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity="error"
            onClose={() => {
              setOpenSnackbar(defaultSnackbarStatus);
            }}
            description={openSnackbar.description}
          />
        </>
      )}
      <SelectPackage
        refetch={refetch}
        packages={packages}
        setPackages={setPackages}
        openBottomSheet={openBottomSheet}
        setOpenBottomSheet={setOpenBottomSheet}
        orderPackageId={uniquePackage?.orderPackageId}
      />
    </>
  );
};

export default PackageCardForm;

const SelectShipping = styled(Box)(() => ({
  backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23D4D7E8' stroke-width='4' stroke-dasharray='10%2c10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
  height: '106px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));

const DottedBox = styled(Box)`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23D4D7E8' stroke-width='4' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
  padding-top: 28px;
  padding-bottom: 28px;
  margin-top: 8px;
  display: flex;
  justify-content: center;
`;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;

const BackIcon = styled(ArrowBack)(() => ({
  fill: colors.black
}));

const StyledIconButton = styled(ButtonBase)(() => ({
  height: '100%',
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  padding: '0 16px'
}));
