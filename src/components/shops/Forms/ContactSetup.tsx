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
import { ShopContactInfo } from '../../../FormUtils/ShopContactInfo';
import { CountryCode, StateProvinceCode, toGidString, useSetUpShop, useShopBySlug } from '../../../api';
import ProgressSpinner from '../../ProgressSpinner';
import { SnackbarStatus } from '../../forms/ShippingForm';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import OutlineButton from '../../../componentsV2/buttons/OutlineButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '../../../img/bin.svg';
import { useUser } from '@auth0/nextjs-auth0';

interface ContactSetupProps {}

const ContactSetup: FC<ContactSetupProps> = ({}) => {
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
  const [loader, setLoader] = useState(false);
  const [showAdress, setShowAdress] = useState(false);
  const [isContactChecked, setIsContactChecked] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [formState, setFormState] = useState({ ...Addressfields, ...ShopContactInfo });
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [setUpShop, { loading: shopsetuploading, error }] = useSetUpShop();
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
    if (event.target.checked && shop?.address) {
      setFormState({
        ...formState,
        streetAddress: { ...formState.streetAddress, value: shop?.address.line1 || '' },
        aptSuiteUnit: { ...formState.aptSuiteUnit, value: shop?.address.line2 || '' },
        city: { ...formState.city, value: shop?.address.cityLocality || '' },
        state: { ...formState.state, value: stateMapping[shop?.address.stateProvince || ''] || '' },
        zipCode: { ...formState.zipCode, value: shop?.address.postalCode || '' }
      });
    } else {
      setFormState({ ...formState, ...Addressfields });
    }
  };

  const handleContactCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsContactChecked(event.target.checked);
    if (event.target.checked && shop?.address) {
      setFormState({
        ...formState,
        contactEmail: { ...formState.contactEmail, value: shop?.contactEmail || '' },
        contactPhoneNumber: { ...formState.contactPhoneNumber, value: shop?.phone?.slice(2, 12) || '' }
      });
    } else {
      setFormState({ ...formState, ...ShopContactInfo });
    }
  };

  useEffect(() => {
    if (shop && shop.shopLocations && shop.shopLocations.nodes) {
      const contactAddressNode = shop.shopLocations.nodes.find((node) => node.isContactAddress);
      if (contactAddressNode) {
        const { address } = contactAddressNode;
        setFormState({
          streetAddress: { ...formState.streetAddress, value: address.line1 || '' },
          aptSuiteUnit: { ...formState.aptSuiteUnit, value: address.line2 || '' },
          city: { ...formState.city, value: address.cityLocality || '' },
          state: { ...formState.state, value: stateMapping[address.stateProvince || ''] || '' },
          zipCode: { ...formState.zipCode, value: address.postalCode || '' },
          contactEmail: { ...formState.contactEmail, value: shop?.contactEmail || '' },
          contactPhoneNumber: { ...formState.contactPhoneNumber, value: shop?.phone?.slice(2, 12) || '' }
        });
      } else {
        setFormState({ ...Addressfields, ...ShopContactInfo });
      }
    }
  }, [shop?.shopLocations]);

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { regex, errorMessage } = formState[fieldName];
    if (regex && !regex.test(value)) {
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
    if (query.shopSlug && shop) {
      const { contactEmail, contactPhoneNumber, city, streetAddress, aptSuiteUnit, state, zipCode } = formState;
      const getValidValue = (field: { value: string; error: string }) => (field.error ? null : field.value);
      const contactAddressValid =
        getValidValue(city) && getValidValue(streetAddress) && getValidValue(state) && getValidValue(zipCode);
      setUpShop({
        shopId: toGidString('Shop', shop.id as string),
        isSellerGuidelinesAgreed: null,
        isCarierTnCAccepted: null,
        shopType: null,
        contactEmail: getValidValue(contactEmail),
        phone: getValidValue(contactPhoneNumber) ? `+1${contactPhoneNumber.value}` : null,
        contactAddress: contactAddressValid
          ? {
              cityLocality: getValidValue(city),
              countryCode: CountryCode.US,
              line1: getValidValue(streetAddress),
              line2: getValidValue(aptSuiteUnit),
              stateProvince:
                (Object.keys(stateMapping).find((key) => stateMapping[key] === state.value) as StateProvinceCode) ||
                null,
              postalCode: getValidValue(zipCode)
            }
          : null
      }).then(() => {
        push(`/${query.shopSlug}/financialsetup`);
      });
    }
  };

  useEffect(() => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      const shippingAddressNode = shop.shopLocations.nodes.find((node) => node.isShippingAddress);
      if (!shippingAddressNode) {
        push(`/${query.shopSlug}/shopdetails/store-address`);
      }
    }
  }, [shop?.shopLocations]);

  useEffect(() => {
    validateForm();
  }, [formState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in formState) {
      const value = formState[field as keyof typeof formState].value;
      const error = formState[field as keyof typeof formState].error;
      if (!value.trim() || error) {
        isValid = false;
        break;
      }
    }
    return isValid;
  };

  const handleRemoveAddress = () => {
    setFormState({ ...formState, ...Addressfields });
    setShowAdress(false);
  };

  return (
    <ThemeProvider theme={theme}>
      {!shop ? (
        <Box marginTop={'32px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <>
          <Box component={'form'} marginTop={'16px'} onSubmit={handleSubmit}>
            <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
              COMMUNICATION
            </Overline>
            <Box display="flex" alignItems="center" justifyContent={'left'} marginTop={'8px'} marginBottom={'16px'}>
              <StyledCheckbox checked={isContactChecked} onChange={handleContactCheckboxChange} />
              <Paragraph size="sm">Use same account phone and email address</Paragraph>
            </Box>
            <Box marginTop={'8px'} marginBottom={'24px'}>
              <Input
                id="Contact Email"
                label="Contact Email"
                name="contactEmail"
                type="email"
                value={formState.contactEmail.value}
                error={!!formState.contactEmail.error}
                helperText={formState.contactEmail.error}
                onChange={(e) => handleChange('contactEmail', e)}
                disabled={isContactChecked}
              />
              <Input
                id="Contact Phone Number"
                label="Contact Phone Number"
                name="contactPhoneNumber"
                type="number"
                value={formState.contactPhoneNumber.value}
                error={!!formState.contactPhoneNumber.error}
                helperText={formState.contactPhoneNumber.error}
                onChange={(e) => handleChange('contactPhoneNumber', e)}
                disabled={isContactChecked}
              />
            </Box>
            {!showAdress ? (
              <Box display={'flex'} justifyContent={'center'} marginTop={'8px'} marginBottom={'32px'}>
                <OutlineButton onClick={() => setShowAdress(true)} width="176px" size="small">
                  <AddIcon />
                  Store Address
                </OutlineButton>
              </Box>
            ) : (
              <>
                <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                  <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
                    STORE ADDRESS
                  </Overline>
                  <OutlineButton
                    onClick={() => handleRemoveAddress()}
                    size="small"
                    width="40px"
                    borderColor={colorTokens.borderAlert}
                  >
                    <RemoveIcon />
                  </OutlineButton>
                </Box>
                <Box display="flex" alignItems="center" justifyContent={'left'} marginTop={'8px'} marginBottom={'16px'}>
                  <StyledCheckbox checked={isChecked} onChange={handleCheckboxChange} />
                  <Paragraph size="sm">Same as tax address</Paragraph>
                </Box>
                <Input
                  id="Street address"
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
              </>
            )}
            <Box paddingTop={'24px'} paddingBottom={'24px'}>
              <ContainedButton
                fullWidth
                type="submit"
                loading={shopsetuploading || loader}
                size="large"
                onClick={handleSubmit}
              >
                Finish Seller Details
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

export default ContactSetup;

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
