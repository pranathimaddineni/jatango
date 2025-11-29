import React from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import SelectStoreType from '../../../components/shops/SelectStoreType';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const SellerType: Page = () => {
  const { query } = useRouter();
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={6}
        backUrl={`/${query.shopSlug}/shopdetails/store-address`}
        hideFooter={true}
        totalSteps={7}
      >
        <SelectStoreType storetype={(query?.storetype as 'individual' | 'business' | null) || null} />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default SellerType;
export const getServerSideProps = withShopAdminLayout();
