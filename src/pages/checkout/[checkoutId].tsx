import React, { useCallback, useEffect, useState } from 'react';
import { Button, Center, Heading5, Paragraph, Spinner, theme, VStack } from '@jatango/design';
import { Page } from '@/lib';
import { useRouter } from 'next/router';
import {
  CardDeclineCode,
  CartItemFragment,
  CustomerPaymentMethodFragment,
  getId,
  Maybe,
  OutOfStockError,
  PaymentError,
  PaymentErrorCode,
  PaymentFragment,
  PaymentStatus,
  ShopOrderFragment,
  toGidString,
  useCancelOrder,
  useCheckout,
  useCreateOrderFromCheckout,
  useRemoveItemFromCart,
  useSelectCheckoutShipmentShippingRate,
  useUpdateCheckout,
  useUpdatePayment,
  useViewerCustomer,
  viewerCustomer,
  viewerQuery
} from '@/api';
import ShopLayout from '@/layouts/ShopLayout';
import { withQueries } from '@/ssr';
import CheckoutSummaryCard from '@/components/checkout/cards/CheckoutSummaryCard';
import ShippingAddressCard from '@/components/checkout/cards/ShippingAddressCard';
import CheckoutSection from '@/components/checkout/CheckoutSection';
import PaymentMethodCard from '@/components/checkout/cards/PaymentMethodCard';
import ShipmentCard from '@/components/checkout/cards/ShipmentCard';
import SelectCustomerAddressSheet from '@/components/checkout/modals/SelectCustomerAddressSheet';
import SelectCustomerPaymentMethodSheet from '@/components/checkout/modals/SelectCustomerPaymentMethodSheet';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { toast } from 'react-toastify';
import { datadogRum } from '@datadog/browser-rum';
import { useStripe } from '@stripe/react-stripe-js';
import PaymentErrorAlert from '@/components/checkout/modals/PaymentErrorAlert';
import CustomerDetailsCard from '@/components/checkout/cards/CustomerDetailsCard';
import CustomerDetailsSheet from '@/components/checkout/modals/CustomerDetailsSheet';
import CartItemsOutOfStockAlert from '@/components/cart/modals/CartItemsOutOfStockAlert';

export type CheckoutPageProps = {
  ipAddress: string;
};

