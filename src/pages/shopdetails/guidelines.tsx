import React from 'react';
import { Page } from '../../lib';
import SellerGuidelines from '../../components/shops/SellerGuidelines';
import { withShopAdminLayout } from '../../ssr';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';

const Guidelines: Page = () => {
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={1}
        backUrl="/shopdetails"
        hideFooter={true}
        totalSteps={7}
      >
        <SellerGuidelines />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default Guidelines;
export const getServerSideProps = withShopAdminLayout();
