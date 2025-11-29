import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Congratulate from '../../img/congratulate.json';
import { Lottie } from './SellerCongratulate';
import { ShopSellerType } from '../../api';
import { colors } from '../../theme/colors';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';

interface AllSetUpDetailsProps {
  sellerType?: string;
}

const AllSetUpDetails: FC<AllSetUpDetailsProps> = ({ sellerType }) => {
  const theme = useMemo(() => createTheme(), []);
  const isAffiliate = sellerType === ShopSellerType.AFFILIATE;
  const { push, query } = useRouter();
  const [loader, setLoader] = useState(false);
  return (
    <ThemeProvider theme={theme}>
      <Box  maxWidth={'430px'} margin={'0 auto'} paddingTop={'55px'} paddingLeft={'24px'} paddingRight={'24px'} paddingBottom={'24px'}>
        <Heading size="3xl" textAlign={'center'} color={colorTokens.borderSelected}>
          {!isAffiliate ? 'All set up!' : 'Awesome!'}
        </Heading>
        <Box display={'flex'} justifyContent={'center'} paddingTop={'24px'}>
          <Lottie animationData={Congratulate} loop={false} />
        </Box>
        <Box display={'flex'} justifyContent={'center'}>
          <Heading
            size="xl"
            color={colorTokens.textPrimary}
            textAlign={'center'}
            paddingTop={'24px'}
            fontWeight={'bold'}
            width={'288px'}
          >
            {!isAffiliate ? 'Let’s start exploring!' : 'Request Submitted!'}
          </Heading>
        </Box>
        {isAffiliate && (
          <Box display={'flex'} justifyContent={'center'} flexDirection={'column'}>
            <Paragraph size="md" color={colors.gray700} textAlign={'center'} paddingTop={'24px'} paddingBottom={'24px'}>
              Thank you for requesting to become an influencer. We'll let you know once you are approved!
            </Paragraph>
            <ContainedButton
              size="large"
              fullWidth
              loading={loader}
              onClick={() => {
                setLoader(true), push(`/${query.shopSlug}`);
              }}
            >
              Return to Home
            </ContainedButton>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
};
export default AllSetUpDetails;
