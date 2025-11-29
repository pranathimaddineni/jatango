import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import CloseIcon from '@mui/icons-material/Close';
import { colors } from '../../theme/colors';
import { FC, useState } from 'react';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useCancelOrder } from '@/api/orders';
import { OrderDetailsFragment } from '@/api/index';
import { useRouter } from 'next/router';
import { colorTokens } from '@/theme/color-tokens';
import { Paragraph } from '@/theme/text-variants';
import AlertDialog from '../Dialogs/AlertDialog';

interface CancelOrderProps {
  setCheckoutMenuOpen: (value: boolean) => void;
  order: OrderDetailsFragment;
}

const CancelOrder: FC<CancelOrderProps> = ({ setCheckoutMenuOpen, order }) => {
  const { query, push } = useRouter();
  const [cancelOrder, { loading }] = useCancelOrder();
  const [open, setOpen] = useState<boolean>(false);

  const cancelOrderMenu = [
    {
      icon: <CancelOutlinedIcon fontSize="medium" />,
      divider: true,
      text: 'Cancel Order',
      onclick: async () => {
        if (order) {
          setOpen(true);
        }
      },
      color: colors.red600
    },
    {
      icon: <CloseIcon fontSize="medium" />,
      divider: false,
      text: 'Close',
      onclick: () => setCheckoutMenuOpen(false),
      color: colors.black
    }
  ];

  return (
    <Box color={'black'} paddingTop={'16px'}>
      {cancelOrderMenu?.map((item, index) => {
        return (
          <>
            <Stack
              direction={'row'}
              spacing={'15px'}
              color={item?.color}
              onClick={item?.onclick}
              key={index}
              padding={'24px 16px 24px 16px'}
            >
              {item?.icon}
              <Typography fontSize={'18px'}>{item.text}</Typography>
            </Stack>
            {item?.divider && <Divider />}
          </>
        );
      })}
      <AlertDialog
        heading={'Confirm Order Cancellation'}
        open={open}
        handleClose={() => setOpen(false)}
        handleSubmit={() => {
          cancelOrder({
            orderId: order.id
          }).then(() => {
            push(`/${query.shopSlug}/sales`);
          });
        }}
        closeButton={'Back'}
        successButton={'Confirm'}
        successLoading={loading}
        successColor={colorTokens.textAlert}
        children={
          <Box>
            <Paragraph size="md" marginBottom={'16px'}>
              You are about to cancel this entire order.
            </Paragraph>
            <Paragraph size="md">Are you sure you want to cancel this order?</Paragraph>
          </Box>
        }
      />
    </Box>
  );
};

export default CancelOrder;
