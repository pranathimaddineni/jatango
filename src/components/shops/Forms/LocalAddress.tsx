import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, Checkbox, Stack, ThemeProvider, createTheme, styled } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import { useRouter } from 'next/router';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { usaStates } from 'typed-usa-states';
import { Addressfields } from '../../../FormUtils/addressForm';
import { CountryCode, StateProvinceCode, toGidString, useSetUpShop, useShopBySlug } from '../../../api';
import { SnackbarStatus } from '../../forms/ShippingForm';
import CustomCard from '../../cards/Card';
import { colorTokens } from '../../../theme/color-tokens';

interface LocalAddressProps {
  storeFormState: any;
  setLocalPickupFormState: (formValues: any) => void;
  localPickupFormState: any;
  setIsLocalChecked: (value: boolean) => void;
  isLocalChecked:boolean;
}

const LocalAddress: FC<LocalAddressProps> = ({ storeFormState, setLocalPickupFormState, localPickupFormState,isLocalChecked,setIsLocalChecked}) => {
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
  const [loader, setLoader] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [setUpShop, { loading: shopsetuploading, error }] = useSetUpShop();

  const handleExistingAddress = () => {
    if (shop && shop.shopLocations && shop.shopLocations.nodes) {
      const shippingAddressNode = shop.shopLocations.nodes.find((node) => node.isContactAddress);
      if (shippingAddressNode) {
        const { address } = shippingAddressNode;
        setLocalPickupFormState({
          streetAddress: { ...localPickupFormState.streetAddress, value: address.line1 || '' },
          aptSuiteUnit: { ...localPickupFormState.aptSuiteUnit, value: address.line2 || '' },
          city: { ...localPickupFormState.city, value: address.cityLocality || '' },
          state: { ...localPickupFormState.state, value: stateMapping[address.stateProvince || ''] || '' },
          zipCode: { ...localPickupFormState.zipCode, value: address.postalCode || '' }
        });
      } else {
        setLocalPickupFormState(Addressfields);
      }
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
    if (event.target.checked && shop?.address) {
      setLocalPickupFormState({
        streetAddress: { ...localPickupFormState.streetAddress, value: storeFormState?.streetAddress.value || '' },
        aptSuiteUnit: { ...localPickupFormState.aptSuiteUnit, value: storeFormState?.aptSuiteUnit.value || '' },
        city: { ...localPickupFormState.city, value: storeFormState?.city.value || '' },
        state: { ...localPickupFormState.state, value: storeFormState?.state.value || '' },
        zipCode: { ...localPickupFormState.zipCode, value: storeFormState?.zipCode.value || '' }
      });
    } else {
      handleExistingAddress();
    }
  };

  const handleLocalCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsLocalChecked(event.target.checked);
  };

  useEffect(() => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      handleExistingAddress();
    }
  }, [shop?.shopLocations]);

  const handleChange = (fieldName: keyof typeof localPickupFormState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = localPickupFormState[fieldName];
    if (required && !value?.trim()) {
      error = `${event.target.id} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    setLocalPickupFormState((prevState: any) => ({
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
    if (isValid) {
      if (query.shopSlug && shop) {
        setUpShop({
          shopId: toGidString('Shop', shop.id as string),
          isSellerGuidelinesAgreed: null,
          isCarierTnCAccepted: null,
          shopType: null,
          shippingAddress: {
            cityLocality: localPickupFormState.city.value,
            countryCode: CountryCode.US,
            line1: localPickupFormState.streetAddress.value,
            line2: localPickupFormState.aptSuiteUnit.value,
            stateProvince: Object.keys(stateMapping).find(
              (key) => stateMapping[key] === localPickupFormState.state.value
            ) as StateProvinceCode,
            postalCode: localPickupFormState.zipCode.value
          }
        }).then(() => {
          push(`/${query.shopSlug}/shopdetails/contactinfo`);
        });
      }
    }
  };

  useEffect(() => {
    validateForm();
  }, [localPickupFormState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in localPickupFormState) {
      const value = localPickupFormState[field as keyof typeof localPickupFormState].value;
      const error = localPickupFormState[field as keyof typeof localPickupFormState].error;
      const required = localPickupFormState[field as keyof typeof localPickupFormState].required;
      if (required && (!value.trim() || error)) {
        isValid = false;
        break;
      }
    }
    return isValid;
  };

  return (
    <ThemeProvider theme={theme}>
      <CustomCard contentPadding="16px" margin="16px 0px 0px 0px">
        <Box component={'form'} onSubmit={handleSubmit}>
          <Overline size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
            LOCAL PICKUP ADDRESS
          </Overline>
          <Paragraph size="sm" color={colorTokens.textSubtle}>
            Will customers be allowed to pick up products from your store?
          </Paragraph>
          <Box display="flex" alignItems="center" justifyContent={'left'}>
            <StyledCheckbox checked={isLocalChecked} onChange={handleLocalCheckboxChange} />
            <Paragraph size="sm">Yes, we offer local pickup</Paragraph>
          </Box>
          {isLocalChecked && (
            <>
              <Box display="flex" alignItems="center" justifyContent={'left'} marginBottom={'16px'}>
                <StyledCheckbox checked={isChecked} onChange={handleCheckboxChange} />
                <Paragraph size="sm">Same as store address</Paragraph>
              </Box>
              <Input
                id="Street address"
                required
                label="Street Address"
                name="StreetAddress"
                value={localPickupFormState.streetAddress.value}
                error={!!localPickupFormState.streetAddress.error}
                helperText={localPickupFormState.streetAddress.error}
                onChange={(e) => handleChange('streetAddress', e)}
                disabled={isChecked}
              />
              <Input
                id="Apt, Suite, Unit"
                label="Apt, Suite, Unit"
                name="AptSuiteUnit"
                value={localPickupFormState.aptSuiteUnit.value}
                error={!!localPickupFormState.aptSuiteUnit.error}
                helperText={localPickupFormState.aptSuiteUnit.error}
                onChange={(e) => handleChange('aptSuiteUnit', e)}
                disabled={isChecked}
              />
              <Input
                id="City"
                required
                label="City"
                name="City"
                value={localPickupFormState.city.value}
                error={!!localPickupFormState.city.error}
                helperText={localPickupFormState.city.error}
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
                  value={localPickupFormState.state.value}
                  error={!!localPickupFormState.state.error}
                  helperText={localPickupFormState.state.error}
                  onChange={(e) => handleChange('state', e)}
                  disabled={isChecked}
                />
                <Input
                  id="ZIP code"
                  required
                  label="ZIP Code"
                  name="ZIP Code"
                  type="number"
                  value={localPickupFormState.zipCode.value}
                  error={!!localPickupFormState.zipCode.error}
                  helperText={localPickupFormState.zipCode.error}
                  onChange={(e) => handleChange('zipCode', e)}
                  disabled={isChecked}
                />
              </Stack>
            </>
          )}
        </Box>
      </CustomCard>
    </ThemeProvider>
  );
};

export default LocalAddress;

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
