import React, { useEffect } from 'react';
import { Page } from '../../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../../ssr';
import BusinessInfoDetails from '../../../../components/shops/BusinessInfoDetails';
import { useShopPaymentAccountsBySlug } from '../../../../api';
import LoginAndRegistrationLayout from '../../../../layouts/LoginAndRegistrationLayout';

const BusinessInfo: Page = () => {
  const { push, query } = useRouter();
  const { paymentAccounts } = useShopPaymentAccountsBySlug(query.shopSlug as string);

  useEffect(() => {
    if (
      paymentAccounts?.[0]?.id &&
      paymentAccounts?.[0]?.externalAccounts?.nodes?.[0]?.__typename === 'BankAccountExternalAccount'
    ) {
      push(`/${query.shopSlug}/shopdetails/activateshipping`);
    } else if (
      paymentAccounts?.[0]?.id &&
      !(paymentAccounts?.[0]?.externalAccounts?.nodes?.[0]?.__typename === 'BankAccountExternalAccount')
    ) {
      push(`/${query.shopSlug}/shopdetails/activateshipping`);
    }
  }, [paymentAccounts?.[0]]);

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={7}
        backUrl={`/${query.shopSlug}/shopdetails/storetype?storetype=business`}
        hideFooter={true}
        totalSteps={7}
      >
        {' '}
        <BusinessInfoDetails />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default BusinessInfo;
export const getServerSideProps = withShopAdminLayout();
