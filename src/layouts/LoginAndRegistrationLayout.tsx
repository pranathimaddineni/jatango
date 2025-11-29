import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import React, { FC } from 'react';
import LegalFooterNew from '../components/LegalFooterNew';
import { colorTokens } from '../theme/color-tokens';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import TextButton from '../componentsV2/buttons/TextButton';
import { useRouter } from 'next/router';
import BackgroundImage from '@/img/RegistrationLoginBackground.png';
import ProgressStepper from '../componentsV2/progressSteps/ProgressSteps';
import { Paragraph } from '../theme/text-variants';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';

interface LoginAndRegistrationLayoutProps {
  backUrl?: string;
  backAction?: () => any;
  children?: any;
  centerContent?: boolean;
  alignItems?: string;
  justifyContent?: string;
  hideFooter?: boolean;
  activeStep?: number | null;
  title?: string;
  skipUrl?: string;
  totalSteps?: number;
}

const theme = createTheme({});

const LoginAndRegistrationLayout: FC<LoginAndRegistrationLayoutProps> = ({
  children,
  backUrl,
  backAction,
  centerContent = false,
  alignItems = 'flex-start',
  justifyContent = 'flex-start',
  hideFooter = false,
  activeStep = 0,
  title,
  skipUrl,
  totalSteps = 6
}) => {
  const { push } = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <MainWrapper centerContent={centerContent} alignItems={alignItems} justifyContent={justifyContent}>
          <Box width="100%" boxSizing="border-box" maxWidth="430px">
            <Grid container p={backAction || backUrl ? '0' : '8px 0'} alignItems="center">
              <Grid item xs={3}>
                {(backAction || backUrl) && (
                  <TextButton
                    size="small"
                    onClick={() => (backAction ? backAction?.() : push(backUrl ?? ''))}
                    padding="0"
                  >
                    <Stack direction="row" columnGap="4px">
                      <BackArrow />
                      Back
                    </Stack>
                  </TextButton>
                )}
              </Grid>
              <Grid item xs={6}>
                <Paragraph size="md" fontWeight="bold" textAlign="center">
                  {title}
                </Paragraph>
              </Grid>
              <Grid item xs={3} textAlign="right">
                {skipUrl && (
                  <TextButton size="small" onClick={() => push(skipUrl ?? '')} padding="0">
                    <Stack direction="row" columnGap="4px">
                      Skip
                    </Stack>
                  </TextButton>
                )}
              </Grid>
            </Grid>
          </Box>
          <Container backUrl={backUrl} backAction={backAction ? true : false}>
            {activeStep ? (
              <Box mb="16px" marginTop={'8px'}>
                <ProgressStepper
                  activeStep={activeStep}
                  totalSteps={totalSteps || 6}
                  paddingLeft="0"
                  paddingRight="0"
                />
              </Box>
            ) : (
              ''
            )}
            {children}
          </Container>
          {!hideFooter && <LegalFooterNew />}
        </MainWrapper>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default LoginAndRegistrationLayout;

const MainWrapper = styled(Box)<{ centerContent: boolean; justifyContent: string; alignItems: string }>(
  ({ centerContent, justifyContent, alignItems }) => ({
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: centerContent ? 'center' : alignItems,
    justifyContent: centerContent ? 'center' : justifyContent,
    width: '100%',
    height: '100vh',
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(${BackgroundImage.src})`,
    backgroundSize: 'contain',
    padding: '16px 24px'
  })
);

const Container = styled(Box)<{ backUrl: string | undefined; backAction: boolean }>(({ backUrl, backAction }) => ({
  boxSizing: 'border-box',
  padding: `0px`,
  maxWidth: '430px'

  // ['@media (max-width: 500px)']: {
  //   width: '360px'
  // }
}));

const BackArrow = styled(ArrowBackOutlinedIcon)(() => ({
  fill: colorTokens.buttonTextPrimary
}));

// const TextButton = styled(Button)(() => ({
//   justifyContent: 'start',
//   padding: 0,
//   textTransform: 'none',
//   color: colorTokens.textPrimary,
//   fontFamily: 'Poppins',
//   fontSize: '14px',
//   letterSpacing: '0',
//   fontWeight: '600'
// }));
