import React, { FC } from 'react';
import { Body1, Box, HStack, VStack, Flex, Caption1, Heading5, FlexProps, Button } from '@jatango/design';
import CartItemQuantity from '@/components/cart/CartItemQuantity';
import { CartItemFragment, ColorOptionValue } from '@/api';
import { Clock, Pencil } from '@jatango/icons';
import { formatDistanceToNowStrict, isFuture } from 'date-fns';

export type CartItemProps = FlexProps & {
  cartItem: CartItemFragment;
  onPress?: () => void;
  onCustomize?: () => void;
  onChangeQuantity?: (quantity: number) => void;
  loading?: boolean;
  changeQuantityDisabled?: boolean;
};

const CartItem: FC<CartItemProps> = ({
  cartItem,
  onPress,
  onChangeQuantity,
  loading,
  onCustomize,
  changeQuantityDisabled = false,
  ...props
}) => {
  const product = cartItem.variant?.product;
  const variant = cartItem.variant;

  const available = variant?.inventoryItem?.quantity?.available ?? 0;
  const reserved = variant?.inventoryItem?.quantity?.reserved ?? 0;

  let availableColor = 'green.700';

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  const expired = !Boolean(cartItem.expiresAt && isFuture(new Date(cartItem.expiresAt)));
  const image = variant?.defaultImage?.thumbnailSrc ?? product?.defaultImage?.thumbnailSrc;

  return (
    <HStack bg="white" borderRadius="md" boxShadow="md" p="0.75rem" alignItems="center" spacing="1.5rem" {...props}>
      <Box
        size="6rem"
        borderRadius="md"
        bg="gray.500"
        backgroundImage={image && `url(${image})`}
        backgroundSize="cover"
        cursor="pointer"
        onClick={onPress}
      />
      <VStack spacing="0.5rem" flex="1" minWidth="0">
        <VStack spacing="0.5rem" minWidth="0">
          <Body1 bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis" cursor="pointer" onClick={onPress}>
            {product?.name}
          </Body1>
          <HStack spacing="0.1rem">
            {variant?.optionValues?.nodes
              ?.filter((v) => v!.__typename !== 'CustomizationOptionValue')
              .map((v) => (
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
                  <Body1>{v!.label}</Body1>
                </HStack>
              ))}
          </HStack>
          {Boolean(cartItem?.customizations?.nodes?.length) &&
            cartItem.customizations?.nodes?.map((c) => (
              <Body1 key={`${cartItem.id}-${c.customizationOptionId}-${c.index}`}>
                {c.customizationOption.name}: {c.value}
              </Body1>
            ))}
          {Boolean(
            cartItem?.variant?.optionValues?.nodes?.find((ov) => ov!.__typename === 'CustomizationOptionValue')
          ) && (
            <Button
              iconLeft={<Pencil colorScheme="primary" />}
              buttonSize="sm"
              variant="outline"
              colorScheme="primary"
              onPress={onCustomize}
            >
              Customize
            </Button>
          )}
          <Flex alignItems="center">
            <Body1 bold color="gray.800">
              ${variant?.prices?.price}
            </Body1>
            <HStack ml="auto" alignItems="center" spacing="0.5rem">
              <Caption1 bold color={availableColor}>
                {available !== 0 ? `${available} Left` : 'Out of stock'}
              </Caption1>
              {!expired && (
                <HStack alignItems="center" spacing="0.25rem">
                  <Clock size="1.125rem" color="red.500" />
                  <Caption1 bold color="red.500">
                    {formatDistanceToNowStrict(new Date(cartItem.expiresAt!))}
                  </Caption1>
                </HStack>
              )}
            </HStack>
          </Flex>
        </VStack>
        {!changeQuantityDisabled && (
          <Flex alignItems="center">
            <CartItemQuantity
              isDisabled={loading}
              available={available}
              reserved={reserved}
              onChangeQuantity={onChangeQuantity}
              quantity={cartItem.quantity}
              expired={expired}
              maxQuantity={variant.inventoryItem!.maxReservable}
            />
            <Heading5 ml="auto" color="primary.500">
              ${(parseFloat(variant?.prices.price ?? '0') * cartItem.quantity).toFixed(2)}
            </Heading5>
          </Flex>
        )}
      </VStack>
    </HStack>
  );
};

export default CartItem;
