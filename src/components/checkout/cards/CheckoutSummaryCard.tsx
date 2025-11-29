import React, { FC } from 'react';
import { Flex, Heading5, Paragraph, VStack } from '@jatango/design';
import { MoneyFragment } from '@/api';

export type CheckoutSummaryCard = {
  itemCount: number;
  subtotal?: MoneyFragment | null;
  shippingTotal?: MoneyFragment | null;
  salesTaxTotal?: MoneyFragment | null;
  total?: MoneyFragment | null;
};

const CheckoutSummaryCard: FC<CheckoutSummaryCard> = ({
  itemCount,
  total,
  subtotal,
  shippingTotal,
  salesTaxTotal,
  ...props
}) => {
  return (
    <VStack bg="white" py="1rem" px="1.5rem" spacing="1.5rem" borderRadius="md" boxShadow="md" {...props}>
      <Flex alignItems="center">
        <Paragraph>Items ({itemCount})</Paragraph>
        <Paragraph bold ml="auto" textAlign="right">
          {subtotal ? `$${subtotal.amount}` : '--'}
        </Paragraph>
      </Flex>
      <Flex alignItems="center">
        <Paragraph>Shipping & Handling</Paragraph>
        <Paragraph bold ml="auto" textAlign="right">
          {shippingTotal ? `$${shippingTotal.amount}` : '--'}
        </Paragraph>
      </Flex>
      <Flex alignItems="center">
        <Paragraph>Estimated sales tax</Paragraph>
        <Paragraph bold ml="auto" textAlign="right">
          {salesTaxTotal ? `$${salesTaxTotal.amount}` : '--'}
        </Paragraph>
      </Flex>
      <Flex alignItems="center">
        <Paragraph bold>Order total</Paragraph>
        <Heading5 color="primary.500" ml="auto" textAlign="right">
          {total ? `$${total.amount}` : '--'}
        </Heading5>
      </Flex>
    </VStack>
  );
};

export default CheckoutSummaryCard;
