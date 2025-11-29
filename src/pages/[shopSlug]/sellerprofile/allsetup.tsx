import React, { useEffect, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Heading } from '../../../theme/text-variants';
import AllSetUpDetails from '../../../components/shops/AllSetUpDetails';
import { useRouter } from 'next/router';
import { ShopSellerType, useShopBySlug } from '../../../api';

const AllSetUp = () => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  useEffect(() => {
    setTimeout(() => {
      if (shop?.shopType !== ShopSellerType.AFFILIATE) {
        push(`/${query.shopSlug}`);
      }
    }, 3000);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <AllSetUpDetails sellerType={shop?.shopType} />
      <Heading size="sm"></Heading>
    </ThemeProvider>
  );
};

export default AllSetUp;
