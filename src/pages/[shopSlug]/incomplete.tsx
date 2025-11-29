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
import { useShopBySlug } from '../../api';
import { MapShopCompletionToUrl } from '../../MetaData';


const DiveBackIn = () => {
  const { push, query } = useRouter();
  const theme = useMemo(() => createTheme(), []);
  const [loading, setLoading] = useState(false);
  const { shop } = useShopBySlug(query.shopSlug as string);

  const getLastStep = () => {
    setLoading(true);
    if (shop && shop.shopSetupLastCompleted !== "COMPLETED") {
        push(`/${shop.slug}/${MapShopCompletionToUrl[shop?.shopSetupLastCompleted as keyof typeof MapShopCompletionToUrl]}`)
      }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box maxWidth="430px" margin="0 auto">
        <Stepper activeStep={0} />
        <>
          <SellerCongratulate isIncomplete/>

          <Box paddingLeft={'24px'} paddingRight={'24px'} paddingBottom={'24px'}>
            <ContainedButton
              fullWidth
              loading={loading}
              size="large"
              onClick={() => {
                getLastStep();
              }}
            >
              Continue Setup
            </ContainedButton>
          </Box>
        </>
      </Box>
    </ThemeProvider>
  );
};

export default DiveBackIn;
export const getServerSideProps = withShopAdminLayout();
