import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, Stack, ThemeProvider, createTheme } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import { useRouter } from 'next/router';
import { usaStates } from 'typed-usa-states';
import { Addressfields } from '../../../FormUtils/addressForm';
import { useShopBySlug } from '../../../api';

interface StoreAddressProps {
  setStoreFormState: (formValues: any) => void;
  storeFormState: any;
  setIsStoreFormValid: (value: boolean) => void;
}

const StoreAddress: FC<StoreAddressProps> = ({ setStoreFormState, storeFormState, setIsStoreFormValid }) => {
  const theme = useMemo(() => createTheme(), []);
  const statesArray = usaStates.map(({ abbreviation }) => abbreviation);
  const stateMapping = useMemo(() => {
    return usaStates.reduce((acc, { abbreviation, name }) => {
      acc[abbreviation] = name;
      return acc;
    }, {} as Record<string, string>);
  }, []);
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  const handleExistingAddress = () => {
    if (shop) {
      const shippingAddressNode = shop?.address;
      if (shippingAddressNode) {
        const address = shippingAddressNode;
        setStoreFormState({
          streetAddress: { ...storeFormState.streetAddress, value: address.line1 || '' },
          aptSuiteUnit: { ...storeFormState.aptSuiteUnit, value: address.line2 || '' },
          city: { ...storeFormState.city, value: address.cityLocality || '' },
          state: { ...storeFormState.state, value: stateMapping[address.stateProvince || ''] || '' },
          zipCode: { ...storeFormState.zipCode, value: address.postalCode || '' }
        });
      } else {
        setStoreFormState(Addressfields);
      }
    }
  };

  useEffect(() => {
    if (shop?.shopLocations && shop.shopLocations.nodes) {
      handleExistingAddress();
    }
  }, [shop?.shopLocations]);

  const handleChange = (fieldName: keyof typeof storeFormState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = storeFormState[fieldName];
    if (required && !value.trim()) {
      error = `${event.target.id} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    setStoreFormState((prevState: any) => ({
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
  }, [storeFormState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in storeFormState) {
      const value = storeFormState[field as keyof typeof storeFormState].value;
      const error = storeFormState[field as keyof typeof storeFormState].error;
      const required = storeFormState[field as keyof typeof storeFormState].required;
      if (required && (!value.trim() || error)) {
        isValid = false;
        break;
      }
    }
    setIsStoreFormValid(isValid);
    return isValid;
  };

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'24px'}>
        <Input
          id="Street address"
          required
          label="Street Address"
          name="StreetAddress"
          value={storeFormState.streetAddress.value}
          error={!!storeFormState.streetAddress.error}
          helperText={storeFormState.streetAddress.error}
          onChange={(e) => handleChange('streetAddress', e)}
        />
        <Input
          id="Apt, Suite, Unit"
          label="Apt, Suite, Unit"
          name="AptSuiteUnit"
          value={storeFormState.aptSuiteUnit.value}
          error={!!storeFormState.aptSuiteUnit.error}
          helperText={storeFormState.aptSuiteUnit.error}
          onChange={(e) => handleChange('aptSuiteUnit', e)}
        />
        <Input
          id="City"
          required
          label="City"
          name="City"
          value={storeFormState.city.value}
          error={!!storeFormState.city.error}
          helperText={storeFormState.city.error}
          onChange={(e) => handleChange('city', e)}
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
            value={storeFormState.state.value}
            error={!!storeFormState.state.error}
            helperText={storeFormState.state.error}
            onChange={(e) => handleChange('state', e)}
          />
          <Input
            id="ZIP code"
            required
            label="ZIP Code"
            name="ZIP Code"
            type="number"
            value={storeFormState.zipCode.value}
            error={!!storeFormState.zipCode.error}
            helperText={storeFormState.zipCode.error}
            onChange={(e) => handleChange('zipCode', e)}
          />
        </Stack>
      </Box>
    </ThemeProvider>
  );
};

export default StoreAddress;
