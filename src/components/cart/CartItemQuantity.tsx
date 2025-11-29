import React, { forwardRef } from 'react';
import { Button, FlexProps, HStack, NativeSelect } from '@jatango/design';

export type CartItemQuantityProps = FlexProps & {
  onChangeQuantity?: (quantity: number) => void;
  available: number;
  reserved: number;
  quantity: number;
  expired?: boolean;
  maxQuantity?: number | null;
  isDisabled?: boolean;
  buttonSize?: 'sm' | 'md';
  disableRemove?: boolean;
};

const CartItemQuantity = forwardRef<HTMLSelectElement, CartItemQuantityProps>(
  (
    {
      isDisabled,
      onChangeQuantity,
      quantity,
      expired = false,
      maxQuantity,
      available,
      reserved,
      buttonSize = 'sm',
      disableRemove = false,
      ...props
    },
    ref
  ) => {
    const outOfStock = expired && available - quantity < 0;
    const max = Math.max(quantity, Math.min(available, maxQuantity ?? available));

    return (
      <HStack spacing="0.5rem" alignItems="center" {...props}>
        {!outOfStock ? (
          <NativeSelect
            ref={ref}
            colorScheme="primary"
            width="100%"
            bg="white"
            value={quantity}
            isDisabled={isDisabled}
            onChange={(e) => onChangeQuantity?.(parseInt(e.target.value))}
          >
            {!disableRemove && <option value={0}>Remove</option>}
            {[...Array(max).keys()].map((value) => (
              <option value={value + 1} key={value + 1}>
                {value + 1}
              </option>
            ))}
          </NativeSelect>
        ) : (
          <Button variant="solid" colorScheme="primary" buttonSize="md" onPress={() => onChangeQuantity?.(0)}>
            Remove
          </Button>
        )}
      </HStack>
    );
  }
);

export default CartItemQuantity;
