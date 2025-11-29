import React, { FC, useState } from 'react';
import { Body, Box, Caption2, BoxProps, Heading6, HStack, VStack, Flex, IconButton } from '@jatango/design';
import { VariantDetailsFragment } from '@/api';
import { AddToCart } from '@jatango/icons';
import AddToCartSheet from '@/components/cart/AddToCartSheet';
import { useAuth } from '@/lib';

type PreviousProductCardType = 'seller' | 'customer';

export type PreviousProductCardProps = BoxProps & {
  variant: VariantDetailsFragment;
  type?: PreviousProductCardType;
  onOpen?: () => void;
  isGuest?: boolean;
  shopSlug?: string;
  showId?: string;
  number?: number;
};

const PreviousProductCard: FC<PreviousProductCardProps> = ({
  variant,
  type = 'customer',
  isGuest,
  shopSlug,
  showId,
  onOpen,
  number,
  ...props
}) => {
  const { login } = useAuth();
  const prices = variant.prices;
  const reserved = variant.inventoryItem!.quantity.reserved;
  const available = variant.inventoryItem!.quantity.available;
  const [addToCart, setAddToCart] = useState<boolean>(false);

  let availableColor = 'green.500';

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  let image = variant.product.defaultImage?.thumbnailSrc;

  if (variant.defaultImage) {
    image = variant.defaultImage.thumbnailSrc;
  }

  return (
    <Box height="8rem" {...props}>
      <HStack alignItems="center" spacing="0.75rem" py="1rem" px="0.5rem">
        <Flex
          onClick={onOpen}
          cursor="pointer"
          size="6rem"
          borderRadius="md"
          bg="gray.500"
          backgroundImage={image && `url(${image})`}
          backgroundSize="cover"
          flexShrink={0}
        />
        <VStack flex="1" spacing="0.25rem" minWidth="0" mr="auto">
          <VStack spacing="0.1rem" cursor="pointer" onClick={onOpen}>
            <Body bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
              {variant.product.name}
            </Body>
            <Caption2 color="gray.700" overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
              {variant?.optionValues?.nodes?.map((v) => v!.label)?.join(', ') ?? variant?.product?.category?.name}
            </Caption2>
          </VStack>
          <HStack alignItems="center">
            <VStack spacing="0.125rem" flex="1" cursor="pointer" onClick={onOpen}>
              <HStack alignItems="center" spacing="0.25rem">
                <Heading6>${prices.price}</Heading6>
                {prices.retailPrice && (
                  <Heading6 fontSize="1rem" color="gray.600" textDecoration="line-through">
                    ${prices.retailPrice}
                  </Heading6>
                )}
              </HStack>
              <HStack spacing="0.5rem">
                <Caption2 bold color={availableColor}>
                  {available !== 0 ? `${available} Left` : 'Out of stock'}
                </Caption2>
                {Boolean(reserved) && <Caption2 bold>{reserved} Sold</Caption2>}
              </HStack>
            </VStack>
          </HStack>
        </VStack>
        <VStack alignItems="center" spacing="0.5rem" mr="0.25rem">
          {number && <Heading6 color="primary.500">J{number}</Heading6>}
          {type === 'customer' && (
            <IconButton
              variant="solid"
              colorScheme="primary"
              borderRadius="full"
              onPress={() => {
                if (isGuest) login();
                else setAddToCart(true);
              }}
              isDisabled={available === 0}
            >
              <AddToCart color="white" />
            </IconButton>
          )}
        </VStack>
      </HStack>
      <Box height="0" borderBottom="1px" borderColor="gray.100" width="100%" />
      <AddToCartSheet
        variant={variant}
        isGuest={isGuest}
        showId={showId}
        shopSlug={shopSlug}
        isOpen={addToCart}
        onClose={() => setAddToCart(false)}
      />
    </Box>
  );
};

export default PreviousProductCard;
