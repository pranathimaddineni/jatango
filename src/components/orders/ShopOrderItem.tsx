import React, { FC, useState, useEffect } from 'react';
import { Body1, Caption2, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import { ShopOrderFragment, ShopOrderStatus } from '@/api';
import { format } from 'date-fns';

export type ShopOrderItemProps = FlexProps & {
  shopOrder: ShopOrderFragment;
};

const ShopOrderItem: FC<ShopOrderItemProps> = ({ shopOrder, ...props }) => {

  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    if (shopOrder?.shopPayments?.nodes?.[0]?.status) {
      setIsPaid(shopOrder?.shopPayments?.nodes?.[0].status === 'SUCCEEDED');
    }
  }, [])


  let statusColor = 'gray.800';
  let status = 'Unknown';
  switch (shopOrder.status) {
    case ShopOrderStatus.CANCELED:
      statusColor = 'red.500';
      status = 'Canceled';
      break;
    case ShopOrderStatus.OPEN:
      statusColor = 'primary.500';
      status = 'New';
      break;
    case ShopOrderStatus.FULFILLED:
      statusColor = 'green.600';
      status = 'Fulfilled';
      break;
    case ShopOrderStatus.IN_PROGRESS:
      statusColor = 'orange.500';
      status = 'In Progress';
      break;
    case ShopOrderStatus.PICKED:
      statusColor = 'orange.500';
      status = 'Picked';
      break;
    case ShopOrderStatus.PACKED:
      statusColor = 'orange.500';
      status = 'Packed';
      break;
  }

  return (
    <HStack
      py="0.5rem"
      px="1rem"
      height="5rem"
      minWidth="20rem"
      borderRadius="md"
      bg="white"
      boxShadow="sm"
      cursor="pointer"
      {...props}
    >
      <VStack spacing="0.4rem" justifyContent="center">
        <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
          ${shopOrder.total.amount}
        </Paragraph>
        <Body1>{shopOrder.customer?.name ?? shopOrder.email}</Body1>
        <Caption2>{format(new Date(shopOrder.createdAt), 'MM/dd/yyyy h:mm a')}</Caption2>
      </VStack>
      <VStack flex="1" alignItems="flex-end" justifyContent="center" spacing="0.5rem">
        <Paragraph textAlign="right" color={shopOrder.refundedTotal?.amount !== '0.00' ? 'orange.500' : isPaid? 'green.600': 'red.600'}>
          {shopOrder.refundedTotal?.amount !== '0.00' ? 'Refunded' : isPaid? 'Paid' : 'Unpaid'}
        </Paragraph>
        <Paragraph textAlign="right" color={statusColor}>
          {status}
        </Paragraph>
      </VStack>
    </HStack>
  );
};

export default ShopOrderItem;
