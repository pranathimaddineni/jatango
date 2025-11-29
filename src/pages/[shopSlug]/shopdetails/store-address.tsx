import React from 'react';
import { Page } from '../../../lib';
import ShipFromAddress from '../../../components/shops/ShipFromAddress';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const StoreAddress: Page = () => {
  const { query } = useRouter();
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={5}
        backUrl={`/${query.shopSlug}/shopdetails/activateshipping`}
        hideFooter={true}
        totalSteps={7}
      >
        <ShipFromAddress />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default StoreAddress;
export const getServerSideProps = withShopAdminLayout();
