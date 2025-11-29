import React, { FC } from 'react';
import { Button, Flex, Heading5, HStack, Overline, VStack } from '@jatango/design';

export type CartCheckoutButton = {
  total: number;
  isLoading?: boolean;
  customize?: boolean;
  onCheckout?: () => any;
};

const CartCheckoutButton: FC<CartCheckoutButton> = ({ total, isLoading, customize, onCheckout }) => {
  return (
    <Flex position="fixed" bottom="3.5rem" left="0" right="0" p="0.5rem" pr="7rem">
      <HStack flex="1" bg="white" height="3rem" borderRadius="2rem" boxShadow="xl" p="0.5rem">
        <VStack spacing="0" alignItems="flex-end" ml="0.5rem">
          <Overline variant="sm">Total</Overline>
          <Heading5>${total.toFixed(2)}</Heading5>
        </VStack>
        <Button
          flex="1"
          buttonSize="md"
          colorScheme="primary"
          borderRadius="1.5rem"
          onPress={onCheckout}
          isLoading={isLoading}
          isDisabled={total === 0}
        >
          {customize ? 'Customize' : 'Checkout'}
        </Button>
      </HStack>
    </Flex>
  );
};

export default CartCheckoutButton;
