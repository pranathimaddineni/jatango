import { useRouter } from 'next/router';
import LoginAndRegistrationLayout from '@/layouts/LoginAndRegistrationLayout';
import { Stack } from '@mui/material';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import React, { useEffect, useState } from 'react';
import { colors } from '@/theme/colors';
import Input from '@/componentsV2/inputs/Input';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { EmailInputField } from '@/FormUtils/emailInputForm';
import { sendResetPasswordLink } from '../../../lib/utils/authentication';
import SnackbarComponent from '../../snackbars/Snackbar';

const ResetPassword = () => {
  const { push } = useRouter();
  const [email, setEmail] = useState(EmailInputField);
  const [isEmailValid, setIsEmailValid] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState(false);

  const handleEmailInputChange = (event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = email;
    if (required && !value.trim()) {
      error = `Email Address is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    setEmail?.((prevState) => ({
      ...prevState,
      value,
      error
    }));
  };
  const validateEmail = () => {
    let isValid = true;
    if (email.required && (!email.value.trim() || email.error)) {
      isValid = false;
    }
    setIsEmailValid(isValid);
    return isValid;
  };

  const handleSubmit = () => {
    setIsLoading(true);
    const isValid = validateEmail();
    if (isValid) {
      // send email
      sendResetPasswordLink(email.value).then((res: any) => {
        setIsLoading(false);
        if (res?.ok) {
          push('/login/enter-details?tab=e&message=r');
        } else {
          setError(true);
        }
      });
    }
  };

  useEffect(() => {
    validateEmail();
  }, [email.value]);

  return (
    <LoginAndRegistrationLayout backUrl="/login/enter-details" alignItems='center'>
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={error}
        autoHideDuration={6000}
        severity={'error'}
        onClose={() => {
          setError(false);
        }}
        description={'We encountered an issue while trying to send a password reset link. Please try again.'}
      />
      <Stack alignItems="flex-start" position="relative">
        <Heading size="xl" color={colorTokens.textPrimary} mt="16px">
          Reset your password
        </Heading>
        <Paragraph size="md" color={colors.gray700} mt="8px">
          Please enter your email address and we'll send you a link to reset your password
        </Paragraph>
        <Input
          id="email-address"
          required
          label="Email Address"
          helperText={email.error.length > 0 ? email.error : ''}
          value={email.value}
          onChange={(e) => handleEmailInputChange(e)}
          error={!!email.error}
          margin="24px 0"
        />
        <ContainedButton size="large" fullWidth disabled={!isEmailValid} loading={isLoading} onClick={handleSubmit}>
          Send Email
        </ContainedButton>
      </Stack>
    </LoginAndRegistrationLayout>
  );
};

export default ResetPassword;
