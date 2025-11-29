import NewOrderLayout from '@/layouts/NewOrderlayout';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import ArrowBack from '@mui/icons-material/ArrowBack';
import CheckIcon from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { useRouter } from 'next/router';
import FullWidthFloatingButton from '../../../../components/Buttons/FullWidthFloatingButton';
import CheckoutSummary from '../../../../components/CheckoutPOS/CheckoutSummary';
import DeliveryMethod from '../../../../components/CheckoutPOS/DeliveryMethod';
import FullfillItems from '../../../../components/CheckoutPOS/FullfillItems';
import OrderNumberHeader from '../../../../components/orders/OrderNumberHeader';
import { useCheckout, useCreateCheckoutFromCartPos, useUpdateCheckoutPos } from '@/api/checkouts';
import { createContext, useContext, useEffect, useState } from 'react';
import ProgressSpinner from '@/components/ProgressSpinner';
import { useCreateOrderFromCheckoutPos, useOrder } from '@/api/orders';
import { getId, toGidString, useShopBySlug } from '@/api/index';
import AlertDialog from '@/components/Dialogs/AlertDialog';
import BottomSheet from '@/components/Dialogs/BottomSheet';
import { colors } from '@/theme/colors';
import CancelOrder from '@/components/CheckoutPOS/CancelOrder';
import Support from '@/components/CheckoutPOS/Support';
import { AddressDictionary } from '../../../../components/forms/ShippingForm';

interface CheckoutProps {
  ipAddress: string;
}

type CheckoutContextType = {
  CheckoutMenuopen: boolean;
  setCheckoutMenuOpen: (value: boolean) => void;
};

const CheckoutContext = createContext<CheckoutContextType>({
  CheckoutMenuopen: false,
  setCheckoutMenuOpen: () => {}
});

