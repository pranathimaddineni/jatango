import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { SelectChangeEvent } from '@mui/material/Select';
import React, { FC, useEffect, useState } from 'react';
import { usaStates } from 'typed-usa-states';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import DropDownSelectText from '../Selects/DropDownSelectText';
import Input from '../../componentsV2/inputs/Input';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useCreateCustomerAddressPos } from '@/api/customers';
import { CountryCode, StateProvinceCode } from '@/api/index';

export type FormInputValues = {
  name: string;
  email: string;
  phone: string | null;
  line1: string; // Street address
  line2: string; // Apt / Suite
  cityLocality: string;
  stateProvince: string | '';
  postalCode: string;
};

export type ShippingFormProps = {
  data?: FormInputValues | null;
  addressData: AddressDictionary;
  onSubmit?: (data: FormInputValues) => void;
  onSaveAddress: (address: AddressDictionary, id: string) => void;
  onClosePopup: () => void;
  loading?: boolean;
};

export interface AddressDictionary {
  line1: string;
  line2: string;
  cityLocality: string;
  stateProvince: string;
  postalCode: string;
  countryCode: string;
  formattedAddress: string; // members below are not included in the formatted address
  email: string;
  phone: string | null;
  name: string;
}

export type SnackbarStatus = {
  description: string;
  open: boolean;
  severity?:any
};

