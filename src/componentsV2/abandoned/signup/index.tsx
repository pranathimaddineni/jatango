import React from 'react';
import { Box, Stack, styled, createTheme, ThemeProvider } from '@mui/material';
import { Heading, Paragraph, Overline } from '@/theme/text-variants';
import ContainedButton from '../../buttons/ContainedButton';
import Logo from '@/img/logo.svg';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import GoogleIcon from '@/img/google-icon.svg';
import AppleIcon from '@mui/icons-material/Apple';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { useRouter } from 'next/router';
import { colorTokens } from '@/theme/color-tokens';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import TextButton from '../../buttons/TextButton';
import FacebookButton from '../../buttons/SocialLoginButtons/FacebookButton';
import AppleButton from '../../buttons/SocialLoginButtons/AppleButton';
import GoogleButton from '../../buttons/SocialLoginButtons/GoogleButton';
import { handleAuthWithGoogle, handleAuthWithFacebook, handleAuthWithApple } from '../../../lib/utils/authentication';
import HeroImage from '@/img/pexels-anna-nekrashevich-12433027.jpg';

const theme = createTheme({});

const SignUp = () => {
  const { push, query } = useRouter();
  const { user } = query;

  return (
    <ThemeProvider theme={theme}>
      <MainWrapper>
        <HeroImageContainer></HeroImageContainer>
        <Box p="16px 0">
          <LoginAndRegistrationLayout centerContent hideFooter>
            <Stack textAlign="center" alignItems="center" justifyContent="center" rowGap="16px">
              <Heading size="lg">Sign up {user === 's' ? 'to sell with' : 'for'}</Heading>
              <Logo height="55px" />
              <Box maxWidth="280px">
                <Paragraph size="sm" color={colorTokens.textSubtle}>
                  {user === 's'
                    ? 'Manage your shop, check notifications, create new shows, and more.'
                    : 'Live shop, track your orders, save your payment info, and more.'}
                </Paragraph>
              </Box>
            </Stack>
            <Stack marginTop="24px" rowGap="16px" textAlign="center">
              <FacebookButton
                fullWidth
                size="large"
                onClick={() =>
                  handleAuthWithFacebook(
                    `${window.location.href.split('?user')[0]}/${user === 's' ? 'create-shop' : 'validate-phone'}`
                  )
                }
              >
                <Stack direction="row" columnGap="8px">
                  <FacebookRoundedIcon />
                  Continue with Facebook
                </Stack>
              </FacebookButton>
              <GoogleButton
                fullWidth
                size="large"
                onClick={() =>
                  handleAuthWithGoogle(
                    `${window.location.href.split('?user')[0]}/${user === 's' ? 'create-shop' : 'validate-phone'}`
                  )
                }
              >
                <Stack direction="row" columnGap="8px">
                  <GoogleIcon />
                  Continue with Gmail
                </Stack>
              </GoogleButton>
              <AppleButton
                fullWidth
                size="large"
                onClick={() =>
                  handleAuthWithApple(
                    `${window.location.href.split('?user')[0]}/${user === 's' ? 'create-shop' : 'validate-phone'}`
                  )
                }
              >
                <Stack direction="row" columnGap="8px">
                  <AppleIcon />
                  Continue with Apple
                </Stack>
              </AppleButton>
              <Overline size="sm" fontWeight="semibold" color={colorTokens.textSubtle}>
                OR
              </Overline>
              <ContainedButton
                fullWidth
                size="large"
                onClick={() => {
                  push(`/signup/create-account?user=${user ? user : 'b'}`);
                }}
              >
                <Stack direction="row" columnGap="8px">
                  <EmailOutlinedIcon />
                  Continue with Email
                </Stack>
              </ContainedButton>
            </Stack>
            <Stack marginTop="24px" direction="row" alignItems="center" justifyContent="center" columnGap="4px">
              <Paragraph size="sm" color={colorTokens.textSubtle}>
                Already have an account?
              </Paragraph>
              <TextButton
                size="small"
                onClick={() => {
                  push('/login');
                }}
              >
                Log In
              </TextButton>
            </Stack>
            <Box margin="24px 0" textAlign="center" display="flex" justifyContent="center">
              <Paragraph size="xs" color={colorTokens.textSubtle}>
                By continuing, you agree to our Terms of Use and acknowledge that you have read our Privacy Policy to
                learn how we collect, use, and share your data.
              </Paragraph>
            </Box>
          </LoginAndRegistrationLayout>
        </Box>
      </MainWrapper>
    </ThemeProvider>
  );
};

export default SignUp;

const MainWrapper = styled(Box)`
  display: grid;
  width: 100%;
  grid-template-columns: 5fr 3fr;
  @media (max-width: 1030px) {
    display: block;
  } ;
`;

const HeroImageContainer = styled(Box)`
  background-image: url('${HeroImage.src}');
  background-size: cover;
  background-position: center;
  height: 100%;
  @media (max-width: 1030px) {
    display: none;
  } ;
`;
