import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/material';
import Input from '../../componentsV2/inputs/Input';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { useCreatePaymentAccountWithDetails, useShopBySlug, useShopPaymentAccountsBySlug } from '../../api';
import ProgressSpinner from '../ProgressSpinner';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../forms/ShippingForm';
import { bankAccountDetails } from '../../FormUtils/bankAccountForm';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';

interface AddBankAccountProps {}

const AddBankAccount: FC<AddBankAccountProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(bankAccountDetails);
  const [loader, setLoader] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { paymentAccounts, refetch } = useShopPaymentAccountsBySlug(query.shopSlug as string);

  const [createExternalAccountWithDetails, { loading: createaccountloading, error }] =
    useCreatePaymentAccountWithDetails();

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
    if (fieldName === 'AccountNumber' || fieldName === 'ConfirmAccountNumber') {
      const accountNumber = fieldName === 'AccountNumber' ? value : formState.AccountNumber.value;
      const confirmAccountNumber = fieldName === 'ConfirmAccountNumber' ? value : formState.ConfirmAccountNumber.value;

      if (
        formState.ConfirmAccountNumber.value.length > 0 &&
        formState.AccountNumber.value.length > 0 &&
        accountNumber !== confirmAccountNumber
      ) {
        setFormState((prevState) => ({
          ...prevState,
          ConfirmAccountNumber: {
            ...prevState.ConfirmAccountNumber,
            error: 'Account numbers do not match'
          }
        }));
      } else {
        setFormState((prevState) => ({
          ...prevState,
          ConfirmAccountNumber: {
            ...prevState.ConfirmAccountNumber,
            error: ''
          }
        }));
      }
    }
  };

  useEffect(() => {
    if (error) {
      setLoader(false);
      setOpenSnackbar({
        open: true,
        description: 'There was an error verifying your account. Please reenter your information below.'
      });
      setFormState((prevState) => ({
        ...prevState,
        accountHolderName: { ...prevState.accountHolderName, error: 'error', value: '' },
        RoutingNumber: { ...prevState.RoutingNumber, error: 'error', value: '' },
        AccountNumber: { ...prevState.AccountNumber, error: 'error', value: '' },
        ConfirmAccountNumber: { ...prevState.ConfirmAccountNumber, error: 'error', value: '' }
      }));
    }
  }, [error]);

  const handleSubmit = () => {
    setLoader(true);
    const isValid = validateForm();
    if (isValid) {
      if (query.shopSlug && shop && paymentAccounts[0]?.id) {
        createExternalAccountWithDetails({
          paymentAccountId: paymentAccounts[0]?.id,
          defaultForCurrency: true,
          accountDetails: {
            accountHolderName: formState.accountHolderName.value,
            accountHolderType: formState.AccountHolderType.value.toLowerCase(),
            accountNumber: formState.AccountNumber.value,
            country: 'US',
            currency: 'USD',
            routingNumber: formState.RoutingNumber.value
          }
        }).then(() => {
          push(`/${query.shopSlug}/financialsetup/connected`);
        });
      }
    }
  };

  useEffect(() => {
    validateForm();
  }, [formState]);

  useEffect(() => {
    if (query.shopSlug) {
      refetch();
    }
  }, [query.shopSlug, refetch]);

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

  const HolderType = ['Individual', 'Company'];

  return (
    <ThemeProvider theme={theme}>
      <Box maxWidth={'430px'} margin={'0 auto'}>
        {!shop ? (
          <Box marginTop={'32px'}>
            <ProgressSpinner size="3rem" />
          </Box>
        ) : (
          <>
            <Box paddingLeft={'24px'} paddingRight={'24px'} marginTop={'16px'}>
              <Heading size="lg" color={colorTokens.textPrimary}>
                Add a Bank Account{' '}
              </Heading>
              <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
                Use the routing number and account number your bank uses for ACH transfers.{' '}
              </Paragraph>

              <Box component={'form'} marginTop={'24px'} onSubmit={handleSubmit}>
                <Input
                  id="Account holder name"
                  required
                  label="Account Holder Name"
                  name="accountHolderName"
                  value={formState.accountHolderName.value}
                  error={!!formState.accountHolderName.error || formState.accountHolderName.error === 'error'}
                  helperText={formState.accountHolderName.error !== 'error' ? formState.accountHolderName.error : ''}
                  onChange={(e) => handleChange('accountHolderName', e)}
                />
                <Input
                  id="Account Holder Type"
                  required
                  label="Account Holder Type"
                  name="AccountHolderType"
                  select={true}
                  options={HolderType}
                  value={formState.AccountHolderType.value || 'Individual'}
                  error={!!formState.AccountHolderType.error}
                  helperText={formState.AccountHolderType.error}
                  onChange={(e) => handleChange('AccountHolderType', e)}
                />
                <Input
                  id="Routing Number"
                  required
                  label="Routing Number"
                  name="RoutingNumber"
                  type="number"
                  value={formState.RoutingNumber.value}
                  error={!!formState.RoutingNumber.error || formState.RoutingNumber.error === 'error'}
                  helperText={formState.RoutingNumber.error !== 'error' ? formState.RoutingNumber.error : ''}
                  onChange={(e) => handleChange('RoutingNumber', e)}
                />
                <Input
                  id="Account Number"
                  required
                  label="Account Number"
                  name="AccountNumber"
                  type="number"
                  value={formState.AccountNumber.value}
                  error={!!formState.AccountNumber.error || formState.AccountNumber.error === 'error'}
                  helperText={formState.AccountNumber.error !== 'error' ? formState.AccountNumber.error : ''}
                  onChange={(e) => handleChange('AccountNumber', e)}
                />
                <Input
                  id="Confirm Account Number"
                  required
                  label="Confirm Account Number"
                  name="ConfirmAccountNumber"
                  type="number"
                  value={formState.ConfirmAccountNumber.value}
                  error={!!formState.ConfirmAccountNumber.error || formState.ConfirmAccountNumber.error === 'error'}
                  helperText={
                    formState.ConfirmAccountNumber.error !== 'error' ? formState.ConfirmAccountNumber.error : ''
                  }
                  onChange={(e) => handleChange('ConfirmAccountNumber', e)}
                />

                <Box paddingTop={'24px'} paddingBottom={'24px'}>
                  <ContainedButton
                    fullWidth
                    type="submit"
                    loading={createaccountloading || loader}
                    size="large"
                    disabled={!isFormValid}
                    onClick={handleSubmit}
                  >
                    Add Bank Account
                  </ContainedButton>
                </Box>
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
      </Box>
    </ThemeProvider>
  );
};

export default AddBankAccount;
