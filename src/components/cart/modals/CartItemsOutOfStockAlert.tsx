import React, { FC, useRef, useState } from 'react';
import {
  Alert,
  AlertBody,
  AlertContent,
  AlertFooter,
  AlertHeader,
  AlertOverlay,
  AlertProps,
  AlertTitle,
  Body1,
  Button,
  VStack
} from '@jatango/design';
import { CartItemFragment } from '@/api';
import CartItem from '@/components/cart/CartItem';

export type CartItemsOutOfStockAlertProps = AlertProps & {
  onRemove?: (cartItems: CartItemFragment[]) => void | Promise<void>;
  cartItems: CartItemFragment[];
};

export const CartItemsOutOfStockAlert: FC<CartItemsOutOfStockAlertProps> = ({
  onClose,
  onRemove,
  cartItems,
  ...props
}) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<boolean>(false);

  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>Items out of stock</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Body1>
            Some items in your cart are out of stock or not enough are available for the number in your cart. Would you
            like us to remove them?
          </Body1>
          <VStack my="1rem" spacing="0.5rem">
            {cartItems.map((cartItem) => (
              <CartItem key={cartItem.id} cartItem={cartItem} changeQuantityDisabled />
            ))}
          </VStack>
        </AlertBody>
        <AlertFooter>
          <Button isDisabled={loading} onPress={onClose} ref={leastDestructiveRef} variant="text" flex="1">
            Cancel
          </Button>
          <Button
            colorScheme="primary"
            variant="solid"
            isLoading={loading}
            flex="1"
            onPress={async () => {
              try {
                setLoading(true);
                await onRemove?.(cartItems);
              } finally {
                setLoading(false);
              }
            }}
          >
            Remove
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default CartItemsOutOfStockAlert;
