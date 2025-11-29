import { AlertColor, Grid, Stack, styled } from '@mui/material';
import React, { FC, useEffect, useState } from 'react';
import Input from '../inputs/Input';
import ContainedButton from '../buttons/ContainedButton';
import { Addressfields } from '../../FormUtils/addressForm';
import { PhoneNumberField } from '../../FormUtils/phoneNumberInputForm';
import { usaStates } from 'typed-usa-states';
import { AddressInput, CountryCode, StateProvinceCode, useCreateCustomerAddress, useValidateAddress } from '@/api';
import { useRouter } from 'next/router';
import SnackbarComponent from '../snackbars/Snackbar';

const statesNameArray = usaStates.map(({ name }) => name);
const statesAbbreviationArray = usaStates.map(({ abbreviation }) => abbreviation);

interface NewShippingAddressFormProps {
  customerId: string;
  onCreateNewAddress: (addressId: string) => void;
}

const NewShippingAddressForm: FC<NewShippingAddressFormProps> = ({ customerId, onCreateNewAddress }) => {
  const [formState, setFormState] = useState({
    fullName: {
      value: '',
      error: '',
      required: true,
      regex: null,
      errorMessage: ''
    },
    phoneNumber: {
      ...PhoneNumberField
    },
    ...Addressfields
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });
  const [saveAddressClicked, setSaveAddressClicked] = useState(false);

  const { query, push } = useRouter();
  const [createCustomerAddress] = useCreateCustomerAddress();
  const validate = useValidateAddress();

  const handleSubmit = async () => {
    // First validate address
    const address: AddressInput = {
      line1: formState.streetAddress.value,
      line2: formState.aptSuiteUnit.value,
      cityLocality: formState.city.value,
      stateProvince: statesAbbreviationArray[
        statesNameArray.findIndex((name) => name === formState.state.value)
      ] as StateProvinceCode,
      postalCode: formState.zipCode.value,
      countryCode: CountryCode.US!,
      name: formState.fullName.value,
      phone: `+1${formState.phoneNumber.value}`
    };

    try {
      setSaveAddressClicked(true);

      const validationResult = await validate(address);
      const { status, errors: addressValidationErrors } = validationResult;

      if (addressValidationErrors) {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: 'Please enter a valid address'
        });
      }

      if (status === 'VERIFIED' && !addressValidationErrors) {
        const { customerAddress, errors: addressCreationErrors } = await createCustomerAddress({
          address: address,
          customerId: customerId
        });

        if (!addressCreationErrors && customerAddress) {
          onCreateNewAddress(customerAddress?.id as string);
        } else {
          setOpenSnackbar({
            open: true,
            severity: 'error',
            description: 'Something went wrong. Please try again.'
          });
        }
      }

      setSaveAddressClicked(false);
    } catch (error) {
      setSaveAddressClicked(false);
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: 'Something went wrong. Please try again.'
      });
    }
  };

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

  useEffect(() => {
    validateForm();
  }, [formState]);

  return (
    <Container>
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={openSnackbar.open}
        autoHideDuration={3000}
        severity={openSnackbar.severity}
        onClose={() => {
          setOpenSnackbar({
            open: false,
            severity: 'success',
            description: ''
          });
        }}
        description={openSnackbar.description}
      />
      <Grid container columnSpacing="8px">
        <Grid item xs={7}>
          <Input
            label="Full Name"
            name="fullName"
            fontSize="16px"
            value={formState.fullName.value}
            required={formState.fullName.required}
            error={formState.fullName.error.length > 0}
            onChange={(e) => handleChange('fullName', 'Full Name', e)}
            size="small"
            margin="0"
          />
        </Grid>
        <Grid item xs={5}>
          <Input
            label="Phone Number"
            name="phoneNumber"
            fontSize="16px"
            value={formState.phoneNumber.value}
            required={formState.phoneNumber.required}
            error={formState.phoneNumber.error.length > 0}
            onChange={(e) => handleChange('phoneNumber', 'Phone Number', e)}
            helperText={formState.phoneNumber.error.length > 0 ? formState.phoneNumber.errorMessage : ''}
            size="small"
            margin="0"
          />
        </Grid>
      </Grid>

      <Grid container columnSpacing="8px">
        <Grid item xs={7}>
          <Input
            size="small"
            label="Street Address"
            name="streetAddress"
            fontSize="16px"
            value={formState.streetAddress.value}
            required={formState.streetAddress.required}
            error={formState.streetAddress.error.length > 0}
            onChange={(e) => handleChange('streetAddress', 'Street Address', e)}
            margin="0"
          />
        </Grid>
        <Grid item xs={5}>
          <Input
            size="small"
            label="Apt, Suite, Unit"
            name="aptSuiteUnit"
            fontSize="16px"
            value={formState.aptSuiteUnit.value}
            required={formState.aptSuiteUnit.required}
            error={formState.aptSuiteUnit.error.length > 0}
            onChange={(e) => handleChange('aptSuiteUnit', 'Apt, Suite, Unit', e)}
            margin="0"
          />
        </Grid>
      </Grid>

      <Input
        size="small"
        label="City"
        name="city"
        fontSize="16px"
        value={formState.city.value}
        required={formState.city.required}
        error={formState.city.error.length > 0}
        onChange={(e) => handleChange('city', 'City', e)}
        helperText={formState.city.error.length > 0 ? formState.city.errorMessage : ''}
        margin="0"
      />

      <Grid container columnSpacing="8px">
        <Grid item xs={7}>
          <Input
            size="small"
            label="State"
            name="state"
            fontSize="16px"
            value={formState.state.value}
            required={formState.state.required}
            error={formState.state.error.length > 0}
            options={statesNameArray}
            onChange={(e) => handleChange('state', 'State', e)}
            select
            margin="0"
          />
        </Grid>
        <Grid item xs={5}>
          <Input
            size="small"
            label="Zip Code"
            name="zipCode"
            fontSize="16px"
            value={formState.zipCode.value}
            required={formState.zipCode.required}
            error={formState.zipCode.error.length > 0}
            onChange={(e) => handleChange('zipCode', 'Zip Code', e)}
            helperText={formState.zipCode.error.length > 0 ? formState.zipCode.errorMessage : ''}
            margin="0"
          />
        </Grid>
      </Grid>

      <ContainedButton size="large" disabled={!isFormValid} onClick={handleSubmit} loading={saveAddressClicked}>
        Save Address
      </ContainedButton>
    </Container>
  );
};

export default NewShippingAddressForm;

const Container = styled(Stack)(() => ({
  gap: "16px",
  ['@media (max-height: 667px)']: {
    gap: "6px"
  }
}))
