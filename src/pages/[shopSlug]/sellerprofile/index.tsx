import React, { useMemo, useState } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/material';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import Stepper from '../../../componentsV2/stepper/Stepper';
import { Heading } from '../../../theme/text-variants';
import LastStep from '../../../components/shops/LastStep';

const SellerProfile = () => {
  const { push, query } = useRouter();
  const theme = useMemo(() => createTheme(), []);
  const [loader, setLoader] = useState(false);

  return (
    <ThemeProvider theme={theme}>

<Box maxWidth={"430px"} margin={"0 auto"} >
      <Stepper activeStep={2} />
      <LastStep />
      <Box paddingLeft={'24px'} paddingRight={'24px'} paddingBottom={'24px'}>
        <ContainedButton
          fullWidth
          loading={loader}
          size="large"
          onClick={() => {
            setLoader(true);
            push(`/${query.shopSlug}/sellerprofile/sellercategories`);
          }}
        >
          Add to Profile
        </ContainedButton>
      </Box>
      <Heading size="sm"></Heading>
      </Box>
    </ThemeProvider>
  );
};

export default SellerProfile;
