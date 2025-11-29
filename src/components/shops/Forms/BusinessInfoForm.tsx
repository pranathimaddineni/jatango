import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { Paragraph } from '../../../theme/text-variants';
import { toGidString, useCreatePaymentAccount, useShopBySlug } from '../../../api';
import ProgressSpinner from '../../ProgressSpinner';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../../forms/ShippingForm';
import { colorTokens } from '../../../theme/color-tokens';
import { Businessfields } from '../../../FormUtils/BusinessForm';
import { getCurrentDate } from '../../../DateUtils';

interface BusinessInfoFormProps {}

const BusinessInfoForm: FC<BusinessInfoFormProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(Businessfields);
  const [loader, setLoader] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [createPaymentAccount, { loading: createpaymentloading, error }] = useCreatePaymentAccount();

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

  const fetchIpAddress = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (err) {
      console.error('Failed to fetch IP address:', err);
      return '127.0.0.1';
    }
  };

  const handleSubmit = async () => {
    setLoader(true);
    const isValid = validateForm();
    if (isValid) {
      if (query.shopSlug && shop) {
        const ipAddress = await fetchIpAddress();
        createPaymentAccount({
          shopId: toGidString('Shop', shop.id as string),
          tosAcceptanceDate: getCurrentDate(),
          tosAcceptanceIp: ipAddress,
          businessAccountCreationInfo: {
            legalBusinessName: formState.LegalBusinessName.value,
            employerIdentificationNumber: formState.EIN.value
          }
        }).then(() => {
          push(`/${query.shopSlug}/financialsetup`);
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
    if (shop?.legalBusinessName) {
      setFormState({
        ...formState,
        LegalBusinessName: { ...formState.LegalBusinessName, value: shop?.legalBusinessName || '' }
      });
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      {!shop ? (
        <Box marginTop={'32px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <>
          <Box component={'form'} marginTop={'24px'} onSubmit={handleSubmit}>
            <Input
              id="Legal Business Name"
              required
              label="Legal Business Name"
              name="LegalBusinessName"
              value={formState.LegalBusinessName.value}
              error={!!formState.LegalBusinessName.error}
              helperText={formState.LegalBusinessName.error}
              onChange={(e) => handleChange('LegalBusinessName', e)}
            />

            <Paragraph size="xs" color={colorTokens.textSubtle} paddingBottom={'16px'}>
              Your business name and EIN must exactly match your IRS documents (e.g., Letter 147C or SS-4 Confirmation
              letter), including capitalization and punctuation.{' '}
            </Paragraph>

            <Input
              id="Employer Identification Number (EIN)"
              label="Employer Identification Number (EIN)"
              placeholder="Employer Identification Number (EIN)"
              name="EIN"
              required
              type="number"
              value={formState.EIN.value}
              error={!!formState.EIN.error}
              helperText={formState.EIN.error}
              onChange={(e) => handleChange('EIN', e)}
            />
            <Paragraph size="xs" color={colorTokens.textSubtle}>
              If you use your Social Security Number(SSN) for business tax purposes, enter that here instead.
            </Paragraph>
            <Box paddingTop={'24px'} paddingBottom={'24px'}>
              <ContainedButton
                fullWidth
                type="submit"
                loading={createpaymentloading || loader}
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

export default BusinessInfoForm;
