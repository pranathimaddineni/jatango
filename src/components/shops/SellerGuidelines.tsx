import { Box, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';

interface SellerGuidelinesProps {}

const SellerGuidelines: FC<SellerGuidelinesProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push } = useRouter();
  const [loader, setLoader] = useState(false);

  const guidelines = [
    {
      id: 1,
      title: 'Be friendly and communicative',
      description: 'Treat everyone with respect, be supportive, and answer questions in a timely manner.'
    },
    {
      id: 2,
      title: 'Don’t lie to or mislead customers',
      description: 'Only share honest and truthful information about products you’re selling.'
    },
    {
      id: 3,
      title: 'No illegal or inappropriate activity',
      description: 'Jatango does not allow the sale of drugs, alcohol, counterfeits, or explicit content.'
    },
    {
      id: 4,
      title: 'Package items securely',
      description: 'Don’t overpack and packaging material to help guarantee items arrive safely.'
    },
    {
      id: 5,
      title: 'Ship items promptly',
      description: 'Items must be shipped within 2 business days after an order has been placed.'
    }
  ];

  const handleAcceptGuidelines = () => {
    setLoader(true);
    push(`/shopdetails/sellertype`);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Seller Guidelines
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Before we get started, here are a few rules we expect all sellers to follow:
        </Paragraph>
        {guidelines.map((item, index) => (
          <Box display={'flex'} paddingTop={'16px'} key={index}>
            <Box>
              <Heading size="2xl" color={colorTokens.textPrimary}>
                {item.id}
              </Heading>
            </Box>
            <Box paddingLeft={'16px'}>
              <Paragraph size="lg" fontWeight={'bold'} color={colors.black}>
                {item.title}
              </Paragraph>
              <Paragraph size="sm" color={colors.black}>
                {item.description}
              </Paragraph>
            </Box>
          </Box>
        ))}
         <Paragraph size="xs" color={colors.gray800} paddingBottom={'24px'} paddingTop={'24px'}>
          By continuing, you’re agreeing to the above guidelines as well as our{' '}
          <Links size="xs" component="span" onClick={() => push('/legal/terms')}>
            {' '}
            Terms of Service
          </Links>{' '}
          and{' '}
          <Links size="xs" component="span" onClick={() => push('/legal/privacy')}>
            Privacy Policy.
          </Links>
        </Paragraph>
        <Box paddingBottom={'24px'}>
          <ContainedButton
            fullWidth
            size="large"
            loading={loader}
            onClick={() => {
              handleAcceptGuidelines();
            }}
          >
            Agree
          </ContainedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
};
export default SellerGuidelines;

const Links = styled(Paragraph)`
  text-decoration: underline;
`;
