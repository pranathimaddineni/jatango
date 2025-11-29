import React, { useEffect, useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { useRouter } from 'next/router';
import NewOrderLayout from '@/layouts/NewOrderlayout';
import { Box, Stack } from '@mui/material';
import ProgressTracker from '@/components/ProgressTracker';
import { colors } from '@/theme/colors';
import UpdatePickedItems from '@/components/orders/UpdatePickedItems';
import { useMarkShopOrderAsPicked, useShopOrder } from '@/api/orders';
import { toGidString } from '@/api/types';
import OrderNumberHeader from '@/components/orders/OrderNumberHeader';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import OutlineButton from '@/componentsV2/buttons/OutlineButton';
import ProgressSpinner from '@/components/ProgressSpinner';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import AlertDialog from '../../../../../components/Dialogs/AlertDialog';
import { colorTokens } from '../../../../../theme/color-tokens';
import { Paragraph } from '../../../../../theme/text-variants';
import { FulfilmentStatus, OrderLineItemQuantitiesInput } from '../../../../../api';
import { SnackbarStatus } from '../../../../../components/forms/ShippingForm';
import SnackbarComponent from '../../../../../componentsV2/snackbars/Snackbar';
import { OrderStatusType } from '../../../../../MetaData';
import SelectPackage from '../../../../../components/orders/cards/SelectPackage';

export type alertStatus = {
  description: string;
  open: boolean;
  body?: string[];
  type?: string;
};

const defaultAlertStatus: alertStatus = {
  description: '',
  open: false
};

const PickItemsPage: Page = () => {
  const { query, push } = useRouter();
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [open, setOpen] = useState<alertStatus>({
    description: '',
    open: false
  });
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const {
    shopOrder,
    loading: shopOrderLoading,
    refetch
  } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));
  const [progress, setProgress] = useState<number>(0);
  const [continuePacking, setContinuePacking] = useState<boolean>(false);
  const [lineItemQuantities, setLineItemQuantities] = useState<OrderLineItemQuantitiesInput[]>([]);
  const [markShopOrderAsPicked, { loading, error }] = useMarkShopOrderAsPicked();

  const totalCount =
    shopOrder?.orderFulfilmentlineItems?.nodes
      ?.filter((node) => node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.NOT_STARTED)
      .reduce((total, item) => total + (item.quantity || 0), 0) ?? 0;

      const disabledstatus = lineItemQuantities.reduce((sum, item) => sum + item.quantity, 0) === 0;


  const PickLineItems = (type?: string) => {
    if (lineItemQuantities.length > 0) {
      markShopOrderAsPicked({
        shopOrderId: toGidString('ShopOrder', query.OrderId as string),
        lineItemQuantities: lineItemQuantities
      }).then(() => {
        if (type && type === 'save') {
          push(`/${query.shopSlug}/sales`);
        } else if (type && type === OrderStatusType.PACKING) {
          //push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
          if (shopOrder?.orderPackages?.nodes && shopOrder?.orderPackages?.nodes?.length > 0) {
            push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
          } else {
            //setOpenBottomSheet(true);
            refetch();
            push(`/${query.shopSlug}/sales/details/${query.OrderId}/select-package`);
          }
        } else {
          push(`/${query.shopSlug}/sales/details/${query.OrderId}?Pick=success`);
        }
      });
    } else {
      push(`/${query.shopSlug}/sales/details/${query.OrderId}`);
    }
  };

  const handleCompletePicking = (type?: string) => {
    if (progress !== totalCount) {
      setOpen({
        description: 'Confirm Partial Pick',
        open: true,
        body: [
          `There are still ${totalCount - progress} item(s) that need to be picked for this order.`,
          'Would you like to proceed with a partially picked order or go back to finish picking the rest of the order?'
        ],
        type: type || OrderStatusType.PICKING
      });
    } else if (progress === totalCount) {
      if (type === OrderStatusType.PACKING) {
        PickLineItems(OrderStatusType.PACKING);
      } else {
        PickLineItems('save');
      }
    } else {
      if (type === OrderStatusType.PACKING) {
        //push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
        if (shopOrder?.orderPackages?.nodes && shopOrder?.orderPackages?.nodes?.length > 0) {
          push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
        } else {
          refetch();
          //setOpenBottomSheet(true);
          push(`/${query.shopSlug}/sales/details/${query.OrderId}/select-package`);
        }
      } else {
        push(`/${query.shopSlug}/sales`);
      }
    }
  };

  const onCloseSheet = () => {
    setContinuePacking(false);
    setOpenBottomSheet(false);
  };

  const handleAlertSubmit = () => {
    if (open.type === OrderStatusType.PICKING || open.type === OrderStatusType.PACKING) {
      markShopOrderAsPicked({
        shopOrderId: toGidString('ShopOrder', query.OrderId as string),
        lineItemQuantities: lineItemQuantities
      }).then(() => {
        setOpen({
          description: '',
          open: false
        });
        setLineItemQuantities([]);
        refetch(); // Refetch the shop order data
        if (open.type === OrderStatusType.PACKING) {
          //push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
          if (shopOrder?.orderPackages?.nodes && shopOrder?.orderPackages?.nodes?.length > 0) {
            push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
          } else {
            refetch()
            push(`/${query.shopSlug}/sales/details/${query.OrderId}/select-package`);
            //setOpenBottomSheet(true);
          }
        } else {
          push(`/${query.shopSlug}/sales`);
        }
      });
    } else {
      push(`/${query.shopSlug}/sales/details/${query.OrderId}`);
    }
  };

  useEffect(() => {
    if (error) {
      setOpenSnackbar({
        open: true,
        description: error.message || 'Something went wrong !'
      });
    }
  }, [error]);

  const handleCloseAlert = () => {
    setContinuePacking(false);
    setOpen(defaultAlertStatus);
  };

  return (
    <NewOrderLayout
      title="Pick Order"
      onClose={() => {
        setOpen({
          description: 'Leave Picking Activity?',
          open: true,
          body: [
            'You are about to exit the picking activity without saving your progress.',
            'Are you sure you would like to leave this activity?'
          ],
          type: 'cancel'
        });
      }}
      isMenuEnabled={false}
      RightIcon={<CheckIcon />}
      handleMenu={PickLineItems}
      Icon={<CloseIcon />}
      contentBackgroundColor={colors.white}
    >
      <Box maxWidth={'430px'} margin={'0 auto'}>
        {shopOrderLoading ? (
          <ProgressSpinner />
        ) : (
          <>
            <OrderNumberHeader>#{shopOrder?.order?.orderNumber}</OrderNumberHeader>
            <Stack padding={'16px 16px 16px 16px'} direction={'column'} spacing={'20px'}>
              <Paragraph size='sm' paddingLeft={'8px'}>Check off items as you collect them for packing</Paragraph>
              <ProgressTracker currentValue={progress} totalCount={totalCount} />
              <UpdatePickedItems
                shopOrder={shopOrder}
                setProgress={setProgress}
                setLineItemQuantities={setLineItemQuantities}
              />
              <ContainedButton
                disabled={disabledstatus}
                size="large"
                fullWidth={true}
                loading={continuePacking}
                onClick={() => {
                  handleCompletePicking(OrderStatusType.PACKING);
                  setContinuePacking(true);
                }}
              >
                Continue to Packing
              </ContainedButton>
              <OutlineButton
                disabled={disabledstatus}
                onClick={handleCompletePicking}
                size="large"
                fullWidth={true}
                loading={loading}
              >
                Save for Later
              </OutlineButton>
            </Stack>
          </>
        )}
        <AlertDialog
          heading={open.description}
          open={open.open}
          handleClose={() => handleCloseAlert()}
          handleSubmit={() => {
            handleAlertSubmit();
          }}
          closeButton={open.type === OrderStatusType.PICKING ? 'Back' : 'Cancel'}
          successButton={'Proceed'}
          children={
            <>
              {open.body?.map((detail, index) => (
                <Paragraph size="md" key={index} marginBottom={'16px'} color={colorTokens.textDefault}>
                  {detail}
                </Paragraph>
              ))}
            </>
          }
        />
        <SelectPackage
          openBottomSheet={openBottomSheet}
          setOpenBottomSheet={setOpenBottomSheet}
          onClosesheet={onCloseSheet}
        />
        {openSnackbar.open && (
          <>
            <SnackbarComponent
              margin="70px 16px 0px 16px"
              open={openSnackbar.open}
              autoHideDuration={6000}
              severity="error"
              onClose={() => {
                setOpenSnackbar(defaultSnackbarStatus);
              }}
              description={openSnackbar.description}
            />
          </>
        )}
      </Box>
    </NewOrderLayout>
  );
};

export default PickItemsPage;

export const getServerSideProps = withShopAdminLayout();
