import React, { useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { useRouter } from 'next/router';
import NewOrderLayout from '@/layouts/NewOrderlayout';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { colors } from '@/theme/colors';
import UpdatePickedItems from '@/components/orders/UpdatePickedItems';
import { useShopOrder } from '@/api/orders';
import { toGidString } from '@/api/types';
import OrderNumberHeader from '@/components/orders/OrderNumberHeader';
import OutlineButton from '@/componentsV2/buttons/OutlineButton';
import ProgressSpinner from '@/components/ProgressSpinner';
import AlertDialog from '@/components/Dialogs/AlertDialog';
import { colorTokens } from '@/theme/color-tokens';
import { Paragraph } from '@/theme/text-variants';

const CancelItemsPage: Page = () => {
  const { query, push } = useRouter();
  const {
    shopOrder,
    loading: shopOrderLoading
  } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));
  const [progress, setProgress] = useState<number>(0);
  const [open, setOpen] = useState<boolean>(false);

  const disabledstatus = progress > 0 ? false : true;

  const handleCancelItems = () => {
    setOpen(true);
  };

  return (
    <>
      {shopOrderLoading ? (
        <ProgressSpinner />
      ) : (
        <>
          <OrderNumberHeader>#{shopOrder?.order?.orderNumber}</OrderNumberHeader>
          <Stack padding={'16px 16px 0'} direction={'column'} spacing={'20px'} marginTop={'16px'} marginBottom={'16px'}>
            <UpdatePickedItems shopOrder={shopOrder} setProgress={setProgress} />
            <OutlineButton
              disabled={disabledstatus}
              size="large"
              fullWidth={true}
              borderColor={colors.red500}
              color={colors.red500}
              onClick={handleCancelItems}
            >
              Cancel Selected Items
            </OutlineButton>
            <AlertDialog
              heading={'Confirm Item Cancellation'}
              open={open}
              handleClose={() => setOpen(false)}
              handleSubmit={() => {
                push({
                  pathname: `/${query.shopSlug}/sales`
                });
              }}
              closeButton={'Back'}
              successButton={'Confirm'}
              successColor={colorTokens.textAlert}
              children={
                <Box>
                  <Paragraph size="md" marginBottom={'16px'}>
                    You are about to cancel {progress} item(s). The cost of cancelled items will be refunded to the
                    customer .
                  </Paragraph>
                  <Paragraph size="md">Are you sure you want to cancel these items?</Paragraph>
                </Box>
              }
            />
          </Stack>
        </>
      )}
    </>
  );
};

CancelItemsPage.layout = (props: any) => {
  const { query, push } = useRouter();

  return (
    <NewOrderLayout
      title="Cancel Items"
      onClose={() => push(`/${query.shopSlug}/sales/details/${query.OrderId}`)}
      isMenuEnabled={false}
      {...props}
      Icon={<ArrowBack />}
      contentBackgroundColor={colors.white}
    />
  );
};

export default CancelItemsPage;

export const getServerSideProps = withShopAdminLayout();
