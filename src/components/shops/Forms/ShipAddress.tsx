import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, Checkbox, Stack, ThemeProvider, createTheme, styled } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { usaStates } from 'typed-usa-states';
import { Addressfields } from '../../../FormUtils/addressForm';
import { CountryCode, StateProvinceCode, toGidString, useSetUpShop, useShopBySlug, useUpdateShop } from '../../../api';
import ProgressSpinner from '../../ProgressSpinner';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../../forms/ShippingForm';
import CustomCard from '../../cards/Card';
import { colorTokens } from '../../../theme/color-tokens';
import StoreAddress from './StoreAddress';
import LocalAddress from './LocalAddress';

interface ShipAddressProps {
  isAffiliate?: boolean;
}
const ShipAddress: FC<ShipAddressProps> = ({ isAffiliate }) => {
  const theme = useMemo(() => createTheme(), []);
  const statesArray = usaStates.map(({ abbreviation }) => abbreviation);
  const stateMapping = useMemo(() => {
    return usaStates.reduce((acc, { abbreviation, name }) => {
      acc[abbreviation] = name;
      return acc;
    }, {} as Record<string, string>);
  }, []);


  const { push, query } = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [isStoreFormValid, setIsStoreFormValid] = useState(false);
  const [updateShop] = useUpdateShop();
  const [formState, setFormState] = useState(Addressfields);
  const [StoreformState, setStoreFormState] = useState(Addressfields);
  const [LocalPickupformState, setLocalPickupFormState] = useState(Addressfields);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [isLocalChecked, setIsLocalChecked] = useState(false);

  const [loader, setLoader] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [setUpShop, { loading: shopsetuploading, error }] = useSetUpShop();

  const handleExistingAddress = () => {
    if (shop && shop.shopLocations && shop.shopLocations.nodes) {
      const shippingAddressNode = shop.shopLocations.nodes.find((node) => node.isShippingAddress);
      if (shippingAddressNode) {
        const { address } = shippingAddressNode;
        setFormState({
          streetAddress: { ...formState.streetAddress, value: address.line1 || '' },
          aptSuiteUnit: { ...formState.aptSuiteUnit, value: address.line2 || '' },
          city: { ...formState.city, value: address.cityLocality || '' },
          state: { ...formState.state, value: address.stateProvince || '' },
          zipCode: { ...formState.zipCode, value: address.postalCode || '' }
        });
      } else {
        setFormState(Addressfields);
      }
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
    if (event.target.checked && StoreformState) {
      setFormState({
        streetAddress: { ...formState.streetAddress, value: StoreformState?.streetAddress.value || '' },
        aptSuiteUnit: { ...formState.aptSuiteUnit, value: StoreformState?.aptSuiteUnit.value || '' },
        city: { ...formState.city, value: StoreformState?.city.value || '' },
        state: { ...formState.state, value: StoreformState?.state.value || '' },
        zipCode: { ...formState.zipCode, value: StoreformState?.zipCode.value || '' }
      });
    } else {
      handleExistingAddress();
    }
  };

  useEffect(() => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      handleExistingAddress();
    }
  }, [shop?.shopLocations]);

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${event.target.id} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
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
    if (error) {
      setLoader(false);
      setOpenSnackbar({
        open: true,
        description: String(error?.message) || 'Something went wrong'
      });
    }
  }, [error]);

  const handleSubmit = () => {
    setLoader(true);
    const isValid = validateForm();
    if (isStoreFormValid) {
      if (query.shopSlug && shop) {
        updateShop({
          shopId: toGidString('Shop', shop.id as string),
          address: {
            cityLocality: StoreformState.city.value,
            countryCode: CountryCode.US,
            line1: StoreformState.streetAddress.value,
            line2: StoreformState.aptSuiteUnit.value,
            stateProvince: StoreformState.state.value as StateProvinceCode,
            postalCode: StoreformState.zipCode.value
          }
        }).then(() => {
          if (isValid && !isAffiliate) {
            const { city, streetAddress, state, zipCode } = LocalPickupformState;
            const getValidValue = (field: { value: string; error: string }) => (field.error ? null : field.value);
            const LocalPickupAddressValid =
              getValidValue(city) && getValidValue(streetAddress) && getValidValue(state) && getValidValue(zipCode);
            setUpShop({
              shopId: toGidString('Shop', shop.id as string),
              isSellerGuidelinesAgreed: null,
              isCarierTnCAccepted: null,
              shopType: null,
              shippingAddress: {
                cityLocality: formState.city.value,
                countryCode: CountryCode.US,
                line1: formState.streetAddress.value,
                line2: formState.aptSuiteUnit.value,
                stateProvince: StoreformState.state.value as StateProvinceCode,
                postalCode: formState.zipCode.value
              },
              isLocalPickupEnabled:isLocalChecked,
              contactAddress: LocalPickupAddressValid
                ? {
                    cityLocality: LocalPickupformState.city.value || null,
                    countryCode: CountryCode.US,
                    line1: LocalPickupformState.streetAddress.value || null,
                    line2: LocalPickupformState.aptSuiteUnit.value || null,
                    stateProvince:
                    StoreformState.state.value as StateProvinceCode ?? null,
                    postalCode: LocalPickupformState.zipCode.value || null
                  }
                : null
            }).then(() => {
              push(`/${query.shopSlug}/shopdetails/storetype`);
            });
          } else {
            push(`/${query.shopSlug}/shopdetails/storetype`);
          }
        });
      }
    }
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

  return (
    <ThemeProvider theme={theme}>
      {!shop ? (
        <Box marginTop={'32px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <>
          <StoreAddress
            setStoreFormState={setStoreFormState}
            storeFormState={StoreformState}
            setIsStoreFormValid={setIsStoreFormValid}
          />
          {!isAffiliate && (
            <>
              <CustomCard contentPadding="16px" margin="16px 0px 0px 0px">
                <Box component={'form'} onSubmit={handleSubmit}>
                  <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
                    SHIP FROM ADDRESS
                  </Overline>
                  <Paragraph size="sm" color={colorTokens.textSubtle}>
                    What address will you ship orders from?
                  </Paragraph>
                  <Box display="flex" alignItems="center" justifyContent={'left'} marginBottom={'16px'}>
                    <StyledCheckbox checked={isChecked} onChange={handleCheckboxChange} disabled={!isStoreFormValid} />
                    <Paragraph size="sm">Same as store address</Paragraph>
                  </Box>
                  <Input
                    id="Street address"
                    required
                    label="Street Address"
                    name="StreetAddress"
                    value={formState.streetAddress.value}
                    error={!!formState.streetAddress.error}
                    helperText={formState.streetAddress.error}
                    onChange={(e) => handleChange('streetAddress', e)}
                    disabled={isChecked}
                  />
                  <Input
                    id="Apt, Suite, Unit"
                    label="Apt, Suite, Unit"
                    name="AptSuiteUnit"
                    value={formState.aptSuiteUnit.value}
                    error={!!formState.aptSuiteUnit.error}
                    helperText={formState.aptSuiteUnit.error}
                    onChange={(e) => handleChange('aptSuiteUnit', e)}
                    disabled={isChecked}
                  />
                  <Input
                    id="City"
                    required
                    label="City"
                    name="City"
                    value={formState.city.value}
                    error={!!formState.city.error}
                    helperText={formState.city.error}
                    onChange={(e) => handleChange('city', e)}
                    disabled={isChecked}
                  />
                  <Stack direction={'row'} spacing={3}>
                    <Input
                      id="State"
                      required
                      label="State"
                      name="State"
                      select={true}
                      options={statesArray}
                      margin="0px 8px 0px 0px"
                      value={formState.state.value}
                      error={!!formState.state.error}
                      helperText={formState.state.error}
                      onChange={(e) => handleChange('state', e)}
                      disabled={isChecked}

                    />
                    <Input
                      id="ZIP code"
                      required
                      label="ZIP Code"
                      name="ZIP Code"
                      type="number"
                      value={formState.zipCode.value}
                      error={!!formState.zipCode.error}
                      helperText={formState.zipCode.error}
                      onChange={(e) => handleChange('zipCode', e)}
                      disabled={isChecked}
                    />
                  </Stack>
                </Box>
              </CustomCard>
              <LocalAddress
                setLocalPickupFormState={setLocalPickupFormState}
                storeFormState={StoreformState}
                localPickupFormState={LocalPickupformState}
                setIsLocalChecked={setIsLocalChecked}
                isLocalChecked ={isLocalChecked}
              />
            </>
          )}
          <Box paddingTop={'24px'} paddingBottom={'24px'}>
            <ContainedButton
              fullWidth
              type="submit"
              loading={shopsetuploading || loader}
              size="large"
              disabled={isAffiliate ? !isStoreFormValid : (!isFormValid || !isStoreFormValid)}
              onClick={handleSubmit}
            >
              Continue
            </ContainedButton>
          </Box>
        </>
      )}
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
    </ThemeProvider>
  );
};

export default ShipAddress;

export const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};
  padding-left: 0px;
  &.Mui-checked {
    color: ${colors.purple500};
  }
  & .MuiSvgIcon-root {
    font-size: 28px;
  }
`;
