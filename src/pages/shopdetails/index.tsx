import React, { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import SellerCongratulate from '../../components/shops/SellerCongratulate';
import Stepper from '../../componentsV2/stepper/Stepper';
import { Heading, Paragraph } from '../../theme/text-variants';
import { withShopAdminLayout } from '../../ssr';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';

const ShopDetailsPage = () => {
  const { push } = useRouter();
  const theme = useMemo(() => createTheme(), []);
  const [loading, setLoading] = useState(false);

  const getLastStep = () => {
    setLoading(true);
    push(`/shopdetails/guidelines`);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box maxWidth="430px" margin="0 auto">
        <Stepper activeStep={0} />
        <>
          <SellerCongratulate />

          <Box paddingLeft={'24px'} paddingRight={'24px'} paddingBottom={'24px'}>
            <ContainedButton
              fullWidth
              loading={loading}
              size="large"
              onClick={() => {
                getLastStep();
              }}
            >
              Let's Go!
            </ContainedButton>
          </Box>
          <Paragraph size="sm" textAlign={'center'} color={colors.gray700} paddingBottom={'24px'}>
            Don’t want to be a seller?
            <Heading
              size="sm"
              color={colorTokens.borderSelected}
              component="span"
              marginLeft={'16px'}
              onClick={() => push('/account')}
            >
              Skip
            </Heading>
          </Paragraph>
          <Heading size="sm"></Heading>
        </>
      </Box>
    </ThemeProvider>
  );
};

export default ShopDetailsPage;
export const getServerSideProps = withShopAdminLayout();
