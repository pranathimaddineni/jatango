import React from 'react';
import { Page } from '../../lib';
import { withShopAdminLayout } from '../../ssr';
import {createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import CreateShopForm from '../../componentsV2/forms/CreateShopForm';
import { useRouter } from 'next/router';

const theme = createTheme({});

const CreateShop: Page = () => {
  const { query } = useRouter();
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={3}
        backUrl={`/shopdetails/sellertype?sellerType=${query?.sellerType}`}
        totalSteps={7}
        hideFooter={true}
      >
        <Stack alignItems="flex-start" position="relative">
          <Heading size="lg" color={colorTokens.textPrimary} marginBottom={'8px'}>
            Create Your Store
          </Heading>
          <Paragraph size="md" color={colorTokens.textSubtle}>
            Let’s create an online shop for you to sell from. What should your shop to be called?
          </Paragraph>
        </Stack>
        <CreateShopForm />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default CreateShop;
export const getServerSideProps = withShopAdminLayout();
