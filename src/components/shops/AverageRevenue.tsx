import { Box, ThemeProvider, createTheme, styled, Radio } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { colors } from '../../theme/colors';
import { ShopRevenueType, useShopBySlug, useUpdateShop } from '../../api';

interface AverageRevenueProps {}

const AverageRevenue: FC<AverageRevenueProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [updateshop] = useUpdateShop();
  const [loader, setLoader] = useState(false);
  const [selectedSellerType, setSelectedSellerType] = useState<ShopRevenueType>();
  const { shop } = useShopBySlug(query.shopSlug as string);

  const revenuesRange = [
    {
      value: ShopRevenueType.NEW_SELLER,
      title: 'Nothing, I’m a brand new seller'
    },
    {
      value: ShopRevenueType.BELOW1_K,
      title: 'Less than $1,000'
    },
    {
      value: ShopRevenueType.BETWEEN1_K_TO5_K,
      title: '$1,000 - $5,000'
    },
    {
      value: ShopRevenueType.BETWEEN5_K_TO20_K,
      title: '$5,000 - $20,000'
    },
    {
      value: ShopRevenueType.BETWEEN20_K_TO50_K,
      title: '$20,000 - $50,000'
    },
    {
      value: ShopRevenueType.ABOVE50_K,
      title: '$50,000+'
    }
  ];
  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedSellerType(event.target.value as ShopRevenueType);
  };

  const handleContinue = () => {
    setLoader(true);
    if (query.shopSlug && shop) {
      updateshop({
        shopId: shop?.id,
        revenueType: selectedSellerType
      }).then(() => {
        push(`/${query.shopSlug}/sellerprofile/allsetup`);
      });
    }
  };
  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Average Revenue
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          If you are currently selling products, what is your average monthly revenue?
        </Paragraph>
        <Box marginTop={'24px'}>
          {revenuesRange.map((item, index) => (
            <Box display={'flex'} paddingBottom={'24px'} key={index}>
              <Box>
                <CustomRadio
                  value={item.value}
                  checked={selectedSellerType === item.value}
                  onChange={handleRadioChange}
                />
              </Box>
              <Box>
                <Paragraph size="md" color={colors.black} marginTop={'2px'}>
                  {item.title}
                </Paragraph>
              </Box>
            </Box>
          ))}
        </Box>
        <ContainedButton
          fullWidth
          disabled={!selectedSellerType}
          loading={loader}
          size="large"
          onClick={() => {
            handleContinue();
          }}
        >
          Continue
        </ContainedButton>
      </Box>
    </ThemeProvider>
  );
};
export default AverageRevenue;

const CustomRadio = styled(Radio)({
  color: colors.gray300,
  height: '20px',
  width: '20px',
  marginTop: '4px',
  marginRight: '8px',
  '&.Mui-checked': {
    color: colors.purple500
  }
});
