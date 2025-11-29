import React, { FC } from 'react';
import { Flex, Wrap, FlexProps } from '@jatango/design';
import { Camera, ShoppingCart, User } from '@jatango/icons';
import ProductDetail from './ProductDetail';

export type ProductDetailsProps = FlexProps;

const ProductDetails: FC<ProductDetailsProps> = (props) => {
  return (
    <Flex alignItems="center" justifyContent="center" mx={{ base: '1rem', md: '3rem' }} {...props}>
      <Wrap alignItems="center" justifyContent="center" py="3rem">
        <ProductDetail
          icon={Camera}
          title="Go live on any platform"
          subtitle="Live links let you go live anywhere you can pin a link or even on multiple platforms at the same time."
        />
        <ProductDetail
          icon={ShoppingCart}
          title="Manage your online business"
          subtitle="Our tools allow you to easily manage your inventory, product listings, and orders."
        />
        <ProductDetail
          icon={User}
          title="Market with social media"
          subtitle="Quickly share previous shows so your followers can buy products even if they missed your stream."
        />
      </Wrap>
    </Flex>
  );
};

export default ProductDetails;
