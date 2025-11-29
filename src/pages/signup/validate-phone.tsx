import React, { useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import LoginAndRegistrationLayout from '@/layouts/LoginAndRegistrationLayout';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
import { CodeStatus, getLastFourChars } from '../../FormUtils/codeInputForm';
import VerifyPhoneNumberForm from '../../componentsV2/forms/VerifyPhoneNumberForm';
import EnterPhoneNumberForm from '../../componentsV2/forms/EnterPhoneNumberForm';
import { PhoneNumberField } from '../../FormUtils/phoneNumberInputForm';
import { useSendVerificationCode } from '../../api';
import { AlertColor } from '@mui/material';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withTranslations } from '../../ssr';
import { useUser } from '@auth0/nextjs-auth0';
import { useRouter } from 'next/router';
import ProgressSpinner from '../../components/ProgressSpinner';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';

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
  const [btnLoadingState, setBtnLoadingState] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const { push, query } = useRouter();
  const { user } = useUser();

  const redirectAlreadyVerifiedUser = () => {
    push('/');
  };

  // useEffect(() => {
  //   if ((user?.user_metadata as any)?.is_phone_verified) {
  //     setRedirecting(true);
  //     redirectAlreadyVerifiedUser();
  //   }
  // }, [user]);

  const handleSubmitPhoneNumber = async () => {
    try {
      setCodeStatus('sending');
      setBtnLoadingState(true);
      const response = await sendVerificationCode({
        phoneNumber: phonenumber.value
      });

      if (response.phoneNumberVerificationResponse?.message?.includes('already verified')) {
        setRedirecting(true);
        setTimeout(() => {
          redirectAlreadyVerifiedUser();
        }, 1500);
      }

      if (
        !sendVerificationCodeError &&
        !sendVerificationCodeLoading &&
        response.phoneNumberVerificationResponse?.success
      ) {
        setCodeStatus('sent');
        setBtnLoadingState(false);
        setShowOtpPage(true);
        setOpenSnackbar({
          open: true,
          severity: 'success',
          description: 'Verification code sent to your phone number'
        });
      } else {
        setBtnLoadingState(false);
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: response.phoneNumberVerificationResponse?.message?.includes('already verified')
            ? response.phoneNumberVerificationResponse?.message
            : 'Something went wrong. Please try again later.'
        });
      }
    } catch (error) {
      setBtnLoadingState(false);
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: 'Something went wrong'
      });
    }
  };

  const handleResendCode = async () => {
    try {
      setCodeStatus('sending');
      const response = await sendVerificationCode({
        phoneNumber: phonenumber.value
      });

      if (
        !sendVerificationCodeError &&
        !sendVerificationCodeLoading &&
        response.phoneNumberVerificationResponse?.success
      ) {
        setCodeStatus('sent');
        setOpenSnackbar({
          open: true,
          severity: 'success',
          description: 'Verification code sent to your phone number'
        });
      } else {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: response.phoneNumberVerificationResponse?.message?.includes('already verified')
            ? response.phoneNumberVerificationResponse?.message
            : response.phoneNumberVerificationResponse?.message?.includes('expired')
            ? 'Verification code expired. New code has been sent'
            : 'Something went wrong. Please try again later.'
        });
      }
    } catch (error) {
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: 'Something went wrong'
      });
    }
  };

  const onSuccess = () => {
    let timeoutId: any;

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    setRedirecting(true);
    timeoutId = setTimeout(() => {
      if (query.user === 's') {
        push('/signup/create-profile?user=s');
        // push(`/${query.shopSlug}/shopdetails`);
      } else {
        push(`/signup/create-profile`);
      }
    }, 1500);
  };

  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout
        activeStep={showOtpPage ? 2 : 1}
        backAction={showOtpPage ? () => setShowOtpPage(false) : undefined}
        alignItems="center"
        title="Account Creation"
      >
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
        {
        
        // redirecting ? (
        //   <Stack height="70vh" width="100%" justifyContent="center" alignItems="center">
        //     <ProgressSpinner size="64px" />
        //     <Paragraph marginTop="24px" size="xl" color={colorTokens.textPrimary} textAlign="center" fontWeight="bold">
        //       Your phone number is already verified
        //     </Paragraph>
        //     {query?.user === 's' && query.shopSlug ? (
        //       <Paragraph size="md" color={colorTokens.textPrimary} textAlign="center">
        //         Hold on while we redirect you to the Shop Setup Page.
        //       </Paragraph>
        //     ) : (
        //       <Paragraph size="md" color={colorTokens.textPrimary} textAlign="center">
        //         Hold on while we take you back to your account.
        //       </Paragraph>
        //     )}
        //   </Stack>
        // ) : 
        
        
        showOtpPage ? (
          <Stack gap="4px">
            <Stack gap="4px">
              <Heading size="lg" color={colorTokens.textPrimary} textAlign="left">
                Verify your phone number
              </Heading>
              <Paragraph size="lg" fontWeight="bold">
                Enter 6-digit code
              </Paragraph>
              <Paragraph size="xs">
                Your code was sent to {`+1(***)***-${getLastFourChars(phonenumber.value)}`}
              </Paragraph>
            </Stack>
            <VerifyPhoneNumberForm
              phoneNumber={phonenumber.value}
              handleResendCode={handleResendCode}
              setOpenSnackBar={setOpenSnackbar}
              onSuccess={onSuccess}
            />
          </Stack>
        ) : (
          <Stack gap="24px">
            <Stack>
              <Heading size="xl" color={colorTokens.textPrimary}>
                Enter your phone number
              </Heading>
              <Paragraph size="md" color={colors.gray700}>
                We use your number to protect your account and help you recover your password.
              </Paragraph>
            </Stack>
            <EnterPhoneNumberForm
              phonenumber={phonenumber}
              setPhonenumber={setPhonenumber}
              loadingBtnState={btnLoadingState}
              handleSubmit={handleSubmitPhoneNumber}
            />
          </Stack>
        )}
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default PhoneNumber;

export const getServerSideProps = withTranslations(withPageAuthRequired());
