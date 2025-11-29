import React from 'react';
import { Page } from '../../../../lib';
import ProgressStepper from '../../../../componentsV2/progressSteps/ProgressSteps';
import ShopSetupLayout from '../../../../layouts/ShopSetupLayout';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../../ssr';
import { GetServerSideProps } from 'next';
import { getAccessToken } from '@auth0/nextjs-auth0';
import UploadDocumentsInfo from '../../../../components/shops/DocumentsUpload';


export const getServerSideProps: GetServerSideProps = withShopAdminLayout({
  getServerSideProps: async (context) => {
    const { accessToken } = await getAccessToken(context.req, context.res);
    return {
      props: { accessToken },
    };
  }
});
const UploadDocuments: React.FC<{ accessToken: string }> = ({ accessToken }) => {
  const { query } = useRouter();

  return (
    <>
      <ShopSetupLayout backUrl={`/${query.shopSlug}/financialsetup/businessinfo`}>
        <ProgressStepper activeStep={1} totalSteps={4} activeWidth="50%" nonActiveWidth="25%" />
        <UploadDocumentsInfo accessToken={accessToken}/>
      </ShopSetupLayout>
    </>
  );
};

export default UploadDocuments;