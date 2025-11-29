import React, { useCallback, useEffect, useState } from 'react';
import { Body1, Box, Center, Heading5, Spinner, VStack } from '@jatango/design';
import { Page } from '@/lib';
import { useRouter } from 'next/router';
import {
  useRemoveItemFromCart,
  useUpdateCartItem,
  useViewerCartItemsByShopSlug,
  useViewerCheckoutsByShopSlug,
  getId,
  useCreateCheckoutFromCart,
  toGidString,
  CartItemFragment,
  useShow,
  showQuery,
  useViewer,
  useShopBySlug,
  useCartItemsSubscriptions,
  useAddCartItemCustomization,
  useUpdateCartItemCustomization
} from '@/api';
import CartItem from '@/components/cart/CartItem';
import ShopLayout from '@/layouts/ShopLayout';
import CartCheckoutButton from '@/components/cart/CartCheckoutButton';
import { toast } from 'react-toastify';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { datadogRum } from '@datadog/browser-rum';
import CartItemsOutOfStockAlert from '@/components/cart/modals/CartItemsOutOfStockAlert';
import EmptyCart from '@/img/empty-cart.svg';
import { withQueries } from '@/ssr';
import CustomizationsSheet, { CustomizationsData } from '@/components/cart/modals/CustomizationsSheet';

