import React from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import AverageRevenue from '../../../components/shops/AverageRevenue';
import { ShopSellerType, useShopBySlug } from '../../../api';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const Revenue: Page = () => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Seller Profile"
        activeStep={shop?.shopType === ShopSellerType.AFFILIATE ? 3 : null}
        backUrl={
          shop?.shopType === ShopSellerType.AFFILIATE
            ? `/${query.shopSlug}/sellerprofile/subcategories`
            : `/${query.shopSlug}/sellerprofile/sellercategories`
        }
        totalSteps={shop?.shopType === ShopSellerType.AFFILIATE ? 3 : 2}
        hideFooter={true}
      >
        <AverageRevenue />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default Revenue;
export const getServerSideProps = withShopAdminLayout();
