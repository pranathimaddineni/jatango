import React, { FC, useEffect, useState } from 'react';
import { Body1, Flex, Heading5, HStack, Paragraph, VStack, FlexProps, Caption1, Heading6, Box } from '@jatango/design';
import { CartItemFragment, ColorOptionValue, FeaturedShowCardFragment } from '@/api';
import ProductAddToCart from '@/components/products/ProductAddToCart';
import { useAuth } from '@/lib';

export type FeaturedProductCardType = 'seller' | 'customer';

export type FeaturedProductCardProps = FlexProps & {
  card: FeaturedShowCardFragment;
  cartItem?: CartItemFragment;
  type?: FeaturedProductCardType;
  isGuest?: boolean;
  shopSlug?: string;
  showId?: string;
  onAddToCart?: () => void;
  addingToCart?: boolean;
  disableAddToCart?: boolean;
  onChangeQuantity?: (quantity: number) => void;
  number?: number;
};

const FeaturedProductCard: FC<FeaturedProductCardProps> = ({
  card,
  isGuest = false,
  type = 'customer',
  onAddToCart,
  addingToCart,
  cartItem,
  onChangeQuantity,
  disableAddToCart,
  shopSlug,
  showId,
  onClick,
  number,
  ...props
}) => {
  const { login, isLoggedIn } = useAuth();
  const variant = card.variant;
  const product = card.variant.product;
  const reserved = variant.product.quantity.reserved;
  const available = variant.product.quantity.available;
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(card.variantId);
  const selectedVariant = variant.product.variants?.nodes?.find((v) => v!.id === selectedVariantId) ?? null;

  let availableColor = 'green.700';

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  const image = selectedVariant?.defaultImage?.thumbnailSrc ?? variant.product.defaultImage?.thumbnailSrc;
  const prices = selectedVariant?.prices ?? variant.prices;

  useEffect(() => {
    if (!selectedVariantId || product.variants?.nodes?.length === 1) setSelectedVariantId(variant.id);
  }, [product, variant]);


  return (
    <VStack borderRadius="md" bg="white" p="0.75rem" boxShadow="sm" {...props}>
      <HStack alignItems="center" cursor="pointer" width="100%" onClick={onClick}>
        <Flex
          size="7rem"
          borderRadius="md"
          bg="gray.500"
          backgroundImage={image && `url(${image})`}
          backgroundSize="cover"
          flexShrink={0}
        />
        <VStack spacing="0.125rem" minWidth="0" mr="auto">
          <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
            {variant.product.name}
          </Paragraph>
          <Caption1 color="gray.700" overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
            {variant.product.category?.name}
          </Caption1>
          <HStack alignItems="center" spacing="0.25rem">
            <Heading5>${prices.price}</Heading5>
            {prices.retailPrice && (
              <Heading6 color="gray.500" textDecoration="line-through">
                ${prices.retailPrice}
              </Heading6>
            )}
          </HStack>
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
        </VStack>
        {number && (
          <Heading5 mr="1rem" color="primary.500">
            J{number}
          </Heading5>
        )}
      </HStack>
      {Boolean(type === 'customer') ? (
        <ProductAddToCart
          width="100%"
          product={product!}
          login={login}
          shopSlug={shopSlug}
          showId={showId}
          isGuest={isGuest}
          defaultVariantId={card.variantId}
          selectedVariantId={selectedVariantId}
          onSelectVariant={setSelectedVariantId}
        />
      ) : (
        product?.variants?.nodes?.length !== 1 && (
          <VStack>
            {product.variants?.nodes?.map((variant) => {
              const reserved = variant!.inventoryItem?.quantity?.reserved ?? 0;
              const available = variant!.inventoryItem?.quantity?.available ?? 0;

              let availableColor = 'green.700';

              if (available <= 2) {
                availableColor = 'red.500';
              } else if (available <= 5) {
                availableColor = 'orange.500';
              }

              return (
                <Flex key={variant!.id} width="calc(100% - 3rem)" px="1.5rem">
                  <HStack spacing="0rem">
                    {variant?.optionValues?.nodes?.map((v, i) => (
                      <HStack key={`${variant.id}-${v!.id}`} alignItems="center" spacing="0.5rem">
                        {v!.__typename === 'ColorOptionValue' ? (
                          <Box
                            size="1rem"
                            borderRadius="full"
                            bg={(v as ColorOptionValue).color}
                            borderWidth="1px"
                            borderColor="gray.300"
                            borderStyle="solid"
                          />
                        ) : null}
                        {number && i == 0 && <Body1>J{number}</Body1>}
                        <Body1>{v!.label}</Body1>
                      </HStack>
                    ))}
                  </HStack>
                  <HStack flex="1" justifyContent="flex-end">
                    <Body1 bold color={availableColor}>
                      {available !== 0 ? `${available} Left` : 'Out of stock'}
                    </Body1>
                    {Boolean(reserved) && (
                      <Body1 bold color="primary.500">
                        {reserved} Sold
                      </Body1>
                    )}
                  </HStack>
                </Flex>
              );
            })}
          </VStack>
        )
      )}
    </VStack>
  );
};

export default FeaturedProductCard;