const CartPage: Page = () => {
  const { query, push } = useRouter();
  const { show } = useShow(toGidString('Show', query.showId as string), !Boolean(query.showId));
  const { cartItems, loading } = useViewerCartItemsByShopSlug(
    show?.shop?.slug || (query.shopSlug as string),
    !Boolean(query.shopSlug),
    true
  );
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();
  const [createCheckout] = useCreateCheckoutFromCart();
  const [addCartItemCustomization] = useAddCartItemCustomization();
  const [updateCartItemCustomization] = useUpdateCartItemCustomization();
  const { refetch: refetchCheckouts, loading: loadingCheckouts } = useViewerCheckoutsByShopSlug(
    query.shopSlug as string,
    !Boolean(query.shopSlug)
  );
  const { viewer } = useViewer();
  const { shop } = useShopBySlug(query.shopSlug as string);
  // Subscribe to updated cart items
  useCartItemsSubscriptions(
    query.shopSlug as string,
    shop?.id!,
    viewer?.id!,
    cartItems[0]?.cartId,
    !Boolean(shop) || !Boolean(viewer)
  );
  const [loadingCheckout, setLoadingCheckout] = useState<boolean>(false);
  const [outOfStockCartItems, setOutOfStockCartItems] = useState<CartItemFragment[]>([]);
  const [customizeCartItems, setCustomizeCartItems] = useState<CartItemFragment[]>([]);
  const [showCustomize, setShowCustomize] = useState<boolean>(false);

  const total = cartItems.reduce((prev, cartItem) => {
    return prev + parseFloat(cartItem.variant?.prices?.price ?? '0') * cartItem.quantity;
  }, 0.0);

  // console.log(cartItems);

  const pushCheckout = useCallback(
    async (checkoutId: string, skipUpdate?: boolean) => {
      const id = getId(checkoutId);
      await push(
        {
          pathname: '/checkout/[checkoutId]',
          query: {
            checkoutId: id,
            skipUpdate,
            showId: query.showId
          }
        },
        `/checkout/${id}${query.showId ? `?showId=${query.showId}` : ''}`,
        {
          shallow: true
        }
      );
    },
    [push, query]
  );

  useEffect(() => {
    const customize: CartItemFragment[] = cartItems.filter(
      (ci) =>
        !Boolean(ci.customizations?.nodes?.length) &&
        ci.variant.optionValues?.nodes?.find((ov) => ov!.__typename === 'CustomizationOptionValue')
    );
    setCustomizeCartItems(customize);
  }, [cartItems]);

  const onCheckout = useCallback(async () => {
    setLoadingCheckout(true);
    const { checkouts } = await refetchCheckouts();
    const checkout = checkouts.find((c) => c.total?.amount != '0.00') ?? null;
    const checkoutId = checkout?.id;

    if (checkoutId) {
      datadogRum.addAction('update_checkout', {
        checkoutId,
        checkout,
        total,
        cartItems
      });

      await pushCheckout(checkoutId);
    } else {
      datadogRum.addAction('create_checkout', {
        total,
        cartItems
      });
      try {
        const { checkout: createdCheckout, errors } = await createCheckout({
          cartId: cartItems[0].cartId
        });

        if (errors) {
          setLoadingCheckout(false);
          console.error(errors);

          // const outOfStockCartItems = errors
          //   .filter((e) => e.__typename === 'OutOfStockError'
          //
          // setOutOfStockCartItems(outOfStockCartItems);
          setLoadingCheckout(false);
        }

        if (createdCheckout) {
          await pushCheckout(createdCheckout.id, true);
        }
      } catch (error) {
        console.error(error);
        toast.error('Error checking out, please try again later.');
        setLoadingCheckout(false);
      }
    }
  }, [cartItems, refetchCheckouts, customizeCartItems]);

  const onSaveCustomizations = useCallback(
    async (data: CustomizationsData) => {
      const promises = [];
      for (const cartItem of data.cartItems) {
        for (const item of cartItem.items) {
          for (const customization of item.customizations) {
            const actualCartItem = cartItems.find((ci) => ci.id === cartItem.cartItemId);
            if (
              actualCartItem?.customizations?.nodes?.find(
                (c) => c.customizationOptionId === customization.optionId && c.index === item.index
              )
            ) {
              promises.push(
                updateCartItemCustomization({
                  cartItemId: cartItem.cartItemId,
                  customizationOptionId: customization.optionId,
                  index: item.index,
                  value: customization.value
                })
              );
            } else {
              promises.push(
                addCartItemCustomization({
                  cartItemId: cartItem.cartItemId,
                  customizationOptionId: customization.optionId,
                  index: item.index,
                  value: customization.value
                })
              );
            }
          }
        }
      }

      await Promise.all(promises);
      setShowCustomize(false);
      setCustomizeCartItems([]);
    },
    [cartItems]
  );

  const onRemoveOutOfStockItems = useCallback(
    async (cartItems: CartItemFragment[]) => {
      const promises = cartItems.map((ci) =>
        removeItemFromCart({
          cartItemId: ci.id
        })
      );

      try {
        await Promise.all(promises);
        await onCheckout();
      } catch (error) {
        console.error(error);
        toast.error('Error removing items from cart.');
      } finally {
        setOutOfStockCartItems([]);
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

  let content;
  if (cartItems.length === 0) {
    if (query.comments) {
      content = (
        <Center height="100%" width="100%">
          <VStack spacing="2rem" p="2rem" alignItems="center" pb="6rem">
            <Box>
              <EmptyCart />
            </Box>
            <VStack spacing="1.5rem" maxWidth="20rem">
              <Heading5 textAlign="center" color="primary.500">
                You&apos;re Logged In!
              </Heading5>
              <Body1 color="gray.800" textAlign="center">
                You can now add items to your cart just by commenting their J number.
              </Body1>
              <Body1 color="gray.800" textAlign="center">
                If you want to add a product with the number J4 to your cart, just comment &quot;
                <Box as="span" color="primary.500">
                  J4
                </Box>
                &quot; on the Facebook live.
              </Body1>
              <Body1 color="gray.800" textAlign="center">
                If a product is offered in multiple styles, just add the color and size, for example: &quot;
                <Box as="span" color="primary.500">
                  J4 Red S
                </Box>
                &quot; will add the product J4 to your cart in red and small.
              </Body1>
            </VStack>
          </VStack>
        </Center>
      );
    } else {
      content = (
        <Center height="100%" width="100%">
          <VStack spacing="2rem" p="2rem" alignItems="center" pb="6rem">
            <Box>
              <EmptyCart />
            </Box>
            <VStack spacing="0.5rem">
              <Heading5 textAlign="center" color="primary.500">
                Empty Cart
              </Heading5>
              <Body1 textAlign="center" color="gray.800">
                It looks like your cart is empty, get started by adding some items to your cart.
              </Body1>
            </VStack>
          </VStack>
        </Center>
      );
    }
  } else {
    content = (
      <VStack p="0.5rem" pb="6rem">
        {cartItems.map((cartItem) => (
          <CartItem
            key={cartItem.id}
            cartItem={cartItem}
            onPress={async () => {
              const productId = getId(cartItem.variant.productId);
              const variantId = getId(cartItem.variantId);
              await push(`/live/${query.shopSlug}/${show?.slug}/${productId}?variantId=${variantId}`);
            }}
            onCustomize={() => {
              setCustomizeCartItems([cartItem]);
              setShowCustomize(true);
            }}
            onChangeQuantity={async (quantity) => {
              if (quantity === 0) {
                datadogRum.addAction('remove_from_cart', {
                  cartItemId: cartItem.id,
                  cartId: cartItem.cartId,
                  variantId: cartItem.variantId,
                  showId: query.showId ? toGidString('Show', query.showId as string) : undefined
                });
                await removeItemFromCart({
                  cartItemId: cartItem.id
                });
              } else {
                datadogRum.addAction('change_item_quantity', {
                  cartItemId: cartItem.id,
                  cartId: cartItem.cartId,
                  variantId: cartItem.variantId,
                  showId: query.showId ? toGidString('Show', query.showId as string) : undefined,
                  quantity
                });
                await updateCartItem({
                  cartItemId: cartItem.id,
                  quantity: quantity
                });
              }
            }}
          />
        ))}
        <CustomizationsSheet
          cartItems={customizeCartItems}
          isOpen={showCustomize}
          onClose={() => {
            setShowCustomize(false);
          }}
          onSave={onSaveCustomizations}
        />
        <CartCheckoutButton
          total={total}
          isLoading={loadingCheckouts || loadingCheckout}
          customize={Boolean(customizeCartItems.length)}
          onCheckout={() => (customizeCartItems.length ? setShowCustomize(true) : onCheckout())}
        />
      </VStack>
    );
  }

  return (
    <>
      <CartItemsOutOfStockAlert
        isOpen={Boolean(outOfStockCartItems.length)}
        cartItems={outOfStockCartItems}
        onClose={() => setOutOfStockCartItems([])}
        onRemove={onRemoveOutOfStockItems}
      />
      {content}
    </>
  );
};

CartPage.layout = (props) => {
  const { replace, query } = useRouter();
  const { show } = useShow(toGidString('Show', query.showId as string), !Boolean(query.showId));
  return (
    <ShopLayout
      previousTitle="Back to show"
      hasPrevious
      onBack={() => replace(`/live/${query.shopSlug}/${show?.slug}`)}
      lockBodyScroll={false}
      {...props}
    />
  );
};

export default CartPage;

export const getServerSideProps = withPageAuthRequired({
  getServerSideProps: withQueries(showQuery)
});
