import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import TextButton from '@/componentsV2/buttons/TextButton';
import CodeInput from '../../componentsV2/inputs/CodeInput';
import { CodeStatus, getLastFourChars } from '../../FormUtils/codeInputForm';
import { useRouter } from 'next/router';
import { useVerifyCode } from '../../api';
import ProgressSpinner from '../../components/ProgressSpinner';

interface VerifyPhoneNumberFormProps {
  phoneNumber: string;
  handleResendCode: () => void;
  setOpenSnackBar: Dispatch<SetStateAction<any>>;
  onSuccess?: () => void;
}

const VerifyPhoneNumberForm: FC<VerifyPhoneNumberFormProps> = ({
  phoneNumber,
  handleResendCode,
  setOpenSnackBar,
  onSuccess
}) => {
  const [codeStatus, setCodeStatus] = useState<CodeStatus>('idle');
  const [codeError, setCodeError] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [codeValue, setCodeValue] = useState('');

  const { push, query } = useRouter();
  const [verifyCode, { error: verifyCodeError, loading: verifyCodeLoading }] = useVerifyCode();

  const handleCodeChange = (value: any) => {
    setCodeValue(value);
  };

  const handleVerifyCode = async () => {
    try {
      const { phoneNumberVerificationResponse } = await verifyCode({
        phoneNumber: phoneNumber,
        verificationCode: codeValue
      });
      if (!verifyCodeError && !verifyCodeLoading && phoneNumberVerificationResponse?.success) {
        setRedirecting(true)
        onSuccess?.();
      } else {
        setRedirecting(false);
        setOpenSnackBar({
          open: true,
          severity: 'error',
          description: phoneNumberVerificationResponse?.message ?? 'Something went wrong. Please try again.'
        });
        setCodeStatus('error');
        setCodeError(true);
        setCodeValue('');
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (codeValue.length === 6) {
      handleVerifyCode();
    }
  }, [codeValue]);

  useEffect(() => {
    if (codeStatus === 'expired') {
      handleResendCode();
      setCodeValue('');
    }
  }, [codeValue, codeStatus]);

  return (
    <Box p="0">
      {redirecting ? (
        <Box pt="24px">
          <ProgressSpinner size="48px" />
        </Box>
      ) : (
        <Stack pt="24px" gap="24px">
          <Stack gap="8px">
            <CodeInput value={codeValue} onChange={handleCodeChange} />
            {codeError && (
              <Paragraph size="sm" color={colorTokens.textAlert} textAlign="center">
                Code entered incorrectly. Please try again.
              </Paragraph>
            )}
          </Stack>
          <Stack direction="row" alignItems="center" justifyContent="center">
            <Paragraph size="sm">Didn't receive the code?</Paragraph>
            <TextButton
              size="medium"
              onClick={() => {
                handleResendCode();
              }}
            >
              Resend code
            </TextButton>
          </Stack>
        </Stack>
      )}
    </Box>
  );
};

export default VerifyPhoneNumberForm;
