import React from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import SubPageLayout from '../../../../../layouts/SubPageLayout';
import { useRouter } from 'next/router';
import PackagesList from '../../../../../components/orders/PackagesList';

const SelectPackage: Page = () => {
  return (
    <>
      <PackagesList />
    </>
  );
};

SelectPackage.layout = (props) => {
  const { query } = useRouter();

  return (
    <SubPageLayout
      {...props}
      containerPadding="60px 0px 0px 0px"
      title="Select Package"
      backUrl={`/${query?.shopSlug}/orders/details/${query?.OrderId}`}
    />
  );
};

export default SelectPackage;

export const getServerSideProps = withShopAdminLayout();
