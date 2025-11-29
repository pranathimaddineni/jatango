import React, { useEffect, useState } from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import BankConnectType from '../../../components/shops/BankConnectType';
import { useShopPaymentAccountsBySlug } from '../../../api';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import SitTight from '../../../components/shops/SitTight';

const ConnectBank: Page = () => {
  const { push, query } = useRouter();
  const [paymentsuccess, SetPaymentSuccess] = useState(false);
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
    <>
      {paymentsuccess ? (
        <SitTight />
      ) : (
        <LoginAndRegistrationLayout
          alignItems="center"
          title="Financial Setup"
          backUrl={`/${query.shopSlug}/financialsetup`}
          hideFooter={true}
        >
          <BankConnectType SetPaymentSuccess={SetPaymentSuccess} />
        </LoginAndRegistrationLayout>
      )}
    </>
  );
};

export default ConnectBank;
export const getServerSideProps = withShopAdminLayout();
