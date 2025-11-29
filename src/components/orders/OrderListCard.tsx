import React, { memo } from 'react';
import { Stack, Chip, Typography, Box, styled, Divider } from '@mui/material';
import { colors } from '../../theme/colors';
import { colorTokens } from '../../theme/color-tokens';
import { Paragraph } from '../../theme/text-variants';
import RightArrow from '../../img/right-arrow.svg';
import { ShopOrderStatus } from '../../api';

interface OrderListCardProps {
  order: Order;
  onClick?: (orderId: string) => void;
}
export interface Order {
  orderNumber: any;
  orderId: any;
  name: any;
  time?: any;
  status: any;
  amount: any;
}

interface StatusColor {
  backgroundColor: string;
  textColor: string;
}

const getStatusColors = (status: ShopOrderStatus): StatusColor & { statusText: string } => {
  switch (status) {
    case ShopOrderStatus.CANCELED:
    case ShopOrderStatus.OPEN:
      return {
        backgroundColor: colors.purple100,
        textColor: colorTokens.textPrimary,
        statusText: 'New'
      };
    case ShopOrderStatus.FULFILLED:
    case ShopOrderStatus.FULFILLED_BY_SELLER:
      return {
        backgroundColor: colors.green100,
        textColor: colorTokens.textSuccess,
        statusText: 'Fulfilled'
      };
    case ShopOrderStatus.IN_PROGRESS:
    case ShopOrderStatus.PICKED:
    case ShopOrderStatus.PACKED:
    case ShopOrderStatus.PARTIALLY_SHIPPED:
    case ShopOrderStatus.PARTIALLY_PICKED:
      return {
        backgroundColor: colors.orange100,
        textColor: colorTokens.textAccent,
        statusText: 'In Progress'
      };
    default:
      return {
        backgroundColor: colors.purple100,
        textColor: colors.purple700,
        statusText: 'New'
      };
  }
};

const CardContainer = styled(Stack)({
  backgroundColor: colors.white,
  cursor: 'pointer',
  gap: '16px',
  padding:'8px 16px',
  borderBottom: '1px solid #ECEEF8',
    '&:hover': {
    backgroundColor: colors.gray50
  }
});

const StatusChip = styled(Chip)(({ status }: { status: ShopOrderStatus }) => ({
  backgroundColor: getStatusColors(status).backgroundColor,
  color: getStatusColors(status).textColor,
  borderRadius: '4px',
  height: '24px',
  fontWeight: 600,
  fontFamily: 'Inter',
  fontSize: '10px',
  lineHeight: '15px',
  textAlign: 'center',
  textUnderlinePosition: 'from-font',
  textDecorationSkipInk: 'none'
}));
const RightContent = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minWidth: '160px', 
  justifyContent: 'flex-end',
  paddingRight: '8px'
});

const AmountText = styled(Paragraph)({
  minWidth: '60px', 
  textAlign: 'right'
});

const OrderListCard = memo(({ order, onClick }: OrderListCardProps) => {
  return (
    <>
      <CardContainer
        role="button"
        direction="row"
        justifyContent="space-between"
        onClick={() => onClick?.(order.orderId)}
      >
        <Box pl={'8px'}>
          <Paragraph size="sm" color={colors.gray700}>
            #{order.orderNumber}
          </Paragraph>
          <Paragraph size="md" color={colors.black}>
            {order.name}
          </Paragraph>
          <Paragraph size="xs" color={colors.gray500}>
            {order.time}
          </Paragraph>
        </Box>
        <RightContent>
          <StatusChip label={getStatusColors(order.status).statusText} status={order.status} />
          <AmountText size="md">${order.amount.amount}</AmountText>
          <RightArrow />
        </RightContent>
        
      </CardContainer>
      
    </>
  );
});

export default OrderListCard;