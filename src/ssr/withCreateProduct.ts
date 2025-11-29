import { GetServerSideProps } from 'next';
import { withShopAdminLayout } from './withShopAdminLayout';
import { productQuery, shopProductsByShopSlugQuery } from '@/api';

interface WithCreateProductProps {
  getServerSideProps?: GetServerSideProps;
}

export function withCreateProduct({ getServerSideProps }: WithCreateProductProps = {}) {
  return withShopAdminLayout({
    queries: [shopProductsByShopSlugQuery, productQuery],
    translations: ['categories', 'products'],
    getServerSideProps
  });
}
