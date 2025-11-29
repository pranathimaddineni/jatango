import React, { createContext, useCallback, useContext, useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import {
  ShopOrderStatus,
  toGidString,
  useCancelOrder,
  useFulfillOrderShipmentLineItem,
  useShopOrder,
  useUnfulfillOrderShipmentLineItem
} from '@/api';
import DialogLayout from '@/layouts/DialogLayout';
import { toast } from 'react-toastify';
import { Center, IconButton, Spinner, VStack } from '@jatango/design';
import OrderHeaderCard from '@/components/orders/cards/OrderHeaderCard';
import CheckoutSummaryCard from '@/components/checkout/cards/CheckoutSummaryCard';
import ShopOrderShipmentCard from '@/components/orders/cards/ShopOrderShipmentCard';
import { useRouter } from 'next/router';
import OrderActionSheet from '@/components/orders/modals/OrderActionSheet';
import { MoreHorizontal } from '@jatango/icons';

type ShopOrderContextType = {
  actionsOpen: boolean;
  setActionsOpen: (value: boolean) => void;
};

const ShopOrderContext = createContext<ShopOrderContextType>({ actionsOpen: false, setActionsOpen: () => {} });

const AdminShopOrderPage: Page = () => {
  const { query } = useRouter();
  const { shopOrder } = useShopOrder(toGidString('Order', query.shopOrderId as string));
  const [fulfillOrderShipmentLineItem] = useFulfillOrderShipmentLineItem();
  const [unfulfillOrderShipmentLineItem] = useUnfulfillOrderShipmentLineItem();
  const [cancelOrder] = useCancelOrder();
  const { actionsOpen, setActionsOpen } = useContext(ShopOrderContext);

  const onCancelOrder = useCallback(async () => {
    try {
      await cancelOrder({
        orderId: shopOrder!.orderId
      });
    } catch (error) {
      console.error(error);
      toast.error('Error canceling order.');
    } finally {
      setActionsOpen(false);
    }
  }, [cancelOrder]);

  if (shopOrder) {
    return (
      <>
        <OrderActionSheet isOpen={actionsOpen} onCancelOrder={onCancelOrder} onClose={() => setActionsOpen(false)} />
        <VStack p="4" bg="gray.50">
          <OrderHeaderCard
            customer={shopOrder.customer!}
            status={shopOrder.status}
            refunded={Boolean(shopOrder.refundedTotal?.amount !== '0.00')}
          />
          <CheckoutSummaryCard
            itemCount={shopOrder.orderLineItems?.nodes?.length ?? 0}
            subtotal={shopOrder.subtotal}
            shippingTotal={shopOrder.shippingTotal}
            salesTaxTotal={shopOrder.salesTaxTotal}
            total={shopOrder.total}
          />
          {shopOrder.orderShipments?.nodes?.map((orderShipment) => (
            <ShopOrderShipmentCard
              key={orderShipment.id}
              orderShipment={orderShipment}
              fulfillmentDisabled={shopOrder.status === ShopOrderStatus.CANCELED}
              onFulfill={(orderShipmentLineItem) =>
                toast.promise(
                  fulfillOrderShipmentLineItem({
                    orderShipmentLineItemId: orderShipmentLineItem.id,
                    fulfillQuantity: orderShipmentLineItem.totalQuantity - orderShipmentLineItem.fulfilledQuantity
                  }),
                  {
                    pending: 'Marking item as fulfilled.',
                    success: 'Item fulfilled.',
                    error: 'Error marking item fulfilled.'
                  },
                  {
                    autoClose: 300,
                    hideProgressBar: true
                  }
                )
              }
              onUnfulfill={(orderShipmentLineItem) =>
                toast.promise(
                  unfulfillOrderShipmentLineItem({
                    orderShipmentLineItemId: orderShipmentLineItem.id,
                    unfulfillQuantity: orderShipmentLineItem.totalQuantity
                  }),
                  {
                    pending: 'Marking item as unfulfilled.',
                    success: 'Item unfulfilled.',
                    error: 'Error marking item unfulfilled.'
                  },
                  {
                    autoClose: 300,
                    hideProgressBar: true
                  }
                )
              }
            />
          ))}
        </VStack>
      </>
    );
  }

  return (
    <Center height="30rem">
      <Spinner size="4.5rem" color="primary.500" />
    </Center>
  );
};

AdminShopOrderPage.layout = (props) => {
  const [actionsOpen, setActionsOpen] = useState<boolean>(false);

  return (
    <ShopOrderContext.Provider
      value={{
        actionsOpen,
        setActionsOpen
      }}
    >
      <DialogLayout
        title="Fulfill order"
        {...props}
        buttonRight={
          <IconButton variant="icon" onPress={() => setActionsOpen(true)}>
            <MoreHorizontal />
          </IconButton>
        }
      />
    </ShopOrderContext.Provider>
  );
};

export default AdminShopOrderPage;

export const getServerSideProps = withShopAdminLayout();