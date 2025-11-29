import React, { FC } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

import ShopDetailsForm from '../../../componentsV2/forms/ShopDetailsForm';
import { withTranslations } from '../../../ssr';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

const theme = createTheme({});

interface ShopDetailsProps {
  shopName: string;
  shopSlug: string;
}

const ShopDetails: FC<ShopDetailsProps> = ({}) => {
  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout
        backUrl="/signup/create-shop"
        alignItems="center"
        activeStep={9}
        title="Store Details"
      >
        <ShopDetailsForm />
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default ShopDetails;

export const getServerSideProps = withTranslations(withPageAuthRequired());