const ShippingForm: FC<ShippingFormProps> = ({ data, addressData, onSubmit, onSaveAddress, onClosePopup }) => {
  const statesAbbrvToFullName = usaStates.reduce<{ [key: string]: string }>((map, state) => {
    map[state.abbreviation as keyof typeof StateProvinceCode] = state.name;
    return map;
  }, {});
  const [formInputValues, setFormInputValues] = useState<FormInputValues>({
    name: addressData.name || '',
    email: addressData.email || '',
    phone: addressData.phone || null,
    line1: addressData.line1 || '',
    line2: addressData.line2 || '',
    cityLocality: addressData.cityLocality || '',
    stateProvince: statesAbbrvToFullName[addressData.stateProvince as StateProvinceCode] || '',
    postalCode: addressData.postalCode || ''
  });

  useEffect(() => {
    setFormInputValues({
      name: addressData.name || '',
      email: addressData.email || '',
      phone: addressData.phone || null,
      line1: addressData.line1 || '',
      line2: addressData.line2 || '',
      cityLocality: addressData.cityLocality || '',
      stateProvince: statesAbbrvToFullName[addressData.stateProvince as StateProvinceCode] || '',
      postalCode: addressData.postalCode || ''
    });
  }, [addressData]);

  const statesFullNameToAbbrv = usaStates.reduce<{ [key: string]: StateProvinceCode }>((map, state) => {
    map[state.name] = StateProvinceCode[state.abbreviation as keyof typeof StateProvinceCode];
    return map;
  }, {});

  type ValidatorFunction = (input: string) => boolean;

  const validateEmail: ValidatorFunction = (email: string) => {
    const re =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
  };

  const validatePhoneNumber: ValidatorFunction = (phoneNumber: string) => {
    const re = /^\+\d{10}$/;
    return re.test(phoneNumber);
  };

  const validatePostalCode: ValidatorFunction = (postalCode: string) => {
    const re = /^\d{5}(-\d{4})?$/;
    return re.test(postalCode);
  };

  const validateFormInputs = (): boolean => {
    if (!validateEmail(formInputValues.email)) {
      return false;
    }
    if (!validatePhoneNumber(String(formInputValues.phone))) {
      return false;
    }
    if (!validatePostalCode(formInputValues.postalCode)) {
      return false;
    }
    return true;
  };

  const [createCustomerAddressPos, { loading }] = useCreateCustomerAddressPos();
  const [updatingCheckout, setUpdatingCheckout] = useState<boolean>(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const digitMask = (value: any) => {
    return value.replace(/\D/g, '');
  };
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<unknown>
  ) => {
    const { name, value } = e.target;
    if (name === 'phone' || name === 'postalCode') {
      let maskedValue = digitMask(value);
      name === 'phone' ? (maskedValue = `+${digitMask(value)}`) : digitMask(value);
      setFormInputValues((prev) => ({
        ...prev,
        [name]: maskedValue
      }));
    } else {
      setFormInputValues((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const statesArray = usaStates.map(({ name }) => name);

  const isFormFilled = (formInputValues: Partial<FormInputValues>): boolean => {
    const requiredFields: (keyof FormInputValues)[] = [
      'name',
      'email',
      'line1',
      'cityLocality',
      'stateProvince',
      'postalCode'
    ];
    return requiredFields.every(
      (field) => formInputValues.hasOwnProperty(field) && formInputValues[field as keyof FormInputValues] !== ''
    );
  };

  const customerId = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');

  const handleSaveAddress = async () => {
    if (isFormFilled(formInputValues) && validateFormInputs()) {
      try {
        const addressData = {
          ...formInputValues,
          stateProvince:
            formInputValues.stateProvince === '' ? undefined : statesFullNameToAbbrv[formInputValues.stateProvince]
        };
        const result = await createCustomerAddressPos({
          customerId: customerId || '',
          address: {
            companyName: '',
            countryCode: CountryCode.US,
            ...addressData
          }
        });
        if (result && result.customerAddress && !result.errors && result?.customerAddress?.address?.formatted) {
          const { address } = result.customerAddress;
          const formattedAddress = [
            [address.line1, address.line2, address.line3].filter((part) => part).join(' '),
            [address.cityLocality + ',', address.stateProvince, address.postalCode].filter((part) => part).join(' '),
            address.countryCode === 'US' ? 'United States' : address.countryCode
          ]
            .filter((part) => part)
            .join('\n');

          let addressDetails = result.customerAddress.address;
          const newAddress: AddressDictionary = {
            line1: addressDetails.line1 || '',
            line2: addressDetails.line2 || '',
            cityLocality: addressDetails.cityLocality || '',
            stateProvince: addressDetails.stateProvince || '',
            postalCode: addressDetails.postalCode || '',
            countryCode: addressDetails.countryCode === 'US' ? 'United States' : addressDetails.countryCode || '',
            formattedAddress: formattedAddress,
            email: formInputValues.email,
            phone: formInputValues.phone,
            name: formInputValues.name
          };
          onSaveAddress(newAddress, result.customerAddress.id);
          setOpenSnackbar(defaultSnackbarStatus);
          setUpdatingCheckout(true);
        } else {
          setOpenSnackbar({
            open: true,
            description: 'Failed to add address'
          });
        }
      } catch (error: any) {
        setOpenSnackbar({
          open: true,
          description: String(error)
        });
      }
    }
  };
  return (
    <Box component="form">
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
      <Input required label="Name" value={formInputValues.name} onChange={handleInputChange} name="name" />
      <Input
        required
        label="Email"
        value={formInputValues.email}
        onChange={handleInputChange}
        name="email"
        disabled={addressData.email ? true : false}
        error={!validateEmail(formInputValues.email) && formInputValues.email.length > 0}
        helperText={
          !validateEmail(formInputValues.email) && formInputValues.email.length > 0 ? 'Please enter a valid email.' : ''
        }
      />
      <Input
        label="Phone Number"
        value={formInputValues.phone !== null ? String(formInputValues.phone) : undefined}
        onChange={handleInputChange}
        name="phone"
        error={
          formInputValues.phone !== null &&
          !validatePhoneNumber(String(formInputValues.phone)) &&
          String(formInputValues.phone).length > 0
        }
        helperText={
          formInputValues.phone !== null &&
          !validatePhoneNumber(String(formInputValues.phone)) &&
          String(formInputValues.phone).length > 0
            ? 'Please enter a valid phone number.'
            : ''
        }
      />
      <Input required label="Street Address" value={formInputValues.line1} onChange={handleInputChange} name="line1" />
      <Input label="Apt,Suite" value={formInputValues.line2} onChange={handleInputChange} name="line2" />
      <Input
        required
        label="City"
        value={formInputValues.cityLocality}
        onChange={handleInputChange}
        name="cityLocality"
      />
      <Grid container marginTop={1} marginBottom={1}>
        <Grid item xs={8} md={8} sm={8}>
          <DropDownSelectText
            required
            width="100%"
            name="stateProvince"
            value={formInputValues.stateProvince}
            label="State"
            menuValues={statesArray}
            handleChange={(e) => handleInputChange(e)}
          />
        </Grid>
        <Grid item xs={4} md={4} sm={4}>
          <Input
            required
            label="Zip Code"
            value={formInputValues.postalCode}
            onChange={handleInputChange}
            name="postalCode"
            error={!validatePostalCode(formInputValues.postalCode) && formInputValues.postalCode.length > 0}
            helperText={
              !validatePostalCode(formInputValues.postalCode) && formInputValues.postalCode.length > 0
                ? 'Please enter a valid postal code.'
                : ''
            }
          />
        </Grid>
      </Grid>
      <ContainedButton
        fullWidth={true}
        onClick={handleSaveAddress}
        size={'large'}
        loading={updatingCheckout}
        disabled={!isFormFilled(formInputValues) || loading || !validateFormInputs()}
      >
        {loading ? 'Saving...' : 'Save Address'}
      </ContainedButton>
    </Box>
  );
};

export default ShippingForm;
