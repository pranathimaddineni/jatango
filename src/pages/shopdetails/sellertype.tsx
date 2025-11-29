import React from 'react';
import { Page } from '../../lib';
import SelectSellerType from '../../components/shops/SelectSellerType';
import { withShopAdminLayout } from '../../ssr';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';

const SellerType: Page = () => {
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={2}
        backUrl={`/shopdetails/guidelines`}
        totalSteps={7}
        hideFooter={true}
      >
        <SelectSellerType />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default SellerType;
export const getServerSideProps = withShopAdminLayout();
