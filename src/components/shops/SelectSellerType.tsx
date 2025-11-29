import { Box, FormControlLabel, Radio, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { ShopSellerType, toGidString, useSetUpShop, useShopBySlug } from '../../api';

interface SelectSellerTypeProps {}

const SelectSellerType: FC<SelectSellerTypeProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [selectedSellerType, setSelectedSellerType] = useState<ShopSellerType | null>(
    (query?.sellerType as ShopSellerType) || null
  );
  const [loader, setLoader] = useState(false);

  const guidelines = [
    {
      title: 'Seller / Retailer',
      value: ShopSellerType.STANDARD,
      description:
        'I have my own inventory of products that I plan to sell or I want an influencer / affiliate to sell them for me. I also want the option to be an influencer / affiliate seller for others.'
    },
    {
      title: 'Influencer / Affiliate',
      value: ShopSellerType.AFFILIATE,
      description:
        'I don’t have my own inventory of products, but will instead collaborate with other sellers and wholesalers to sell their products. All requests to be an influencer / affiliate will be reviewed for approval.'
    },
    {
      title: 'Wholesaler',
      value: ShopSellerType.SELLER,
      description:
        'I have wholesale products that I want to sell to the Jatango community or work with an influencer / affiliate to sell my products at retail prices.'
    }
  ];

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedSellerType(event.target.value as ShopSellerType);
  };

  const handleSelectSellerType = () => {
    setLoader(true);
    // if (query.shopSlug && shop) {
    //   setUpShop({
    //     shopId: toGidString('Shop', shop.id as string),
    //     isSellerGuidelinesAgreed: null,
    //     isCarierTnCAccepted: null,
    //     shopType: selectedSellerType
    //   }).then(() => {
    //     push(`/${query.shopSlug}/shopdetails/storetype`);
    //   });
    // }
    push(`/shopdetails/create-shop?sellerType=${selectedSellerType}`);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Seller Type
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          How would you like to sell on Jatango? Don’t worry you can always change this later.
        </Paragraph>
        {guidelines.map((item, index) => (
        <FullControlLabel
          key={index}
          value={item.value}
          control={
            <CustomRadio
              checked={selectedSellerType === item.value}
              onChange={handleRadioChange}
            />
          }
          label={
            <SellerTypeOption>
              <ContentWrapper>
                <Paragraph fontWeight={'bold'} color={colors.black} size="lg">{item.title}</Paragraph>
                <Paragraph color={colors.black} size="sm">{item.description}</Paragraph>
              </ContentWrapper>
            </SellerTypeOption>
          }
        />
      ))}
        <Box paddingTop={'24px'} paddingBottom={'24px'}>
          <ContainedButton
            fullWidth
            loading={loader}
            size="large"
            onClick={() => handleSelectSellerType()}
            disabled={!selectedSellerType}
          >
            Continue
          </ContainedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
};
export default SelectSellerType;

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

const FullControlLabel = styled(FormControlLabel) ({
  margin: 0,
  width: '100%',
  '& .MuiFormControlLabel-label': {
    width: '100%',
  },
});

const SellerTypeOption = styled(Box)({
  display: 'flex',
  paddingTop: '16px',
  cursor: 'pointer',
});
const ContentWrapper = styled(Box)({
  flex: 1,
});