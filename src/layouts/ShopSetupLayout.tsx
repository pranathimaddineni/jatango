import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import React, { FC } from 'react';
import { colorTokens } from '../theme/color-tokens';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import TextButton from '../componentsV2/buttons/TextButton';
import { useRouter } from 'next/router';
import LegalFooterNew from '../components/LegalFooterNew';
import { Paragraph } from '../theme/text-variants';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';

interface ShopSetupLayoutProps {
  backUrl?: string;
  children?: any;
  stripetext?: boolean;
  plaidtext?: boolean;
  skipTo?: string;
}

const theme = createTheme({});

const ShopSetupLayout: FC<ShopSetupLayoutProps> = ({
  children,
  backUrl,
  stripetext = false,
  plaidtext = false,
  skipTo
}) => {
  const { push } = useRouter();
  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <Box
          maxWidth={'430px'}
          margin={'0 auto'}
          paddingTop={'8px'}
          paddingBottom={'8px'}
          display={'flex'}
          justifyContent={'space-between'}
        >
          {backUrl && (
            <TextButton size="small" onClick={() => push(backUrl)}>
              <Stack direction="row" columnGap="4px">
                <BackArrow />
                Back
              </Stack>
            </TextButton>
          )}
          {skipTo && (
            <TextButton size="small" onClick={() => push(skipTo)}>
              <Stack direction="row" columnGap="4px">
                Skip
              </Stack>
            </TextButton>
          )}
        </Box>
        <Box>{children}</Box>
        {stripetext && (
          <Paragraph size="xs" color={colorTokens.textSubtle} textAlign={'center'} padding={'24px 24px 24px 24px'}>
            This information is not stored by Jatango and is securely sent to our payments partner{' '}
            <Paragraph
              size="xs"
              color={colorTokens.textPrimary}
              component="span"
              onClick={() => {
                window.open('https://stripe.com/in', '_blank');
              }}
            >
              Stripe
            </Paragraph>
            . For more info, please read the {''}
            <Paragraph
              size="xs"
              color={colorTokens.textPrimary}
              component="span"
              onClick={() => {
                window.open('https://stripe.com/in/privacy', '_blank');
              }}
            >
              Stripe Privacy Policy
            </Paragraph>
            .
          </Paragraph>
        )}
        {plaidtext && (
          <Paragraph size="xs" color={colorTokens.textSubtle} textAlign={'center'} padding={'24px 24px 24px 24px'}>
            Jatango never has direct access your banking details, all credentials and information is securely processed
            through our verification partner{' '}
            <Paragraph
              size="xs"
              color={colorTokens.textPrimary}
              component="span"
              onClick={() => {
                window.open('https://plaid.com/', '_blank');
              }}
            >
              Plaid.
            </Paragraph>
          </Paragraph>
        )}
        <LegalFooterNew />
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default ShopSetupLayout;

const BackArrow = styled(ArrowBackOutlinedIcon)(() => ({
  fill: colorTokens.buttonTextPrimary
}));
