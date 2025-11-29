import React, { useEffect, useState } from 'react';
import { Page } from '../../../lib';
import ShopSetupLayout from '../../../layouts/ShopSetupLayout';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import AddBankAccount from '../../../components/shops/AddBankAccount';
import { useShopBySlug, useShopPaymentAccountsBySlug } from '../../../api';

const AddAccount: Page = () => {
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { paymentAccounts } = useShopPaymentAccountsBySlug(query.shopSlug as string);

  useEffect(() => {
    if (
      paymentAccounts?.[0]?.id &&
      paymentAccounts?.[0]?.externalAccounts?.nodes?.[0]?.__typename === 'BankAccountExternalAccount'
    ) {
      push(`/${query.shopSlug}/sellerprofile`);
    }
  }, [paymentAccounts?.[0]]);

  return (
    
    <ShopSetupLayout backUrl={`/${query.shopSlug}/financialsetup/connectbank`} stripetext={true}>
      {/* <ProgressStepper
        activeStep={shop && shop.legalBusinessName ? 3 : 2}
        totalSteps={shop && shop.legalBusinessName ? 4 : 3}
        activeWidth="50%"
        nonActiveWidth="25%"
      /> */}
      <AddBankAccount />
    </ShopSetupLayout>
  );
};

export default AddAccount;
export const getServerSideProps = withShopAdminLayout();
