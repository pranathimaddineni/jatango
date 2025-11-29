import React from 'react';
import { Page } from '../../../lib';
import ProgressStepper from '../../../componentsV2/progressSteps/ProgressSteps';
import ShopSetupLayout from '../../../layouts/ShopSetupLayout';
import ShopContactInfo from '../../../components/shops/ShopContactInfo';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';

const ContactInfo: Page = () => {
  const { query } = useRouter();

  return (
    <>
      <ShopSetupLayout backUrl={`/${query.shopSlug}/shopdetails/store-address`}>
        <ProgressStepper activeStep={5} totalSteps={6} />
        <ShopContactInfo />
      </ShopSetupLayout>
    </>
  );
};

export default ContactInfo;
export const getServerSideProps = withShopAdminLayout();
