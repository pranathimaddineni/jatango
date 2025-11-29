import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import TextButton from '@/componentsV2/buttons/TextButton';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { Heading, Overline, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import { useRouter } from 'next/router';
import {
  CardDeclineCode,
  PaymentErrorCode,
  Show,
  useCheckout,
  useShowBySlug,
  viewerCustomer,
  viewerQuery
} from '@/api';
import PlaceOrderButton from '@/componentsV2/buttons/PlaceOrderButton';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withQueries } from '@/ssr';
import { Page, useSplitScreen } from '@/lib';
import PaymentProcessing from '@/componentsV2/loading/PaymentProcessing';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';
import { SpliScreenBreakPoints } from '../../../../../../MetaData';

const theme = createTheme({});

interface SummaryProps {
  ipAddress?: string;
}

const Summary: Page<SummaryProps> = ({ ipAddress }) => {
  const [backButtonClicked, setBackButtonClicked] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentErrorCode, setPaymentErrorCode] = useState<PaymentErrorCode | null>(null);
  const [cardDeclineCode, setCardDeclineCode] = useState<CardDeclineCode | null>(null);
  const isSplitScreen = useSplitScreen();

  const { push, query } = useRouter();
  const { checkout, loading } = useCheckout(query.id as string);
  const { show } = useShowBySlug(query.shopSlug as string, query.showSlug as string);

  const items = checkout?.checkoutLineItems?.edges?.length;
  const subtotal = checkout?.subtotal?.amount;
  const total = checkout?.total?.amount;
  const estimatedSalesTax = checkout?.salesTaxTotal?.amount;
  const shippingAndHandling = checkout?.shippingTotal?.amount;
  const paymentMethod = checkout?.customerPaymentMethod;
  const shipToAddress = checkout?.shippingCustomerAddress?.address;

  if (placingOrder) {
    return <PaymentProcessing isSplitScreen={isSplitScreen}/>;
  }

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay open={loading} loadingText='Loading...'/>
      <Stack direction="row" alignItems="center" justifyContent="space-between" pr="16px">
        <TextButton
          loading={backButtonClicked}
          size="small"
          onClick={() => {
            setBackButtonClicked(true);
            push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout?id=${query.id}`);
          }}
        >
          <Stack direction="row">
            <ArrowBackOutlinedIcon />
            Back
          </Stack>
        </TextButton>
        <Heading size="md" color={colorTokens.textPrimary}>
          Order Details
        </Heading>
      </Stack>
      <Box height="100vh" position="relative">
        <Stack gap="8px" padding="8px 16px">
          <Overline size="sm">SUMMARY</Overline>
          <SummaryDetailsContainer>
            <Stack direction="row" gap="16px" justifyContent="space-between">
              <Paragraph size="md">{`Items (${items})`}</Paragraph>
              <Paragraph size="md" fontWeight="bold">
                ${subtotal!}
              </Paragraph>
            </Stack>
            <Stack direction="row" gap="16px" justifyContent="space-between">
              <Paragraph size="md">Estimated sales tax</Paragraph>
              <Paragraph size="md" fontWeight="bold">
                ${estimatedSalesTax!}
              </Paragraph>
            </Stack>
            <Stack direction="row" gap="16px" justifyContent="space-between">
              <Paragraph size="md">Shipping & Handling</Paragraph>
              <Paragraph size="md" fontWeight="bold">
                ${shippingAndHandling!}
              </Paragraph>
            </Stack>
            <Stack direction="row" gap="16px" justifyContent="space-between">
              <Paragraph size="lg" fontWeight="bold">
                Order total
              </Paragraph>
              <Paragraph size="lg" fontWeight="bold" color={colorTokens.textPrimary}>
                ${total!}
              </Paragraph>
            </Stack>
          </SummaryDetailsContainer>
        </Stack>
        <Stack p="16px">
          <PlaceOrderButton
            disabled={!paymentMethod?.brand || !shipToAddress?.formatted}
            checkout={checkout!}
            show={show as Show}
            setPaymentErrorCode={setPaymentErrorCode}
            setCardDeclineCode={setCardDeclineCode}
            setPlacingOrder={setPlacingOrder}
            ipAddress={ipAddress}
          />
        </Stack>
      </Box>
    </ThemeProvider>
  );
};

export default Summary;

const SummaryDetailsContainer = styled(Stack)(() => ({
  gap: "16px",
  [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
    gap: "8px"
  }
}))

export const getServerSideProps = withPageAuthRequired({
  getServerSideProps: async (context) => {
    let ipAddress = context.req.headers['x-real-ip'] ?? context.req.connection.remoteAddress;

    if (ipAddress === '::1') ipAddress = '127.0.0.1';

    const result = await withQueries(viewerQuery, viewerCustomer)(context);

    return {
      props: {
        ipAddress,
        ...(result as any).props
      }
    };
  }
});
