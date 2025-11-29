import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CustomCard from '../cards/Card';
import { colors } from '../../theme/colors';
import { FC } from 'react';
import { CheckoutFragment } from '@/api/index';

interface CheckoutSummaryProps {
  checkout: CheckoutFragment;
}

const CheckoutSummary: FC<CheckoutSummaryProps> = ({ checkout }) => {
  let itemQuantity = 0;

  checkout?.checkoutLineItems?.edges?.forEach((edge) => {
    itemQuantity += edge.node.totalQuantity;
  });

  const orderPriceDetails = [
    {
      title: `Items (${itemQuantity})`,
      amount: `$${checkout?.subtotal?.amount || 0}`
    },
    {
      title: `Estimated sales tax`,
      amount: `$${checkout?.salesTaxTotal?.amount || 0}`
    },
    {
      title: `Shipping charges`,
      amount: `$${checkout?.shippingTotal?.amount || 0}`
    }
  ];

  return (
    <>
      <Typography textAlign={'start'} variant="h6" color={colors.gray700} padding={'8px'}>
        SUMMARY
      </Typography>
      <CustomCard>
        {orderPriceDetails?.map((detail, index) => {
          return !(detail?.title === 'Shipping charges' && parseInt(checkout?.shippingTotal?.amount) === 0) ? (
            <Box display={'flex'} justifyContent={'space-between'} marginBottom={'16px'} key={index}>
              <Typography color={colors.gray900} variant="h6" fontWeight={'400'} fontSize={'16px'}>
                {detail?.title}
              </Typography>
              <Typography color={colors.black} fontWeight={'600'} variant="h6" fontSize={'16px'}>
                {detail?.amount}
              </Typography>
            </Box>
          ) : (
            ''
          );
        })}
        <Box display={'flex'} justifyContent={'space-between'}>
          <Typography variant="h5" fontWeight={'600'} color={colors.black} fontSize={'18px'}>
            Order Total
          </Typography>
          <Typography variant="h5" fontWeight={'600'} fontSize={'18px'} color={colors.purple500}>
            ${checkout?.total?.amount}
          </Typography>
        </Box>
      </CustomCard>
    </>
  );
};

export default CheckoutSummary;
