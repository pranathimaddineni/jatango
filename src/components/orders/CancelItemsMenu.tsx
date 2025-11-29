import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import CloseIcon from '@mui/icons-material/Close';
import { colors } from '../../theme/colors';
import { FC, useState } from 'react';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useCancelOrder, useMarkShopOrderAsFulfilled } from '@/api/orders';
import { ShopOrderDetailsFragment, toGidString } from '@/api/index';
import { useRouter } from 'next/router';
import { Paragraph } from '@/theme/text-variants';
import AlertDialog from '../Dialogs/AlertDialog';
import { colorTokens } from '@/theme/color-tokens';
import FulfilledIcon from '../../img/fulfilled-icon.svg';
interface CancelOrderProps {
  setCancelMenuOpen: (value: boolean) => void;
  order: ShopOrderDetailsFragment;
  refnumber: number | string;
  refetch: () => void
}

const CancelItems: FC<CancelOrderProps> = ({ setCancelMenuOpen, order, refnumber,refetch }) => {
  const { query, push } = useRouter();
  const [cancelOrder, { loading }] = useCancelOrder();
  const [open, setOpen] = useState<boolean>(false);
  const [markShopOrderAsFulfilled, { loading: markFulfilledLoading, error }] = useMarkShopOrderAsFulfilled();

  const cancelOrderMenu = [
    // {
    //   icon: <Tabclose />,
    //   divider: true,
    //   text: 'Cancel Items',
    //   onclick: async () => {
    //     push(`/${query.shopSlug}/sales/details/${query.OrderId}/cancel-items`);
    //   },
    //   color: colors.red600
    // },
    {
      icon: <FulfilledIcon />,
      divider: true,
      text: 'Mark Order as Fulfilled',
      onclick: async () => {
        if (order) {
          markShopOrderAsFulfilled({
            shopOrderId: toGidString('ShopOrder', query.OrderId as string)
          }).then(() => {
            setCancelMenuOpen(false);
            refetch?.()
          });
        }
      },
      color: colors.black
    },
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
      onclick: () => setCancelMenuOpen(false),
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
              padding={'24px 16px 24px 16px'}
              onClick={item?.onclick}
              key={index}
              alignItems={'center'}
            >
              {item?.icon}
              <Paragraph size="lg" color={item?.color}>
                {item.text}
              </Paragraph>
            </Stack>
            {item?.divider && <Divider />}
          </>
        );
      })}
      <AlertDialog
        heading={'Confirm Order Cancellation'}
        open={open}
        handleClose={() => setOpen(false)}
        successLoading={loading}
        handleSubmit={() => {
          cancelOrder({
            orderId: order.orderId
          }).then(() => {
            push({
              pathname: `/${query.shopSlug}/sales`,
              query: { ordercancelsuccess: true, refnumber: refnumber }
            });
          });
        }}
        closeButton={'Back'}
        successButton={'Confirm'}
        successColor={colorTokens.textAlert}
        children={
          <Box>
            <Paragraph size="md" marginBottom={'16px'}>
              You are about to cancel this entire order.
            </Paragraph>
            <Paragraph size="md">
              Are you sure you want to cancel this order? The customer will be automatically refunded.
            </Paragraph>
          </Box>
        }
      />
    </Box>
  );
};

export default CancelItems;