const Checkout: Page<CheckoutProps> = ({ ipAddress }) => {
  const { query, push } = useRouter();
  const [open, setOpen] = useState<boolean>(false);
  const [collectPay, setCollectPay] = useState<boolean>(false);
  const { CheckoutMenuopen, setCheckoutMenuOpen } = useContext(CheckoutContext);
  const customerId = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');
  const mainCartId = typeof window !== 'undefined' && localStorage.getItem('cartId');
  const PosCheckoutId = query.PosCheckoutId && toGidString('Checkout', query.PosCheckoutId as string);
  const PosorderId = query.PosOrderId && toGidString('Order', query.PosOrderId as string);

  const [createCheckoutPos, { checkout, loading }] = useCreateCheckoutFromCartPos();
  const [createOrderPos, { order, loading: OrderLoading }] = useCreateOrderFromCheckoutPos();
  const {
    checkout: loadedCheckout,
    refetch: refetchCheckout,
    loading: checkoutByIdLoading
  } = useCheckout(PosCheckoutId ? toGidString('Checkout', PosCheckoutId as string) : '');
  const [updateCheckoutPos, { loading: updateloading }] = useUpdateCheckoutPos();
  const { shop } = useShopBySlug(query.shopSlug as string);

  const { order: loadedOrder } = useOrder(PosorderId ? toGidString('Order', PosorderId as string) : '');
  const { shopSlug } = query;
  const currentPath = `/${shopSlug}/orders/checkout`;
  const checkoutData = loadedCheckout ? loadedCheckout : checkout ? checkout : null;
  const shippingAddress = checkoutData?.shippingCustomerAddress?.address;
  const orderData = loadedOrder ? loadedOrder : order ? order : null;
  const ShopId = shop?.id;

  const [address, setAddress] = useState<AddressDictionary>({
    line1: '',
    line2: '',
    cityLocality: '',
    stateProvince: '',
    postalCode: '',
    countryCode: '',
    formattedAddress: '',
    email: '',
    phone: null,
    name: ''
  });

  useEffect(() => {
    if (shippingAddress) {
      const formattedAddress = [
        [shippingAddress.line1, shippingAddress.line2, shippingAddress.line3].filter((part) => part).join(' '),
        [shippingAddress.cityLocality + ',', shippingAddress.stateProvince, shippingAddress.postalCode]
          .filter((part) => part)
          .join(' '),
        shippingAddress.countryCode === 'US' ? 'United States' : shippingAddress.countryCode
      ]
        .filter((part) => part)
        .join('\n');
      const phoneNumber = shippingAddress?.phone ? String(shippingAddress.phone.replace('+1', '+')) : null;
      setAddress({
        line1: shippingAddress.line1 ?? '',
        line2: shippingAddress.line2 ?? '',
        cityLocality: shippingAddress.cityLocality ?? '',
        stateProvince: shippingAddress.stateProvince ?? '',
        postalCode: shippingAddress.postalCode ?? '',
        countryCode: shippingAddress.countryCode ?? '',
        formattedAddress,
        email: checkoutData?.shippingCustomerAddress?.customer?.email || '',
        phone: phoneNumber,
        name: shippingAddress.name ?? ''
      });
    }
  }, [shippingAddress, order]);

  useEffect(() => {
    if (customerId && mainCartId && ShopId && !PosCheckoutId) {
      createCheckoutPos({
        cartId: mainCartId,
        customerId: customerId,
        shopId: ShopId
      });
    }
    // else if (customerId && mainCartId && PosCheckoutId) {
    //   updateCheckoutPos({
    //     customerId: customerId,
    //     checkoutId: PosCheckoutId,
    //     shopId: ShopId
    //   }).then(() => {
    //     if (refetchCheckout) {
    //       refetchCheckout();
    //     }
    //   });
    // }
  }, [customerId, mainCartId, PosCheckoutId && ShopId]);

  useEffect(() => {
    if (checkout?.id && customerId && !PosorderId && ShopId)
      createOrderPos({
        checkoutId: checkout?.id!,
        ipAddress,
        customerId: customerId || '',
        shopId: ShopId
      });
  }, [checkout?.id, customerId, PosorderId && ShopId]);

  useEffect(() => {
    if (checkout?.id && order?.id) {
      push({
        pathname: `${currentPath}`,
        query: { PosCheckoutId: getId(checkout?.id), PosOrderId: getId(order?.id) }
      });
    }
  }, [order?.id, checkout?.id]);

  const handleCollectPayment = () => {
    setCollectPay(true);
    push({
      pathname: `${currentPath}/payment-method`,
      query: { orderId: orderData?.id }
    });
  };

  return (
    <>
      {orderData?.orderNumber && <OrderNumberHeader>Order #{orderData?.orderNumber}</OrderNumberHeader>}
      <Body>
        {loading || updateloading || checkoutByIdLoading ? (
          <ProgressSpinner />
        ) : (
          checkoutData && (
            <>
                  <Box maxWidth={'430px'} margin={'0 auto'}>

 <CheckoutSummary checkout={checkoutData} />
              <DeliveryMethod
                setAddress={setAddress}
                address={address}
                refetchCheckout={() => refetchCheckout()}
                ShopId={ShopId}
              />
              {OrderLoading ? (
                <ProgressSpinner />
              ) : (
                orderData && (
                  <>
                    {((orderData.orderLineItems?.nodes && orderData.orderLineItems.nodes.length > 0) ||
                      (orderData.orderShipments?.nodes && orderData.orderShipments.nodes.length > 0)) && (
                      <>
                        <FullfillItems order={orderData} />
                      
                        <FullWidthFloatingButton
                          text={'Collect Payment'}
                          icon={<CheckIcon className="white-icon" />}
                          onClick={() => handleCollectPayment()}
                          loading={collectPay}
                          
                        />
                      </>
                    )}
                  </>
                )
              )}
              <Support />

              <AlertDialog
                heading={'Unfulfilled Items'}
                open={open}
                handleClose={() => setOpen(false)}
                handleSubmit={() => {
                  push({
                    pathname: `${currentPath}/payment-method`,
                    query: { orderId: orderData?.id }
                  });
                }}
                closeButton={'Cancel'}
                successButton={'Proceed'}
                children={
                  <>
                    <Typography>One or more items have not yet been marked as fulfilled.</Typography>
                    <Typography>Do you want to proceed with collecting payment?</Typography>
                  </>
                }
              />
                    
                  </Box>
             
            </>
          )
        )}
        <BottomSheet
          topbar={false}
          onClose={() => setCheckoutMenuOpen(false)}
          open={orderData ? CheckoutMenuopen : false}
          styles={{
            top: '42vh',
            height: '170px',
            borderRadius: '20px 20px 0 0',
            backgroundColor: colors.white
          }}
          bodyColor={colors.white}
          children={orderData && <CancelOrder setCheckoutMenuOpen={setCheckoutMenuOpen} order={orderData} />}
        />
      </Body>
    </>
  );
};

Checkout.layout = (props) => {
  const { query, push } = useRouter();
  const [CheckoutMenuopen, setCheckoutMenuOpen] = useState<boolean>(false);
  return (
    <CheckoutContext.Provider
      value={{
        CheckoutMenuopen,
        setCheckoutMenuOpen
      }}
    >
      <NewOrderLayout
        title="Checkout"
        onClose={() =>
          push({
            pathname: `/${query.shopSlug}/sales/neworder`,
            query: {
              PosCheckoutId: query.PosCheckoutId,
              PosOrderId: query.PosOrderId
            }
          })
        }
        isMenuEnabled={true}
        {...props}
        handleMenu={() => setCheckoutMenuOpen(true)}
        Icon={<ArrowBack />}
      />
    </CheckoutContext.Provider>
  );
};
export default Checkout;
export const getServerSideProps = withShopAdminLayout({
  getServerSideProps: async (context) => {
    let ipAddress = context.req.headers['x-real-ip'] ?? context.req.connection.remoteAddress;

    if (ipAddress === '::1') ipAddress = '127.0.0.1';

    return {
      props: {
        ipAddress
      }
    };
  }
});

const Body = styled(Box)`
  padding: 16px;
`;
