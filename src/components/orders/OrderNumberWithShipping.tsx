import React, { FC } from 'react';
import { Box, styled } from '@mui/material';
import { colors } from '../../theme/colors';
import OrderNumberHeader from './OrderNumberHeader';
import { Paragraph } from '../../theme/text-variants';

interface OrderNumberWithShippingProps {
  referenceNumber?: string | number;
  shippingTotal?: number;
}

const OrderNumberWithShipping: FC<OrderNumberWithShippingProps> = ({ referenceNumber, shippingTotal }) => {
  return (
    <>
      <OrderHeader position="fixed" top="56px" left="0" width="100%" zIndex="100">
        <Box
          padding={'3px 8px 3px 8px'}
          gap={'4px'}
          bgcolor={colors.yellow400}
          borderRadius={'0px 0px 8px 8px'}
          borderLeft={`2px solid ${colors.white}`}
          borderRight={`2px solid ${colors.white}`}
          borderBottom={`2px solid ${colors.white}`}
          width={'44%'}
          position={'absolute'}
          right="0"
          marginRight={'4px'}
        >
          <Paragraph size="sm" textAlign={'center'}>
            Shipping Paid:
            <Paragraph component="span" size="sm" fontWeight={'bold'} marginLeft={'4px'}>
              ${shippingTotal ? shippingTotal?.toFixed(2) : '0.00'}
            </Paragraph>
          </Paragraph>
        </Box>
        <OrderNumberHeader shipping={true}>
          <Paragraph size="md" textAlign={'center'}>
            Order
            <Paragraph component="span" size="md" fontWeight={'bold'} marginLeft={'4px'}>
              #{referenceNumber && referenceNumber}
            </Paragraph>
          </Paragraph>
        </OrderNumberHeader>
      </OrderHeader>
    </>
  );
};

export default OrderNumberWithShipping;

const OrderHeader = styled(Box)`
  top: 56px;
  @media (min-width: 768px) { 
    top: 62px;
  }
`;
