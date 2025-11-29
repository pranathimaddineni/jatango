import React, {useMemo } from 'react';
import { Page } from '@/lib';
import { withCreateProduct } from '@/ssr';
import { useRouter } from 'next/router';
import { toGidString, useProduct, useShopBySlug } from '@/api';
import _ from 'lodash';
import { Box, createTheme, ThemeProvider } from '@mui/material';
import AddProductForm from '../../../components/products/forms/AddProductForm';
import ProgressSpinner from '../../../components/ProgressSpinner';

const AdminEditProductPage: Page = (props) => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const theme = useMemo(() => createTheme(), []);
  const { product, refetch } = useProduct(toGidString('Product', query.productId as string));

  return (
      <ThemeProvider theme={theme}>
        {shop ? (
          <Box padding={'16px'} marginTop={'56px'}>
            <AddProductForm editMode={query?.productId ? true : false} product={product} />
          </Box>
        ) : (
          <ProgressSpinner size="3rem" />
        )}
      </ThemeProvider>
  );
};

export default AdminEditProductPage;

export const getServerSideProps = withCreateProduct();
