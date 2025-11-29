import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Body,
  BodyProps,
  Button,
  css,
  Heading,
  HeadingProps,
  Paragraph,
  ParagraphProps,
  styled,
  VStack
} from '@jatango/design';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { ShopAdminLayout } from '@/layouts';
import {
  useCreateExternalAccount,
  useShopBySlug,
  shopPaymentAccountsBySlugQuery,
  useCreatePaymentAccount,
  useCreatePaymentAccountOnboardingLink,
  useShopPaymentAccountsBySlug
} from '@/api';
import PayoutsForm from '@/components/settings/payments/PayoutsForm';
import { toast } from 'react-toastify';

const PageTitle = styled((props: HeadingProps) => <Heading level={5} {...props} />)(
  css({
    fontWeight: '600',
    fontSize: '1.5rem',
    lineHeight: '1.75rem'
    //alignItems: 'center'
  })
);
const Title = styled((props: ParagraphProps) => <Paragraph {...props} />)(
  css({
    fontWeight: '700',
    fontSize: '1.125rem',
    lineHeight: '1.75rem'
    //alignItems: 'center'
  })
);
const Description = styled((props: BodyProps) => <Body {...props} />)(
  css({
    fontWeight: '400',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    color: '#565872;'
  })
);

export type SettingsPaymentsPageProps = {
  ipAddress: string;
};

const SettingsPaymentsPage: Page<SettingsPaymentsPageProps> = ({ ipAddress }) => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { paymentAccounts, loading: loadingPaymentAccounts } = useShopPaymentAccountsBySlug(query.shopSlug as string);
  const [createExternalAccount] = useCreateExternalAccount();
  const [createPaymentAccount] = useCreatePaymentAccount();
  const [createOnboardingLink] = useCreatePaymentAccountOnboardingLink();
  const [loadingAccount, setLoadingAccount] = useState<boolean>(false);

  const paymentAccount = paymentAccounts[0];

  const onAddBankAccount = useCallback(
    async (token: string) => {
      try {
        await createExternalAccount({
          token,
          paymentAccountId: paymentAccount.id,
          defaultForCurrency: true
        });
      } catch (error) {
        console.error(error);
        toast.error('Error creating external account.');
      }
    },
    [createExternalAccount, paymentAccount]
  );

  const onCreatePaymentAccount = useCallback(async () => {
    setLoadingAccount(true);
    try {
      const { paymentAccount } = await createPaymentAccount({
        shopId: shop!.id,
        tosAcceptanceDate: new Date(Date.now() - 1).toISOString(),
        tosAcceptanceIp: ipAddress
      });

      const { paymentAccountLink } = await createOnboardingLink({
        paymentAccountId: paymentAccount!.id,
        returnUrl: `${window.location.origin}/${query.shopSlug}/settings/payments`
      });

      if (paymentAccountLink) window.location.href = paymentAccountLink.url;
    } catch {
      setLoadingAccount(false);
    }
  }, [paymentAccount]);

  const onUpdatePaymentAccount = useCallback(async () => {
    setLoadingAccount(true);
    try {
      const { paymentAccountLink } = await createOnboardingLink({
        paymentAccountId: paymentAccount!.id,
        returnUrl: `${window.location.origin}/${query.shopSlug}/settings/payments`
      });

      if (paymentAccountLink) window.location.href = paymentAccountLink.url;
    } catch {
      setLoadingAccount(false);
    }
  }, [paymentAccount]);

  return (
    <VStack bg="white" alignItems="center" pb="4rem" minHeight="100%">
      <VStack padding="1rem" maxWidth="32rem">
        <PageTitle>Payments</PageTitle>
        <Title>Business Information</Title>
        <Description>
          We collect information about your business and it’s representatives to validate your eligibility to enroll in
          the JatangoPay program. Click the button below to update your business information.
        </Description>
        <Button
          colorScheme="primary"
          onPress={Boolean(paymentAccount) ? onUpdatePaymentAccount : onCreatePaymentAccount}
          isLoading={loadingAccount}
        >
          {Boolean(paymentAccount) ? 'Update business info' : 'Add business info'}
        </Button>
      </VStack>
      {paymentAccount && (
        <PayoutsForm
          externalAccounts={paymentAccount?.externalAccounts?.nodes || []}
          loadingExternalAccounts={loadingPaymentAccounts}
          onAddBankAccount={onAddBankAccount}
        />
      )}
    </VStack>
  );
};

SettingsPaymentsPage.layout = ShopAdminLayout;

export default SettingsPaymentsPage;

export const getServerSideProps = withShopAdminLayout({
  getServerSideProps: async (context) => {
    let ipAddress = context.req.headers['x-real-ip'] ?? context.req.connection.remoteAddress;

    if (ipAddress === '::1') ipAddress = '127.0.0.1';

    return {
      props: {
        ipAddress
      }
    };
  },
  queries: [shopPaymentAccountsBySlugQuery],
  translations: ['cards']
});
