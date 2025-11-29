import React, { FC } from 'react';
import { Heading, Paragraph } from '../../../theme/text-variants';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import { colorTokens } from '../../../theme/color-tokens';
import CreateShopForm from '../../../componentsV2/forms/CreateShopForm';
import TextButton from '../../../componentsV2/buttons/TextButton';
import { useRouter } from 'next/router';
import { withTranslations } from '../../../ssr';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

const theme = createTheme({});

const CreateShop: FC = () => {
  const { push, pathname } = useRouter();
  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout alignItems='center' title="Store Details" activeStep={7} backUrl="/signup/shopping-sub-categories">
        <Stack alignItems="flex-start" position="relative">
          <Heading size="xl" color={colorTokens.textPrimary}>
            Create Your Shop
          </Heading>
          <Paragraph size="md">
            Let’s create an online shop for you to sell from. What should your shop to be called?
          </Paragraph>
        </Stack>
        <CreateShopForm />
        <Stack marginTop="24px" direction="row" alignItems="center" justifyContent="center" columnGap="4px">
          <Paragraph size="sm" color={colorTokens.textSubtle}>
            Don't want to be a seller?
          </Paragraph>
          <TextButton size="small" onClick={() => push(`/signup/validate-phone`)}>Skip</TextButton>
        </Stack>
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default CreateShop;

export const getServerSideProps = withTranslations(withPageAuthRequired());
