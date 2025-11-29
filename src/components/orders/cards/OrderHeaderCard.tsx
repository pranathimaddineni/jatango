import React, { FC } from 'react';
import { Body1, FlexProps, Paragraph, VStack, HStack } from '@jatango/design';
import { CustomerFragment, ShopOrderStatus } from '@/api';

export type OrderCustomerCardProps = FlexProps & {
  customer: CustomerFragment;
  status: ShopOrderStatus;
  refunded?: boolean;
};

const OrderHeaderCard: FC<OrderCustomerCardProps> = ({ customer, status, refunded, ...props }) => {
  let statusColor = 'gray.800';
  let statusText = 'Unknown';
  switch (status) {
    case ShopOrderStatus.CANCELED:
      statusColor = 'red.500';
      statusText = 'Canceled';
      break;
    case ShopOrderStatus.OPEN:
      statusColor = 'primary.500';
      statusText = 'New';
      break;
    case ShopOrderStatus.FULFILLED:
      statusColor = 'green.600';
      statusText = 'Fulfilled';
      break;
    case ShopOrderStatus.IN_PROGRESS:
      statusColor = 'orange.500';
      statusText = 'In Progress';
      break;
    case ShopOrderStatus.PICKED:
      statusColor = 'orange.500';
      statusText = 'Picked';
      break;
    case ShopOrderStatus.PACKED:
      statusColor = 'orange.500';
      statusText = 'Packed';
      break;
  }

  return (
    <HStack p="4" bg="white" borderRadius="md" boxShadow="md" {...props}>
      <VStack>
        <Paragraph bold>{customer.name}</Paragraph>
        <Body1>{customer.email}</Body1>
        <Body1>{customer.phone ?? 'No phone provided'}</Body1>
      </VStack>
      <VStack justifyContent="center" alignItems="flex-end" flex="1">
        <Paragraph textAlign="right" color={refunded ? 'orange.500' : 'green.600'}>
          {refunded ? 'Refunded' : 'Paid'}
        </Paragraph>
        <Paragraph textAlign="right" color={statusColor}>
          {statusText}
        </Paragraph>
      </VStack>
    </HStack>
  );
};

export default OrderHeaderCard;
