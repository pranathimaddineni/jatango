import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { colors } from '../../theme/colors';
import OutlineButton from '../../componentsV2/buttons/OutlineButton';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { useRouter } from 'next/router';
import { useCreateLinkToken, useExchangePublicToken, useShopBySlug, useViewer } from '../../api';
import { usePlaidLink } from 'react-plaid-link';

interface BankConnectTypeProps {
  SetPaymentSuccess: (success: boolean) => void;
}

const BankConnectType: FC<BankConnectTypeProps> = ({ SetPaymentSuccess }) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [linkToken, setLinkToken] = useState('');
  const [createLinkToken] = useCreateLinkToken();
  const [exchangePublicToken] = useExchangePublicToken();
  const { viewer } = useViewer();
  const { shop } = useShopBySlug(query?.shopSlug as string);
  const shopId = shop?.id as string;

  const generateToken = async () => {
    if (viewer) {
      createLinkToken({
        userId: viewer?.id || ''
      })
        .then((data) => {
          if (data.string) {
            setLinkToken(data.string);
          }
        })
        .catch((error) => {
          console.error('Error creating link token:', error);
        });
    }
  };

  useEffect(() => {
    generateToken();
  }, []);

  const onSuccess = useCallback(
    (public_token, metadata) => {
      SetPaymentSuccess(true);
      exchangePublicToken({
        publicToken: public_token,
        shopId: shopId
      })
        .then((data) => {
          if (data) {
            push(`/${query.shopSlug}/financialsetup/connected`);
          }
        })
        .catch((error) => {
          SetPaymentSuccess(false);
          console.error('Error exchanging public token:', error);
        });
    },
    [exchangePublicToken]
  );

  const config: Parameters<typeof usePlaidLink>[0] = {
    token: linkToken!,
    onSuccess
  };
  const { open, ready } = usePlaidLink(config);

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Where should we deposit your funds?
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Link a bank account so we can pay you!
        </Paragraph>
        <Paragraph size="sm" paddingTop={'24px'} color={colors.black}>
          Jatango uses Plaid to verify your account information. Plaid allows us to instantly link your bank account.{' '}
          <Paragraph
            size="sm"
            color={colors.purple500}
            component="span"
            onClick={() => {
              window.open(
                'https://plaid.com/products/auth/?utm_source=Google&utm_medium=paid&utm_campaign=DEPT_SEM_Google_Brand_ACQ_Performance_NAMER_US-CA_Core_CPA-ROAS_BAU_Exact&utm_term=Core_KW-Exact_plaid-bank-connection&utm_content=plaid%20bank%20connection&gad_source=1&gclid=CjwKCAjwtNi0BhA1EiwAWZaANJopFqOgZAIJ3FhG90JdWxuy_nkAjzNgx3R2wCMv51wGcvBYZrN33RoC9b8QAvD_BwE',
                '_blank'
              );
            }}
          >
            Learn more
          </Paragraph>
        </Paragraph>
        <Paragraph size="sm" paddingTop={'16px'} paddingBottom={'24px'} color={colors.black}>
          Once linked, we may verify your account by depositing less than $1 into it and then withdrawing the same
          amount. This helps us ensure you have a non-negative balance so we avoid overdraft fees.
        </Paragraph>

        <ContainedButton fullWidth loading={false} size="large" onClick={() => open()} disabled={!ready}>
          <Box paddingRight={'4px'} paddingTop={'6px'}>
            <AccountBalanceIcon />
          </Box>{' '}
          Link Account
        </ContainedButton>
        <Box paddingTop={'14px'} paddingBottom={'24px'}>
          <OutlineButton
            fullWidth
            loading={false}
            size="large"
            onClick={() => push(`/${query.shopSlug}/financialsetup/addaccount`)}
          >
            Enter Manually
          </OutlineButton>
        </Box>
        <Paragraph size="sm" paddingTop={'24px'} color={colors.gray700} textAlign={'center'}>
          Jatango never has direct access your banking details, all credentials and information is securely processed
          through our verification partner{' '}
          <Paragraph
            size="sm"
            color={colors.purple500}
            component="span"
            onClick={() => {
              window.open(
                'https://plaid.com/products/auth/?utm_source=Google&utm_medium=paid&utm_campaign=DEPT_SEM_Google_Brand_ACQ_Performance_NAMER_US-CA_Core_CPA-ROAS_BAU_Exact&utm_term=Core_KW-Exact_plaid-bank-connection&utm_content=plaid%20bank%20connection&gad_source=1&gclid=CjwKCAjwtNi0BhA1EiwAWZaANJopFqOgZAIJ3FhG90JdWxuy_nkAjzNgx3R2wCMv51wGcvBYZrN33RoC9b8QAvD_BwE',
                '_blank'
              );
            }}
          >
            Plaid .{' '}
          </Paragraph>
        </Paragraph>
      </Box>
    </ThemeProvider>
  );
};
export default BankConnectType;
