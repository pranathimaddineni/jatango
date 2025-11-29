import React from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import SearchSellerCategories from '../../../components/shops/SearchCategories';
import { ShopSellerType, useShopBySlug } from '../../../api';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const SellerCategories: Page = () => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Seller Profile"
        activeStep={shop?.shopType === ShopSellerType.AFFILIATE ? 1 : null}
        backUrl={`/${query.shopSlug}/sellerprofile`}
        totalSteps={shop?.shopType === ShopSellerType.AFFILIATE ? 3 : 2}
        hideFooter={true}
      >
        <SearchSellerCategories variant="selling"/>
      </LoginAndRegistrationLayout>
    </>
  );
};

export default SellerCategories;
export const getServerSideProps = withShopAdminLayout();
