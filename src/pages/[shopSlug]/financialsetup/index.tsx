import React, { useMemo } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import Stepper from '../../../componentsV2/stepper/Stepper';
import { Heading } from '../../../theme/text-variants';
import SetUpFinancials from '../../../components/shops/SetUpFinancials';
import { useShopBySlug } from '../../../api';

const FinancialSetupPage = () => {
  const { push, query } = useRouter();
  const theme = useMemo(() => createTheme(), []);
  const { shop } = useShopBySlug(query.shopSlug as string);

  return (
    <ThemeProvider theme={theme}>
            <Box maxWidth={"430px"} margin={"0 auto"}>
            <Stepper activeStep={1} />
      <SetUpFinancials />
      <Box paddingLeft={'24px'} paddingRight={'24px'} paddingBottom={'24px'}>
        <ContainedButton
          fullWidth
          loading={false}
          size="large"
          onClick={() => {
            push(`/${query.shopSlug}/financialsetup/connectbank`);
          }}
        >
          Set up Financials
        </ContainedButton>
      </Box>
      <Heading size="sm"></Heading>

            </Box>
      
    </ThemeProvider>
  );
};

export default FinancialSetupPage;