const CheckoutPage: Page<CheckoutPageProps> = ({ ipAddress }) => {
  const { query, push, back } = useRouter();
  const [selectPaymentMethodOpen, setSelectPaymentMethodOpen] = useState<boolean>(Boolean(query.paymentMethodId));
  const [selectShippingAddressOpen, setSelectShippingAddressOpen] = useState<boolean>(false);
  const [selectBillingAddressOpen, setSelectBillingAddressOpen] = useState<boolean>(false);
  const [editCustomerDetails, setEditCustomerDetails] = useState<boolean>(false);
  const { customerAddresses, customerPaymentMethods, customer, loading: loadingCustomer } = useViewerCustomer();
  const [removeItemFromCart] = useRemoveItemFromCart();
  const [updateCheckout, { checkout: updatedCheckout, loading: updatingCheckout, errors: updateCheckoutErrors }] =
    useUpdateCheckout();
  const { checkout: loadedCheckout, loading: loadingCheckout } = useCheckout(
    query.checkoutId ? toGidString('Checkout', query.checkoutId as string) : '',
    !Boolean(query.skipUpdate)
  );
  const [selectCheckoutShipmentShippingRate, { loading: selectingShippingRate, checkout: shippingRateCheckout }] =
    useSelectCheckoutShipmentShippingRate();
  const [placingOrder, setPlacingOrder] = useState<boolean>(false);
  const [createOrder, { order }] = useCreateOrderFromCheckout();
  const [cancelOrder] = useCancelOrder();
  const [updatePayment] = useUpdatePayment();
  const stripe = useStripe();
  const [errorOpen, setErrorOpen] = useState<boolean>(false);
  const [paymentErrorCode, setPaymentErrorCode] = useState<PaymentErrorCode | null>(null);
  const [cardDeclineCode, setCardDeclineCode] = useState<CardDeclineCode | null>(null);
  const [outOfStockCartItems, setOutOfStockCartItems] = useState<CartItemFragment[]>([]);

  const loading = updatingCheckout || loadingCheckout;
  const checkout = shippingRateCheckout ?? updatedCheckout ?? loadedCheckout;

  useEffect(() => {
    if (query.checkoutId && !query.skipUpdate) {
      console.info('Updating checkout...');
      const checkoutId = toGidString('Checkout', query.checkoutId as string);

      updateCheckout({
        checkoutId
      })
        .then(() => {
          console.info('Checkout updated');
        })
        .catch((error) => {
          console.error(error);
          toast.error('Error updating checkout.');
        });
    }
  }, []);

  useEffect(() => {
    if (updateCheckoutErrors) {
      toast.error('Error Updating Checkout');

      datadogRum.addAction('failed_to_update_checkout', {
        "errors": updateCheckoutErrors
      });
    }
  }, [updateCheckoutErrors]);

  const customerDetailsFilled = Boolean(customer?.name && customer?.email);
  const paymentMethodFilled = Boolean(checkout?.customerPaymentMethodId);
  const shippingAddressFilled = Boolean(checkout?.shippingCustomerAddressId);

  const shopOrder = order?.shopOrders?.nodes?.[0];
  const payment = order?.payments?.nodes?.[0];

  const pushCheckoutComplete = useCallback(async (payment: PaymentFragment, shopOrder: ShopOrderFragment) => {
    const returnTo = `/live/${shopOrder.show?.shop?.slug}/${shopOrder.show?.slug}`;
    const returnUrl = `/checkout/complete?returnTo=${returnTo}&paymentId=${getId(payment!.id)}`;

    await push(returnUrl);
  }, []);

  const isStripePayment = (
    payment: PaymentFragment
  ): payment is Extract<PaymentFragment, { clientSecret?: string | null; stripePaymentIntentId: string }> => {
    return 'clientSecret' in payment && 'stripePaymentIntentId' in payment;
  };

  const confirmPayment = useCallback(
    async (payment: PaymentFragment, shopOrder: ShopOrderFragment) => {
      if (isStripePayment(payment)) {
        if (stripe && payment?.clientSecret) {
          const { error } = await stripe.confirmCardPayment(payment?.clientSecret);
          if (error) {
            console.error(error);
            setPlacingOrder(false);
            setPaymentErrorCode((error.code?.toUpperCase() as PaymentErrorCode) ?? null);
            setCardDeclineCode((error.decline_code?.toUpperCase() as CardDeclineCode) ?? null);
            setErrorOpen(true);
          } else {
            await pushCheckoutComplete(payment, shopOrder);
          }
        } else {
          console.error('No payment client secret.');
        }
      }
    },
    [stripe, pushCheckoutComplete]
  );

  const placeOrder = useCallback(async () => {
    setPlacingOrder(true);

    datadogRum.addAction('place_order', {
      checkout
    });

    try {
      const { order, errors } = await createOrder({
        checkoutId: checkout?.id!,
        ipAddress,
        showId: query.showId ? toGidString('Show', query.showId as string) : null
      });

      console.info(order);

      const shopOrder = order?.shopOrders?.nodes?.[0];
      const payment = order?.payments?.nodes?.[0];

      if (shopOrder?.shop && payment && payment.__typename === 'StripePayment') {
        if (payment?.status === PaymentStatus.SUCCEEDED) {
          console.info('Checkout complete');
          await pushCheckoutComplete(payment, shopOrder);
        } else if (
          payment?.status === PaymentStatus.REQUIRES_CONFIRMATION ||
          payment?.status === PaymentStatus.REQUIRES_ACTION
        ) {
          console.info('Payment confirmation required');
          await confirmPayment(payment, shopOrder);
        } else {
          if (payment?.errorCode) {
            setPaymentErrorCode(payment.errorCode ?? null);
            setCardDeclineCode(payment?.cardDeclineCode ?? null);
            setErrorOpen(true);
          }
        }
      }

      if (errors) {
        console.warn(errors);

        // const outOfStockCartItems = errors
        //   .filter((e) => e.__typename === 'OutOfStockError')
        //   .map((e) => (e as OutOfStockError).cartItem)
        //   .filter((ci) => Boolean(ci)) as CartItemFragment[];
        //
        // if (outOfStockCartItems.length) {
        //   console.warn('Items out of stock:', outOfStockCartItems);
        //
        //   setOutOfStockCartItems(outOfStockCartItems);
        // }

        const paymentError = errors.find((e) => e.__typename === 'PaymentError') as Maybe<PaymentError>;

        console.warn('Payment error', paymentError);

        if (paymentError) {
          console.warn('Payment error', paymentError);

          setPaymentErrorCode(paymentError.errorCode ?? null);
          setCardDeclineCode(paymentError.cardDeclineCode ?? null);
          setErrorOpen(true);
        }

        if (errors.find((e) => e.__typename === 'NoItemsError')) {
          toast.error('Error placing order, please contact support.');
          datadogRum.addError('NoItemsError', {
            checkout
          });
        }
      }
    } catch (error) {
      console.error(error);
      toast.error('Error placing order, please try again later.');
    } finally {
      setPlacingOrder(false);
    }
  }, [ipAddress, stripe, checkout, pushCheckoutComplete]);

  const onSelectCustomerPaymentMethod = useCallback(
    async (paymentMethod: CustomerPaymentMethodFragment) => {
      if (!order) setErrorOpen(false);
      if (payment) {
        await updatePayment({
          paymentId: payment.id,
          customerPaymentMethodId: paymentMethod.id
        });

        if (shopOrder && payment && payment.__typename === 'StripePayment') {
          await confirmPayment(payment, shopOrder);
        }
      } else {
        await updateCheckout({
          checkoutId: checkout?.id!,
          customerPaymentMethodId: paymentMethod.id
        });
      }
    },
    [confirmPayment, payment, shopOrder, order, checkout]
  );

  let buttonPrompt = 'Place order';

  if (!customerDetailsFilled) buttonPrompt = 'Add customer details';
  else if (!shippingAddressFilled) buttonPrompt = 'Add a shipping address';
  else if (!paymentMethodFilled) buttonPrompt = 'Add a payment method';

  const onPressButton = useCallback(async () => {
    if (!customerDetailsFilled) setEditCustomerDetails(true);
    else if (!shippingAddressFilled) setSelectShippingAddressOpen(true);
    else if (!paymentMethodFilled) setSelectPaymentMethodOpen(true);
    else await placeOrder();
  }, [customerDetailsFilled, shippingAddressFilled, paymentMethodFilled, placeOrder]);

  const onRemoveOutOfStockItems = useCallback(
    async (cartItems: CartItemFragment[]) => {
      const promises = cartItems.map((ci) =>
        removeItemFromCart({
          cartItemId: ci.id
        })
      );

      try {
        await Promise.all(promises);
        const checkoutId = toGidString('Checkout', query.checkoutId as string);
        await updateCheckout({
          checkoutId
        });
        setOutOfStockCartItems([]);
      } catch (error) {
        console.error(error);
        toast.error('Error removing items from cart.');
      }
    },
    [removeItemFromCart]
  );

  if (loading) {
    return (
      <Center height="100%">
        <Spinner size="5rem" colorScheme="primary" />
      </Center>
    );
  }

  // if (errors) {
  //   const outOfStockCartItems = errors
  //     .filter((e) => e.__typename === 'OutOfStockError')
  //     .map((e) => e as OutOfStockError);
  //
  //   return (
  //     <>
  //       <CartItemsOutOfStockAlert
  //         isOpen={Boolean(outOfStockCartItems.length)}
  //         cartItems={outOfStockCartItems}
  //         onClose={back}
  //         onRemove={onRemoveOutOfStockItems}
  //       />
  //       <Center height="100%">
  //         <Heading5 color="primary.500">Error updating checkout.</Heading5>
  //       </Center>
  //     </>
  //   );
  // }

  if (!checkout) {
    return (
      <Center height="100%">
        <Heading5 color="primary.500">Checkout not found.</Heading5>
      </Center>
    );
  }

  const checkoutLineItems = checkout?.checkoutLineItems?.edges?.map((e) => e.node) ?? [];
  const checkoutShipments = checkout?.checkoutShipments?.edges?.map((e) => e.node) ?? [];

  return (
    <>
      <CartItemsOutOfStockAlert
        isOpen={Boolean(outOfStockCartItems.length)}
        cartItems={outOfStockCartItems}
        onClose={() => setOutOfStockCartItems([])}
        onRemove={onRemoveOutOfStockItems}
      />
      <VStack p="1rem" spacing="1.5rem" bg="gray.50" pb="8rem">
        {placingOrder && (
          <Center
            position="fixed"
            zIndex={100}
            backgroundColor="rgba(0, 0, 0, 0.6)"
            height="100%"
            width="100%"
            top="0"
            left="0"
            bottom="0"
            right="0"
          >
            <VStack alignItems="center" spacing="2rem">
              <Spinner size="6rem" color="white" />
              <Paragraph color="white">Placing order...</Paragraph>
            </VStack>
          </Center>
        )}
        <PaymentErrorAlert
          isOpen={errorOpen}
          cancelOrder={Boolean(order)}
          onClose={() => {
            setErrorOpen(false);
            setPaymentErrorCode(null);
            setCardDeclineCode(null);
          }}
          onCancel={async () => {
            if (order) {
              await cancelOrder({
                orderId: order.id
              });
            }
          }}
          onChangeCard={() => setSelectPaymentMethodOpen(true)}
          errorCode={paymentErrorCode}
          declineCode={cardDeclineCode}
        />
        <CheckoutSummaryCard
          itemCount={checkoutLineItems.length}
          subtotal={checkout?.subtotal}
          total={checkout?.total}
          shippingTotal={checkout?.shippingCustomerAddressId ? checkout?.shippingTotal : null}
          salesTaxTotal={checkout?.shippingCustomerAddressId ? checkout?.salesTaxTotal : null}
        />
        <CustomerDetailsCard customer={customer} onClick={() => setEditCustomerDetails(true)} />
        {Boolean(
          checkout?.checkoutShipments?.edges?.[0]?.node?.selectedCheckoutShippingRate?.shippingMethod?.shippingRate
            ?.__typename !== 'PickupShippingRate'
        ) && (
          <CheckoutSection title="Shipping">
            <ShippingAddressCard
              shippingAddress={checkout?.shippingCustomerAddress?.address}
              onClick={() => setSelectShippingAddressOpen(true)}
            />
          </CheckoutSection>
        )}
        <CheckoutSection title="Payment">
          <PaymentMethodCard
            billingAddress={checkout?.billingCustomerAddress?.address}
            paymentMethod={checkout?.customerPaymentMethod}
            onBillingAddress={() => setSelectBillingAddressOpen(true)}
            onPaymentMethod={() => setSelectPaymentMethodOpen(true)}
          />
        </CheckoutSection>
        <CheckoutSection title="Support">
          <VStack bg="white" py="1rem" px="1.5rem" spacing="0.75rem" borderRadius="md" boxShadow="md">
            <Paragraph bold>Have any questions?</Paragraph>
            <Paragraph bold>Please contact support:</Paragraph>
            <Paragraph>
              Email:{' '}
              <a href="mailto:support@jatango.com" style={{ color: theme.colors.primary[500] }}>
                support@jatango.com
              </a>{' '}
            </Paragraph>
            <Paragraph>
              Phone:{' '}
              <a style={{ color: theme.colors.primary[500] }} href="tel:+14405545304">
                (440) 554-5304
              </a>
            </Paragraph>
            <Paragraph>
              Facebook Messenger:{' '}
              <a style={{ color: theme.colors.primary[500] }} href="https://m.me/JatangoLive">
                @JatangoLive
              </a>
            </Paragraph>
          </VStack>
        </CheckoutSection>
        <CheckoutSection title="Shipments">
          {checkoutShipments.map((shipment) => (
            <ShipmentCard
              key={shipment.id}
              checkoutShipment={shipment}
              onSelectCheckoutShipmentShippingRate={(checkoutShipment, checkoutShippingRate) =>
                selectCheckoutShipmentShippingRate({
                  checkoutId: checkoutShipment.checkoutId,
                  checkoutShipmentId: checkoutShipment.id,
                  checkoutShippingRateId: checkoutShippingRate.id
                })
              }
            />
          ))}
        </CheckoutSection>
        {Boolean(checkout && !loadingCustomer) && (
          <>
            <SelectCustomerAddressSheet
              customerId={checkout!.customerId}
              customerAddresses={customerAddresses}
              selectedCustomerAddressId={checkout?.shippingCustomerAddressId}
              isOpen={selectShippingAddressOpen}
              onClose={() => setSelectShippingAddressOpen(false)}
              onSelectCustomerAddress={(customerAddress) =>
                updateCheckout({
                  checkoutId: checkout?.id!,
                  shippingCustomerAddressId: customerAddress.id,
                  billingCustomerAddressId: checkout?.billingCustomerAddressId ? null : customerAddress.id
                })
              }
            />
            <SelectCustomerAddressSheet
              customerId={checkout!.customerId}
              customerAddresses={customerAddresses}
              selectedCustomerAddressId={checkout?.billingCustomerAddressId}
              isOpen={selectBillingAddressOpen}
              onClose={() => setSelectBillingAddressOpen(false)}
              onSelectCustomerAddress={(customerAddress) =>
                updateCheckout({
                  checkoutId: checkout?.id!,
                  billingCustomerAddressId: customerAddress.id
                })
              }
            />
          </>
        )}
        {!loadingCustomer && (
          <>
            <CustomerDetailsSheet
              isOpen={editCustomerDetails}
              onClose={() => setEditCustomerDetails(false)}
              customer={customer}
            />
            <SelectCustomerPaymentMethodSheet
              customerId={checkout!.customerId}
              customerPaymentMethods={customerPaymentMethods}
              selectedCustomerPaymentMethodId={checkout?.customerPaymentMethodId}
              isOpen={selectPaymentMethodOpen}
              onClose={() => setSelectPaymentMethodOpen(false)}
              onSelectCustomerPaymentMethod={onSelectCustomerPaymentMethod}
            />
          </>
        )}
        {!placingOrder && (
          <Button
            position="fixed"
            bottom="3.5rem"
            left="1rem"
            right="1rem"
            width="calc(100% - 2rem)"
            borderRadius="2rem"
            buttonSize="lg"
            colorScheme="primary"
            variant="solid"
            boxShadow="lg"
            isLoading={selectingShippingRate}
            onPress={onPressButton}
          >
            {buttonPrompt}
          </Button>
        )}
      </VStack>
    </>
  );
};

CheckoutPage.layout = (props) => {
  const { back } = useRouter();
  return (
    <ShopLayout hasPrevious previousTitle="Back" title="Checkout" lockBodyScroll={false} onBack={back} {...props} />
  );
};

export default CheckoutPage;

export const getServerSideProps = withPageAuthRequired({
  getServerSideProps: async (context) => {
    let ipAddress = context.req.headers['x-real-ip'] ?? context.req.connection.remoteAddress;

    if (ipAddress === '::1') ipAddress = '127.0.0.1';

    const result = await withQueries(viewerQuery, viewerCustomer)(context);

    return {
      props: {
        ipAddress,
        ...(result as any).props
      }
    };
  }
});
