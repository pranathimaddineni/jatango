import React, { FC } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { colors } from '../../theme/colors';
import CustomCard from '../cards/Card';
import { format } from 'date-fns';
import { ShopOrderDetailsFragment, ShopOrderStatus } from '@/api/index';
import { Paragraph } from '@/theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';

interface PickupOrderDetailsProps {
  shopOrder: ShopOrderDetailsFragment;
}

const PickupOrderDetails: FC<PickupOrderDetailsProps> = ({ shopOrder }) => {
  let statusColor = colors.gray800;
  let statusText = 'Unknown';
  let subStatusText = '';
  let subStatusColor = colors.gray800;

  switch (shopOrder.status) {
    case ShopOrderStatus.CANCELED:
      statusColor = colors.red500;
      statusText = 'Canceled';
      break;
    case ShopOrderStatus.OPEN:
      statusColor = colors.purple500;
      statusText = 'New';
      break;
    case ShopOrderStatus.FULFILLED:
    case ShopOrderStatus.FULFILLED_BY_SELLER:
      statusColor = colors.green600;
      statusText = 'Fulfilled';
      break;
    case ShopOrderStatus.IN_PROGRESS:
      statusColor = colors.orange500;
      statusText = 'In Progress';
      break;
    case ShopOrderStatus.PICKED:
      statusColor = colors.orange500;
      statusText = 'In Progress';
      subStatusText = 'Ready for Packing';
      subStatusColor = colorTokens.textSuccess;
      break;
    case ShopOrderStatus.PACKED:
      statusColor = colors.orange500;
      statusText = 'Packed';
      break;
    case ShopOrderStatus.PARTIALLY_SHIPPED:
      statusColor = colors.orange500;
      statusText = 'In Progress';
      subStatusText = 'Partially Shipped';
      subStatusColor = colorTokens.textAccent;
      break;
    case ShopOrderStatus.PARTIALLY_PICKED:
      statusColor = colors.orange500;
      statusText = 'In Progress';
      subStatusText = 'Partially Picked';
      subStatusColor = colorTokens.textAccent;
      break;
  }

  return (
    <Stack direction={'column'} spacing={'20px'}>
      <CustomCard>
        <Box display="flex" justifyContent={'space-between'}>
          <Stack direction={'column'} spacing={'4px'}>
            <Paragraph size="lg" fontWeight={'bold'}>
              Order Date
            </Paragraph>
            <Paragraph size="md">{format(new Date(shopOrder.createdAt), 'MMMM dd, h:mma')}</Paragraph>
            {!shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress && (
              <Paragraph size="md" color={colors.gray500}>
                In-Store Order
              </Paragraph>
            )}
          </Stack>
          <Box
            borderRadius={'16px'}
            height={'22px'}
            bgcolor={colors.gray50}
            padding={'8px'}
            display={'flex'}
            justifyContent={'space-between'}
            marginTop={'8px'}
            marginRight={'8px'}
          >
            <Box height={'20px'} width={'20px'} bgcolor={statusColor} borderRadius={'50%'} marginRight={'10px'}></Box>
            <Typography textAlign={'right'} alignItems={'center'} fontSize={'16px'}>
              {statusText}
            </Typography>
          </Box>
        </Box>
        <Paragraph size="xs" color={subStatusColor} textAlign={'right'} fontWeight={'bold'} marginRight={'16px'}>
          {subStatusText}
        </Paragraph>
      </CustomCard>
      <CustomCard>
        <Stack direction={'column'} spacing={'4px'}>
          <Paragraph size="md" fontWeight={'semibold'} color={colors.black}>
            CUSTOMER
          </Paragraph>
          <Stack paddingTop={'10px'} paddingBottom={'10px'} direction={'row'} spacing={'1rem'} alignItems={'center'}>
            <Box height={'48px'} width={'48px'} borderRadius={'50%'} bgcolor={colors.purple100} marginTop={'10px'}>
              <Typography
                textAlign={'center'}
                marginTop={'10px'}
                fontSize={'20px'}
                fontWeight={800}
                color={colors.purple500}
              >
                {shopOrder?.customer?.name?.slice(0, 1)}
              </Typography>
            </Box>
            <Box>
              <Paragraph size={'md'}>{shopOrder?.customer?.name}</Paragraph>
              <Paragraph size={'md'}>{shopOrder?.customer?.email}</Paragraph>
              <Paragraph size={'md'}>{shopOrder?.customer?.phone}</Paragraph>
            </Box>
          </Stack>
          {shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress && (
            <>
              <Paragraph size="md" fontWeight={'semibold'} color={colors.black}>
                SHIPPING ADDRESS{' '}
              </Paragraph>
              <Box>
                <Paragraph size={'md'}>{shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress?.name}</Paragraph>
                <Paragraph size={'md'}>{shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress?.line1}</Paragraph>
                <Paragraph size={'md'}>
                  {shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress?.cityLocality},{' '}
                  {shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress?.stateProvince}{' '}
                  {shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress?.postalCode}{' '}
                </Paragraph>
              </Box>
            </>
          )}
        </Stack>
      </CustomCard>
      <CustomCard>
        <Paragraph size="md" fontWeight={'semibold'} color={colors.black}>
          ORDER SUMMARY
        </Paragraph>
        <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'}>
          <Box>
            <Paragraph size={'lg'}>Subtotal</Paragraph>
            <Paragraph size={'md'} color={colors.gray500}>
              {shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) || '0'}{' '}
              items
            </Paragraph>
          </Box>
          <Paragraph size={'lg'} fontWeight={'semibold'}>
            ${shopOrder?.subtotal?.amount || '0'}
          </Paragraph>
        </Box>
        <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'}>
          <Paragraph size={'lg'}>Shipping</Paragraph>
          <Paragraph size={'lg'} fontWeight={'semibold'}>
            ${shopOrder?.shippingTotal?.amount || '0'}
          </Paragraph>
        </Box>
        <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'} paddingBottom={'16px'}>
          <Paragraph size={'lg'}>Tax</Paragraph>
          <Paragraph size={'lg'} fontWeight={'semibold'}>
            ${shopOrder?.salesTaxTotal?.amount || '0'}
          </Paragraph>
        </Box>
        <Divider />
        {shopOrder.status === ShopOrderStatus.CANCELED && (
          <>
            <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'}>
              <Paragraph size="xl">Original Total</Paragraph>
              <Paragraph size="xl">${shopOrder?.total?.amount || '0'}</Paragraph>
            </Box>
            <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'}>
              <Box>
                <Paragraph size="lg" color={colors.red500}>
                  Refunded
                </Paragraph>
                <Typography color={colors.gray500}>
                  {shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) ||
                    '0'}{' '}
                  items
                </Typography>
              </Box>
              <Paragraph fontWeight={'semibold'} size="lg" color={colors.red500}>
                - ${shopOrder?.refundedTotal?.amount || '0'}
              </Paragraph>
            </Box>
          </>
        )}
        <Box display={'flex'} justifyContent={'space-between'} paddingTop={'16px'}>
          <Paragraph size="xl" fontWeight={'semibold'}>
            {shopOrder.status === ShopOrderStatus.CANCELED ? 'Updated Total' : 'Total'}
          </Paragraph>
          <Paragraph size="xl" fontWeight={'semibold'}>
            {shopOrder.status === ShopOrderStatus.CANCELED
              ? `$${parseFloat(shopOrder?.total?.amount) - parseFloat(shopOrder?.refundedTotal?.amount)}`
              : ` $${shopOrder?.total?.amount}` || '0'}
          </Paragraph>
        </Box>
      </CustomCard>
    </Stack>
  );
};

export default PickupOrderDetails;
