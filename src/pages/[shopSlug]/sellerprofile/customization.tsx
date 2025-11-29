import React from 'react';
import { Page } from '../../../lib';
import ProgressStepper from '../../../componentsV2/progressSteps/ProgressSteps';
import ShopSetupLayout from '../../../layouts/ShopSetupLayout';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import ProfileCustomization from '../../../components/shops/ProfileCustomization';

const Customization: Page = () => {
  const { query } = useRouter();
  return (
    <>
      <ShopSetupLayout backUrl={`/${query.shopSlug}/sellerprofile/revenue`} skipTo={`/${query.shopSlug}/sellerprofile/allsetup`}>
      <ProgressStepper activeStep={4} totalSteps={5} activeWidth="50%" nonActiveWidth="25%" />
       <ProfileCustomization />
      </ShopSetupLayout>
    </>
  );
};

export default Customization;
export const getServerSideProps = withShopAdminLayout();