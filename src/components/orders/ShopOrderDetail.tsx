import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CustomCard from '../cards/Card';
import { FC } from 'react';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import { format } from 'date-fns';
import { useRouter } from 'next/router';
import { getId } from '@/api/types';

interface ShopOrderDetailProps {
  order?: any;
}

const ShopOrderDetail: FC<ShopOrderDetailProps> = ({ order }) => {
  const theme = createTheme({});
  const { push, query } = useRouter();

  const mapSubStatus = (SubStatus: string): string => {
    switch (SubStatus) {
      case 'ReadyForPacking':
        return 'Ready for packing';
      case 'PartiallyPicked':
        return 'Partially picked';
      case 'InTransit':
        return 'In transit';
      default:
        return SubStatus;
    }
  };

  const handlesubStatus = (status: string, ispos: boolean, SubStatus: string): string => {
    if (status === 'New' && ispos) {
      return 'POS Order';
    } else if (status === 'New') {
      return 'Online Order';
    } else if (status === 'InProgress' || (status === 'Completed' && SubStatus)) {
      return mapSubStatus(SubStatus);
    } else {
      return '';
    }
  };

  const getSubStatusColor = (SubStatus: string) => {
    switch (SubStatus) {
      case 'Delivered':
        return colorTokens.textSuccess;
      case 'Canceled':
        return colorTokens.textAlert;
      case 'InTransit':
        return colorTokens.textLink;
      case 'Fulfilled':
        return colorTokens.textAccent;
      case 'ReadyForPacking':
        return colorTokens.textSuccess;
      case 'PartiallyPicked':
        return colorTokens.textAccent;
      default:
        return colorTokens.textSubtle;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      {/* {shopOrders.map((item, index) => {
        return ( */}
      <CustomCard
        borderRadius="12px"
        margin="8px 16px 8px 16px"
        contentPadding="16px 16px 0px 16px"
        onClick={() => {
          push(`/${query.shopSlug}/sales/details/${getId(order?.ShopOrderId)}`);
        }}
      >
        <Box display={'flex'} justifyContent={'space-between'} marginBottom={'16px'} alignItems={'center'}>
          <Box alignItems={'center'}>
            <Heading size="md">#{order?.OrderNumber}</Heading>
            <Paragraph size="md" fontWeight={'semibold'}>
              {order?.CustomerName}
            </Paragraph>
            <Paragraph size="xs" color={colorTokens.textSubtle}>
              {format(new Date(order?.OrderedDate), 'MMMM dd, h:mma')}
            </Paragraph>
          </Box>
          <Box alignItems={'end'} display={'flex'} flexDirection={'column'} justifyContent={'end'}>
            <Heading size="md">${parseFloat(order?.Total)?.toFixed(2)}</Heading>
            <Paragraph
              size={getSubStatusColor(order?.SubStatus) !== colorTokens.textSubtle ? 'sm' : 'xs'}
              fontWeight={'semibold'}
              color={getSubStatusColor(order?.SubStatus)}
            >
              {handlesubStatus(order?.Status, order?.IsPosOrder, order?.SubStatus)}
            </Paragraph>
          </Box>
        </Box>
      </CustomCard>
      {/* );
      })} */}
    </ThemeProvider>
  );
};

export default ShopOrderDetail;
