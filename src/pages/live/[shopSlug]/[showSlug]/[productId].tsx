import React, { useEffect, useState } from 'react';
import { Page, useAuth } from '@/lib';
import { withQueries, withSession } from '@/ssr';
import {
  getId,
  ProductImageFragment,
  showBySlugQuery,
  toGidString,
  useCartItemsSubscriptions,
  useProduct,
  useShopBySlug,
  useShowBySlug,
  useViewer,
  useViewerCartItemsByShopSlug,
  VariantImageFragment,
  viewerCartItemsByShopSlugQuery
} from '@/api';
import { useRouter } from 'next/router';
import DialogLayout from '@/layouts/DialogLayout';
import { Body1, Center, Heading4, Heading5, HStack, Overline, Paragraph, Spinner, styled, VStack } from '@jatango/design';
import ProductImages from '@/components/products/ProductImages';
import ProductAddToCart from '@/components/products/ProductAddToCart';
import { useUser } from '@auth0/nextjs-auth0';
import CartButton from '@/components/shows/buttons/CartButton';
import { datadogRum } from '@datadog/browser-rum';

const ProductDetailsPage: Page = () => {
  const { query, push } = useRouter();
  const { user } = useUser();
  const { login } = useAuth();
  const { product, loading } = useProduct(toGidString('Product', query.productId as string));
  const { cartItems } = useViewerCartItemsByShopSlug(query.shopSlug as string, !Boolean(user));
  const { show } = useShowBySlug(query.shopSlug as string, query.showSlug as string, {
    skip: !Boolean(query.shopSlug && query.showSlug)
  });
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    query.variantId ? toGidString('Variant', query.variantId as string) : null
  );
  const { viewer } = useViewer();
  const { shop } = useShopBySlug(query.shopSlug as string);
  // Subscribe to updated cart items
  useCartItemsSubscriptions(
    query.shopSlug as string,
    shop?.id!,
    viewer?.id!,
    cartItems[0]?.cartId,
    !Boolean(shop) || !Boolean(viewer)
  );

  const cartItemsCount = cartItems.reduce((prev, cartItem) => prev + cartItem.quantity, 0);
  const selectedVariant = product?.variants?.nodes?.find((v) => v!.id === selectedVariantId) ?? product?.defaultVariant;
  const prices = selectedVariant?.prices;

  let images: (ProductImageFragment | VariantImageFragment)[] =
    (product?.productImages!.nodes as ProductImageFragment[]) ?? [];

  if (selectedVariant?.variantImages?.nodes?.length) {
    images = selectedVariant!.variantImages!.nodes as VariantImageFragment[];
  }

  // Select the default variant if there is only one variant
  useEffect(() => {
    if (product?.variants?.nodes?.length === 1) {
      setSelectedVariantId(product!.defaultVariantId!);
    }
  }, [product]);

  const reserved = product?.quantity.reserved ?? 0;
  const available = product?.quantity.available ?? 0;

  let availableColor = 'green.700';

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  if (loading || !product) {
    return (
      <Center height="10rem" width="100%">
        <Spinner size="5rem" colorScheme="primary" />
      </Center>
    );
  }

  return (
    <VStack alignItems="center" pt="1rem" pb="6rem">
      <VStack alignItems="center" spacing="2rem" width="100%">
        <ProductImages productImages={images} />
        <VStack spacing="0.5rem" px="1rem" width="calc(100% - 2rem)">
          <VStack spacing="0">
            <Heading5>{product.name}</Heading5>
            <Paragraph color="gray.800">
              {product.category?.path.map((category) => category.name).join(' / ')}
            </Paragraph>
          </VStack>
          <HStack alignItems="center" spacing="1rem">
            <Heading4 color="primary.500">${prices?.price}</Heading4>
            {prices?.retailPrice && (
              <Heading5 color="gray.500" textDecoration="line-through">
                ${prices?.retailPrice}
              </Heading5>
            )}
          </HStack>
          {product?.variants?.nodes?.length !== 1 && (
            <HStack>
              <Body1 bold color={availableColor}>
                {available !== 0 ? `${available} Left` : 'Out of stock'}
              </Body1>
              {Boolean(reserved) && (
                <Body1 bold color="primary.500">
                  {reserved} Sold
                </Body1>
              )}
            </HStack>
          )}
        </VStack>
      </VStack>
      <ProductAddToCart
        width="100%"
        product={product}
        login={login}
        shopSlug={query.shopSlug as string}
        showId={show?.id}
        isGuest={!Boolean(user)}
        selectedVariantId={selectedVariantId}
        onSelectVariant={setSelectedVariantId}
      />
      <VStack px="1rem" width="calc(100% - 2rem)">
        <Overline color="gray.700" width="100%" fontSize="sm" lineHeight="2.5rem">
          Description
        </Overline>
        <Body1>{product.description}</Body1>
      </VStack>
      {cartItemsCount > 0 && (
        <CartButton
          position="fixed"
          bottom="4rem"
          left="1rem"
          count={cartItemsCount}
          zIndex={10000}
          onPress={() => {
            datadogRum.addAction('view_cart', { showId: show?.id, shopSlug: query.shopSlug });
            const showId = getId(show!.id);
            push(
              {
                pathname: '/[shopSlug]/cart',
                query: {
                  showId
                }
              },
              `/${query.shopSlug}/cart?showId=${showId}`,
              {
                shallow: true
              }
            );
          }}
        />
      )}
    </VStack>
  );
};

ProductDetailsPage.layout = (props) => <DialogLayout title="Product details" {...props} />;

export default ProductDetailsPage;

export const getServerSideProps = withSession(withQueries(viewerCartItemsByShopSlugQuery, showBySlugQuery));
