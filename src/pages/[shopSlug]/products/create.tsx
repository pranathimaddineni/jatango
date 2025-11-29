import React, { useMemo } from 'react';
import { Page } from '@/lib';
import { withCreateProduct } from '@/ssr';
import { useRouter } from 'next/router';
import { useShopBySlug } from '@/api';
import _ from 'lodash';
import { Box, createTheme, ThemeProvider } from '@mui/material';
import AddProductForm from '../../../components/products/forms/AddProductForm';
import ProgressSpinner from '../../../components/ProgressSpinner';
import { getAccessToken } from '@auth0/nextjs-auth0';

const AdminCreateProductPage: Page = (props) => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const theme = useMemo(() => createTheme(), []);

  return (
    <ThemeProvider theme={theme}>
      {shop ? (
        <Box padding={'16px'} marginTop={'56px'}>
          <AddProductForm />
        </Box>
      ) : (
        <ProgressSpinner size="3rem" />
      )}
    </ThemeProvider>
  );
};

export default AdminCreateProductPage;

export const getServerSideProps = withCreateProduct({
  getServerSideProps: async (context) => {
    const { accessToken } = await getAccessToken(context.req, context.res);
    return {
      props: { accessToken }
    };
  }
});
