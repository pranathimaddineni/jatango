import React, { useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import LoginAndRegistrationLayout from '@/layouts/LoginAndRegistrationLayout';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
import { CodeStatus, getLastFourChars } from '@/FormUtils/codeInputForm';
import VerifyPhoneNumberForm from '@/componentsV2/forms/VerifyPhoneNumberForm';
import EnterPhoneNumberForm from '@/componentsV2/forms/EnterPhoneNumberForm';
import { PhoneNumberField } from '@/FormUtils/phoneNumberInputForm';
import { useSendVerificationCode } from '@/api';
import { AlertColor } from '@mui/material';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withTranslations } from '@/ssr';
import { useUser } from '@auth0/nextjs-auth0';
import { useRouter } from 'next/router';
import ProgressSpinner from '@/components/ProgressSpinner';
import { Heading, Overline, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import { colors } from '@/theme/colors';
import Header from '../../../componentsV2/headers/Header';
import { useUpdatePhoneNumber } from '@/api';
import { useAuth } from '../../../lib';

const theme = createTheme({});

const PhoneNumber = () => {
  const [showOtpPage, setShowOtpPage] = useState(false);
  const [codeStatus, setCodeStatus] = useState<CodeStatus>('idle');
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });
  const [phonenumber, setPhonenumber] = useState(PhoneNumberField);
  const [sendVerificationCode, { error: sendVerificationCodeError, loading: sendVerificationCodeLoading }] =
    useSendVerificationCode();
  const [updatePhone, { error: updatePhoneError, loading: updatingPhone }] = useUpdatePhoneNumber();
  const [btnLoadingState, setBtnLoadingState] = useState(false);

  const { push, query } = useRouter();
  const { logout } = useAuth();


  const handleSubmitPhoneNumber = async () => {
    setBtnLoadingState(true)
    try {
      const {phoneNumberVerificationResponse  } = await updatePhone({
        "phoneNumber": phonenumber.value
      });

      if (phoneNumberVerificationResponse?.success) {
        setBtnLoadingState(false);

        setShowOtpPage(true)
        setOpenSnackbar({
          open: true,
          severity: "success",
          description: "Verification code sent to your phone number"
        })
      } else {
        setBtnLoadingState(false);

        setOpenSnackbar({
          open: true,
          severity: "error",
          description: "Could not send verification code. Please try again"
        })
      }
    } catch (error) {
      setBtnLoadingState(false);

      setOpenSnackbar({
        open: true,
        severity: "error",
        description: "Could not send verification code. Please try again"
      })
    }
  };

  const onSuccess = () => {
    setOpenSnackbar({
      open: true,
      severity: "success",
      description: "Phone number updated successfully. Signing you out."
    })

    setTimeout(() => {
      logout();
    }, 1000);
  };

  return (
    <ThemeProvider theme={theme}>
      <Stack>
        <SnackbarComponent
          margin="36px 16px 0px 16px"
          open={openSnackbar.open}
          autoHideDuration={6000}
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
        <Header
          onCancel={showOtpPage ? undefined : () => push('/settings/account-information')}
          onBack={showOtpPage ? () => setShowOtpPage(false) : undefined}
          title={showOtpPage ? 'Verify Phone Number' : 'Edit Phone Number'}
          shadow
        />
        {showOtpPage ? (
          <Stack p="16px 24px">
            <Stack gap="4px">
              <Overline size="md" color={colors.black}>
                ENTER 6-DIGIT CODE
              </Overline>
              <Paragraph size="sm">
                Your code was sent to {`+1(***)***-${getLastFourChars(phonenumber.value)}`}
              </Paragraph>
            </Stack>
            <VerifyPhoneNumberForm
              phoneNumber={phonenumber.value}
              handleResendCode={handleSubmitPhoneNumber}
              setOpenSnackBar={setOpenSnackbar}
              onSuccess={onSuccess}
            />
          </Stack>
        ) : (
          <Stack p="16px 24px" gap="16px">
            <Stack gap="4px">
              <Overline size="md" color={colors.black}>
                ENTER A NEW PHONE NUMBER
              </Overline>
              <Paragraph size="sm">
              To change your phone number, enter the new number and we’ll send you a verification code to confirm the number.To change your email address, enter the new email along with your current password.
              </Paragraph>
              <Paragraph size="xs" color={colorTokens.textAlert}>
                Note: Changing your phone number will require you to log in to your account again
              </Paragraph>
            </Stack>
            <EnterPhoneNumberForm
              phonenumber={phonenumber}
              setPhonenumber={setPhonenumber}
              loadingBtnState={updatingPhone}
              handleSubmit={handleSubmitPhoneNumber}
              showHelperText={false}
            />
          </Stack>
        )}
      </Stack>
    </ThemeProvider>
  );
};

export default PhoneNumber;

export const getServerSideProps = withTranslations(withPageAuthRequired());
