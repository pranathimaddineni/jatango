import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, Checkbox, Stack, ThemeProvider, createTheme, styled } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { usaStates } from 'typed-usa-states';
import { Addressfields } from '../../../FormUtils/addressForm';
import { colorTokens } from '../../../theme/color-tokens';
import {
  StripeTextFieldCVC,
  StripeTextFieldExpiry,
  StripeTextFieldNumber
} from '../../../componentsV2/inputs/stripeInputs/StripeTextFields';
import { CountryCode, StateProvinceCode, toGidString, useSetUpShop, useShopBySlug } from '../../../api';
import ProgressSpinner from '../../ProgressSpinner';
import { SnackbarStatus } from '../../forms/ShippingForm';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';

interface BillingSetupProps {}

const BillingSetup: FC<BillingSetupProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const statesArray = usaStates.map(({ name }) => name);
  const stateMapping = useMemo(() => {
    return usaStates.reduce((acc, { abbreviation, name }) => {
      acc[abbreviation] = name;
      return acc;
    }, {} as Record<string, string>);
  }, []);
  const { push, query } = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [loader, setLoader] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [formState, setFormState] = useState(Addressfields);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [setUpShop, { loading: shopsetuploading, error }] = useSetUpShop();

  const handleExistingAddress = () => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      const billingAddressNode = shop.shopLocations.nodes.find((node) => node.isBillingAddress);
      if (billingAddressNode) {
        const { address } = billingAddressNode;
        setFormState({
          streetAddress: { ...formState.streetAddress, value: address.line1 || '' },
          aptSuiteUnit: { ...formState.aptSuiteUnit, value: address.line2 || '' },
          city: { ...formState.city, value: address.cityLocality || '' },
          state: { ...formState.state, value: stateMapping[address.stateProvince || ''] || '' },
          zipCode: { ...formState.zipCode, value: address.postalCode || '' }
        });
      } else {
        setFormState(Addressfields);
      }
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
    if (event.target.checked && shop?.address) {
      setFormState({
        streetAddress: { ...formState.streetAddress, value: shop?.address.line1 || '' },
        aptSuiteUnit: { ...formState.aptSuiteUnit, value: shop?.address.line2 || '' },
        city: { ...formState.city, value: shop?.address.cityLocality || '' },
        state: { ...formState.state, value: stateMapping[shop?.address.stateProvince || ''] || '' },
        zipCode: { ...formState.zipCode, value: shop?.address.postalCode || '' }
      });
    } else {
      handleExistingAddress();
    }
  };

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

  useEffect(() => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      const shippingAddressNode = shop.shopLocations.nodes.find((node) => node.isShippingAddress);
      if (!shippingAddressNode) {
        push(`/${query.shopSlug}/shopdetails/store-address`);
      }
    }
  }, [shop?.shopLocations]);

  const handleSubmit = () => {
    setLoader(true);
    const isValid = validateForm();
    if (isValid) {
      if (query.shopSlug && shop) {
        setUpShop({
          shopId: toGidString('Shop', shop.id as string),
          isSellerGuidelinesAgreed: null,
          isCarierTnCAccepted: null,
          shopType: null,
          billingAddress: {
            cityLocality: formState.city.value,
            countryCode: CountryCode.US,
            line1: formState.streetAddress.value,
            line2: formState.aptSuiteUnit.value,
            stateProvince: Object.keys(stateMapping).find(
              (key) => stateMapping[key] === formState.state.value
            ) as StateProvinceCode,
            postalCode: formState.zipCode.value
          }
        }).then(() => {
          push(`/${query.shopSlug}/shopdetails/contactinfo`);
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

  useEffect(() => {
    if (shop?.shopLocations && shop?.shopLocations.nodes) {
      handleExistingAddress();
    }
  }, [shop?.shopLocations]);

  return (
    <ThemeProvider theme={theme}>
      {!shop ? (
        <Box marginTop={'32px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <>
          <Box component={'form'} marginTop={'16px'} onSubmit={handleSubmit}>
            <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault} marginBottom={'16px'}>
              CREDIT CARD INFO
            </Overline>
            <Box marginTop={'8px'} marginBottom={'24px'}>
              <Input
                id="Name on Card"
                required
                label="Name on Card"
                name="NameonCard"
                shrinkLabel
                placeholder="Name on Card"
                //value={formState.streetAddress.value}
                //error={!!formState.streetAddress.error}
                //helperText={formState.streetAddress.error}
                //onChange={(e) => handleChange('streetAddress', e)}
              />

              <StripeTextFieldNumber
                required
                //complete={cardNumber.complete}
                //error={cardNumber.error.state}
                //labelErrorMessage={cardNumber.error.message}
                //onChange={(e) => onElementChange(e)}
              />
              <Stack direction={'row'} spacing={2} marginTop={'16px'}>
                <StripeTextFieldExpiry
                  required
                  //error={cardExpiry.error.state}
                  //labelErrorMessage={cardExpiry.error.message}
                  //onChange={(e) => onElementChange(e)}
                />
                <StripeTextFieldCVC
                  required
                  //error={Boolean(cardCvc.error.state)}
                  //labelErrorMessage={cardCvc.error.message}
                  //onChange={(e) => onElementChange(e)}
                />
              </Stack>
            </Box>
            <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
              BILLING ADDRESS
            </Overline>
            <Box display="flex" alignItems="center" justifyContent={'left'} marginTop={'8px'} marginBottom={'16px'}>
              <StyledCheckbox checked={isChecked} onChange={handleCheckboxChange} />
              <Paragraph size="sm">Same as tax address</Paragraph>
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
            <Box paddingTop={'24px'} paddingBottom={'24px'}>
              <ContainedButton
                fullWidth
                type="submit"
                loading={shopsetuploading || loader}
                size="large"
                disabled={!isFormValid}
                onClick={handleSubmit}
              >
                Continue
              </ContainedButton>
            </Box>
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

export default BillingSetup;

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
