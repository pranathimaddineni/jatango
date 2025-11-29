import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ShipAddress from './Forms/ShipAddress';
import { ShopSellerType, useShopBySlug } from '../../api';
import { useRouter } from 'next/router';

interface ShipFromAddressProps {}

const ShipFromAddress: FC<ShipFromAddressProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const isAffiliate = shop?.shopType === ShopSellerType.AFFILIATE;

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          {isAffiliate ? 'Your Address' : 'Store Address'}
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          {isAffiliate
            ? 'Jatango pays sales tax for all of its sellers. This information will be used for tax purposes and will not be shared.'
            : 'Jatango needs your address for shipping, pickup, and tax purposes. This can be your home address if your store doesn’t have a physical address.'}
        </Paragraph>
        <ShipAddress isAffiliate={isAffiliate} />
      </Box>
    </ThemeProvider>
  );
};
export default ShipFromAddress;
