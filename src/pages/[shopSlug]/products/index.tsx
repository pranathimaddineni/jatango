import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { ShopAdminLayout } from '@/layouts';
import { Page, useFilterShopProducts } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { getId, shopProductsByShopSlugQuery, useShopBySlug } from '@/api';
import ProductList from '@/components/products/ProductList';
import { AutoSizer } from 'react-virtualized';
import { Box, Center, Flex, Heading5, Paragraph, VStack, Body1, Spinner } from '@jatango/design';
import { ArrowDown } from '@jatango/icons';
import SearchBar from '@/components/products/SearchBar';
import EmptyStreet from '@/img/empty-street.svg';
import { SnackbarStatus } from '../../../components/forms/ShippingForm';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { styled } from '@mui/material';
import { Add } from '@mui/icons-material';
import Fab from '../../../componentsV2/buttons/Fab';

const AdminProductsPage: Page = () => {
  const { push, query, replace } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);

  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);

  useEffect(() => {
    if (!query.success) return;
    setOpenSnackbar({
      open: true,
      description: 'Product created!',
    });
    const timeout = setTimeout(() => {
      setOpenSnackbar(defaultSnackbarStatus);
      replace(
        { pathname: window.location.pathname, query: {} },
        undefined,
        { shallow: true }
      );
    }, 3000);
    return () => clearTimeout(timeout);
  }, [query.success, replace]);

  useEffect(() => {
    if (!query.archive) return;
    setOpenSnackbar({
      open: true,
      description: 'Product archived!',
    });
    const timeout = setTimeout(() => {
      setOpenSnackbar(defaultSnackbarStatus);
      replace(
        { pathname: window.location.pathname, query: {} },
        undefined,
        { shallow: true }
      );
    }, 3000);
    return () => clearTimeout(timeout);
  }, [query.success, replace]);
  
  const {
    loading,
    products,
    hasMoreProducts,
    fetchingMoreProducts,
    fetchMoreProducts,
    searching,
    searchQuery,
    setSearchQuery,
    search
  } = useFilterShopProducts(shop?.id!, {
    skip: !Boolean(shop?.id),
    enableScanning: true
  });

  const baseShopPath = `/${query.shopSlug}`;

  let content = (
    <AutoSizer>
      {({ height, width }) => (
        <ProductList
          height={height}
          width={width}
          loading={loading}
          products={products}
          hasMoreProducts={hasMoreProducts}
          fetchingMoreProducts={fetchingMoreProducts}
          fetchMoreProducts={fetchMoreProducts}
          onSelectProduct={(p) => {
            push(`/${shop!.slug}/products/${getId(p.id)}`);
          }}
          searching={searching}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          onSearch={search}
        />
      )}
    </AutoSizer>
  );

  if (loading || searching) {
    content = (
      <Center height="100%">
        <Spinner size="5rem" colorScheme="primary" />
      </Center>
    );
  } 
   else if (products.length === 0) {
    content = (
      <Center height="100%" position="relative">
        <VStack p="2rem" alignItems="center" spacing="2rem">
          <Box>
            <EmptyStreet />
          </Box>
          <VStack>
            <Heading5 textAlign="center" color="primary.500">
              No Products
            </Heading5>
            <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
              Add a product to your shop so you can start selling live.
            </Paragraph>
          </VStack>
          <Body1 color="gray.800" textAlign="center">
            Click on + button to add a product.
          </Body1>
        </VStack>
      </Center>
    );
  }

  return (
    <>
      {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity="success"
            onClose={() => {
              setOpenSnackbar(defaultSnackbarStatus);
            }}
            description={openSnackbar.description}
          />
        </>
      )}
      <Flex height="100%" width="100%" flexDirection="column">
        <Box p="0.5rem" bg="white" boxShadow="md">
          <SearchBar
            loading={searching}
            isDisabled={loading}
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={search}
            placeholder="Search products"
          />
        </Box>

        <Box flex="1" maxWidth={{ base: '100%', md: '430px' }} margin="0 auto" width="100%">
          {content}
        </Box>
        <ButtonBox>
          <Fab onClick={() => push(`${baseShopPath}/products/create`)}>{<Add />}</Fab>
        </ButtonBox>
      </Flex>
    </>
  );
};

AdminProductsPage.layout = (props) => (
  <ShopAdminLayout disableRoutingLoader={true} lockBodyScroll {...props} />
);
export default AdminProductsPage;

export const getServerSideProps = withShopAdminLayout({
  queries: [shopProductsByShopSlugQuery]
});

const ButtonBox = styled(Box)`
  position: fixed;
  right: 16px;
  bottom: 84px;
  z-index: 500;

  @media (min-width: 1024px) {
    position: fixed;
    right: 35%;
    bottom: 5%;
    gap: 16px;
    transform: translate(-50%, -50%);
    width: auto;
  }
`;
