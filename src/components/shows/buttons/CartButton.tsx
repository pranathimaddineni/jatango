import React, { FC } from 'react';
import { Box, IconButton, BoxProps, Body2, Flex } from '@jatango/design';
import { ShoppingCart } from '@jatango/icons';
import { PressEvent } from '@react-types/shared';

export type CartButtonProps = BoxProps & {
  count?: number;
  isLoading?: boolean;
  onPress?: (e: PressEvent) => void;
};

const CartButton: FC<CartButtonProps> = ({ count, onPress, isLoading, ...props }) => {
  return (
    <Box filter="drop-shadow(0px 0px 24px rgba(17, 17, 17, 0.2))" {...props}>
      <Box position="relative">
        {Boolean(count) && (
          <Flex
            position="absolute"
            top="0"
            right="0"
            borderRadius="0.75rem"
            bg="secondary.500"
            minHeight="1.25rem"
            minWidth="0.75rem"
            px="0.25rem"
            alignItems="center"
            justifyContent="center"
            pointerEvents="none"
            zIndex={11}
          >
            <Body2 bold color="white">
              {count}
            </Body2>
          </Flex>
        )}
        <IconButton
          size="4rem"
          borderRadius="full"
          colorScheme="primary"
          aria-label="My Cart"
          isLoading={isLoading}
          onPress={onPress}
        >
          <ShoppingCart color="white" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default CartButton;
