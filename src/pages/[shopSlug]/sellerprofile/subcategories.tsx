import React from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import SellerSubCategories from '../../../components/shops/SellerSubCategories';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import { ShopSellerType, useShopBySlug } from '../../../api';

const SubCategories: Page = () => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Seller Profile"
        activeStep={2}
        backUrl={`/${query.shopSlug}/sellerprofile/sellercategories`}
        totalSteps={shop?.shopType === ShopSellerType.AFFILIATE ? 3 : 2}
        hideFooter={true}
        skipUrl={`/${query.shopSlug}/sellerprofile/revenue`}
      >
        <SellerSubCategories variant="selling"/>
      </LoginAndRegistrationLayout>
    </>
  );
};

export default SubCategories;
export const getServerSideProps = withShopAdminLayout();
