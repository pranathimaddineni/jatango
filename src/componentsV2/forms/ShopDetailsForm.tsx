import React, { useEffect, useState, FC } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Input from '@/componentsV2/inputs/Input';
import Select from '../selects/Select';
import ContainedButton from '../buttons/ContainedButton';
import { useRouter } from 'next/router';
import { slugify } from './CreateShopForm';
import { CountryCode, StateProvinceCode, useCreateShop, useGetUsersByEmail } from '../../api';
import { useUser } from '@auth0/nextjs-auth0';
import { colorTokens } from '../../theme/color-tokens';
import { usaStatesFull } from 'typed-usa-states';
import { colors } from '../../theme/colors';
import { Addressfields } from '../../FormUtils/addressForm';
import { BusinessAddressFields } from '../../FormUtils/businessAddressForm';
import SnackbarComponent from '../snackbars/Snackbar';

const ShopDetailsForm: FC = () => {
  const { push, query } = useRouter();
  const { sn: shopName, et: entityType } = query;
  const shopSlug = slugify(shopName as string);
  const { user } = useUser();
  const { data } = useGetUsersByEmail(user?.email as string);
  const [createShop] = useCreateShop();

  const formFields = entityType === 'business' ? BusinessAddressFields : Addressfields;

  const [formState, setFormState] = useState<{ [key: string]: any }>(formFields);
  const [isFormValid, setIsFormValid] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [creationError, setCreationError] = useState('');

  const handleChange = (fieldName: keyof typeof formState, label: string, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${label} is required.`;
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
    setFormState((prevState) => {
      return {
        ...prevState,
        fullName: {
          ...prevState.fullName,
          value: data?.usersByEmail?.nodes?.[0]?.name as string
        }
      };
    });
  }, [data]);

  const handleCreateShop = async () => {
    try {
      setProcessing(true);
      const { shop, errors } = await createShop({
        slug: shopSlug ? (shopSlug as string) : '',
        address: {
          name: shopName ? (shopName as string) : '',
          line1: entityType === 'business' ? formState.businessAddress.value : formState.streetAddress.value,
          line2: formState.aptSuiteUnit.value,
          cityLocality: formState.city.value,
          postalCode: formState.zipCode.value,
          stateProvince: formState.state.value as StateProvinceCode,
          countryCode: CountryCode.US
        },
        name: shopName ? (shopName as string) : '',
        country: CountryCode.US,
        description: '',
        legalBusinessName: entityType === 'business' ? formState.businessName.value : null,
        contactEmail: user?.email,
        phone: data?.usersByEmail?.nodes?.[0].phone
      });
      if (errors) {
        setCreationError(errors[0].message);
      }
      return shop;
    } catch (error) {
      setCreationError(error as string);
      setProcessing(false);
    }
  };

  const handleSubmit = () => {
    // event.preventDefault();
    const isValid = validateForm();
    if (isValid) {
      handleCreateShop().then((res) => {
        setProcessing(false);
        if (res) {
          push(`/${shopSlug}/shopdetails`);
        }
      });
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
      if (required && (!value?.trim() || error)) {
        isValid = false;
        break;
      }
    }
    setIsFormValid(isValid);
    return isValid;
  };

  return (
    <>
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={creationError.length > 1}
        autoHideDuration={6000}
        severity={'error'}
        onClose={() => {
          setCreationError('');
        }}
        description={creationError}
      />
      <Heading size="xl" color={colorTokens.textPrimary}>
        Tax Information
      </Heading>
      <Paragraph size="md" mb="16px" color={colorTokens.textSubtle}>
        Jatango pays sales tax for all of its sellers. This information will be used for tax purposes and will not be
        shared.
      </Paragraph>
      <Box component="form">
        {entityType === 'business' ? (
          <>
            <Input
              id="businessName"
              required
              label="Business Name"
              name="businessName"
              value={formState.businessName.value}
              error={!!formState.businessName.error}
              helperText={formState.businessName.error}
              onChange={(e) => handleChange('businessName', 'Business Name', e)}
            />
            <Input
              id="businessAddress"
              required
              label="Business Address"
              name="businessAddress"
              value={formState.businessAddress.value}
              error={!!formState.businessAddress.error}
              helperText={formState.businessAddress.error}
              onChange={(e) => handleChange('businessAddress', 'Business Address', e)}
            />
          </>
        ) : (
          <Input
            id="streetAddress"
            required
            label="Address"
            name="StreetAddress"
            value={formState.streetAddress.value}
            error={!!formState.streetAddress.error}
            helperText={formState.streetAddress.error}
            onChange={(e) => handleChange('streetAddress', 'Address', e)}
          />
        )}
        <Input
          id="aptSuiteUnit"
          label="Apt, Suite, Unit"
          name="AptSuiteUnit"
          value={formState.aptSuiteUnit.value}
          error={!!formState.aptSuiteUnit.error}
          helperText={formState.aptSuiteUnit.error}
          onChange={(e) => handleChange('aptSuiteUnit', 'AptSuiteUnit', e)}
        />
        <Input
          id="city"
          required
          label="City"
          name="City"
          value={formState.city.value}
          error={!!formState.city.error}
          helperText={formState.city.error}
          onChange={(e) => handleChange('city', 'City', e)}
        />
        <Stack direction={'row'} columnGap="8px">
          <Select
            id="state"
            label="State"
            required
            value={formState.state.value}
            name="state"
            onChange={(e) => handleChange('state', 'State', e)}
            error={!!formState.state.error}
            helperText={formState.state.error}
          >
            {usaStatesFull.map(({ name, abbreviation }, index) => (
              <SelectOption
                id={abbreviation}
                selected={formState.state.value === abbreviation}
                key={index}
                value={abbreviation}
              >
                {name}
              </SelectOption>
            ))}
          </Select>
          <Input
            id="zipCode"
            required
            label="ZIP Code"
            name="ZIP Code"
            type="number"
            value={formState.zipCode.value}
            error={!!formState.zipCode.error}
            helperText={formState.zipCode.error}
            onChange={(e) => handleChange('zipCode', 'Zip Code', e)}
          />
        </Stack>
        <Box margin="8px 0">
          <ContainedButton
            id="createShopButton"
            loading={processing}
            disabled={!isFormValid}
            size="large"
            fullWidth
            onClick={handleSubmit}
          >
            Create Shop
          </ContainedButton>
        </Box>
      </Box>
    </>
  );
};

export default ShopDetailsForm;

const SelectOption = styled(MenuItem)<{ selected: boolean }>(({ selected }) => ({
  color: colors.black,
  fontWeight: '500',
  backgroundColor: selected ? `${colorTokens.itemActive} !important` : '#fff !important',
  '&:hover': {
    backgroundColor: `${colorTokens.itemActive} !important`
  }
}));