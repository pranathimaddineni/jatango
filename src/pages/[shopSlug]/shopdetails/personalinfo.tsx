import React, { useEffect } from 'react';
import { Page } from '../../../lib';
import { useRouter } from 'next/router';
import { withShopAdminLayout } from '../../../ssr';
import PersonalInfoDetails from '../../../components/shops/PersonalInfoDetails';
import { useShopPaymentAccountsBySlug } from '../../../api';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';

const PersonalInfo: Page = () => {
  const { query, push } = useRouter();
  const { paymentAccounts } = useShopPaymentAccountsBySlug(query.shopSlug as string);

  useEffect(() => {
    if (
      paymentAccounts?.[0]?.id &&
      paymentAccounts?.[0]?.externalAccounts?.nodes?.[0]?.__typename === 'BankAccountExternalAccount'
    ) {
      push(`/${query.shopSlug}/financialsetup`);
    } else if (
      paymentAccounts?.[0]?.id &&
      !(paymentAccounts?.[0]?.externalAccounts?.nodes?.[0]?.__typename === 'BankAccountExternalAccount')
    ) {
      push(`/${query.shopSlug}/financialsetup`);
    }
  }, [paymentAccounts?.[0]]);
  
  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Store Details"
        activeStep={7}
        backUrl={`/${query.shopSlug}/shopdetails/storetype?storetype=individual`}
        hideFooter={true}
        totalSteps={7}
      >
        <PersonalInfoDetails />
      </LoginAndRegistrationLayout>
    </>
  );
};

export default PersonalInfo;
export const getServerSideProps = withShopAdminLayout();
