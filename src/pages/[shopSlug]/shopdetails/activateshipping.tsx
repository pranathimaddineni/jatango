import React from 'react';
import { Page } from '../../../lib';
import ActivateShippingCarriers from '../../../components/shops/ActivateShippingCarriers';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const ActivateShipping: Page = () => {
  const { query } = useRouter();

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={4}
        backUrl={`/shopdetails/sellertype`}
        hideFooter={true}
        totalSteps={7}
      >
        {' '}
        <ActivateShippingCarriers />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default ActivateShipping;
export const getServerSideProps = withShopAdminLayout();
