import React, { FC } from 'react';
import { Flex, Paragraph, Body1, FlexProps, HStack, VStack, Button } from '@jatango/design';
import { ShoppingBag } from '@jatango/icons';

export type ViewOrdersCardProps = FlexProps & {
  onViewOrders?: () => void;
};

const ViewOrdersCard: FC<ViewOrdersCardProps> = ({ onViewOrders, ...props }) => {
  return (
    <Flex
      bg="white"
      maxWidth="21rem"
      flexDirection="column"
      alignItems="left"
      padding="1rem"
      border="1px"
      borderColor="gray.300"
      borderRadius="md"
      id="features"
      {...props}
    >
      <VStack>
        <HStack alignItems="center">
          <ShoppingBag color="primary.500" size="2rem" />
          <Paragraph bold>Orders</Paragraph>
        </HStack>
        <Body1 color="gray.800" mb="1rem">
          View your orders to manage customer orders, fulfill line items, or cancel incorrect or fraudulent orders.
        </Body1>
        <Button variant="solid" colorScheme="primary" onPress={onViewOrders}>
          View orders
        </Button>
      </VStack>
    </Flex>
  );
};

export default ViewOrdersCard;
