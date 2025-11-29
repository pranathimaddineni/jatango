import React, { FC, useCallback, useState } from 'react';
import { Body1, Button, HStack, VStack, Spinner, VStackProps } from '@jatango/design';
import ProductOptionsSelect from '@/components/products/ProductOptionsSelect';
import { AddToCart } from '@jatango/icons';
import {
  AddVariantToCartError,
  ProductDetailsFragment,
  toGidString,
  useAddVariantToCart,
  useInventoryItemQuantity,
  useRemoveItemFromCart,
  useUpdateCartItem,
  useViewerCartItemsByShopSlug
} from '@/api';
import { datadogRum } from '@datadog/browser-rum';
import { toast } from 'react-toastify';
import AddToCartErrorAlert from '@/components/shows/modals/AddToCartErrorAlert';
import CartItemQuantity from '@/components/cart/CartItemQuantity';

export type ProductAddToCartProps = VStackProps & {
  product: ProductDetailsFragment;
  shopSlug?: string;
  showId?: string;
  isGuest?: boolean;
  login?: () => void;
  selectedVariantId?: string | null;
  defaultVariantId?: string | null;
  onSelectVariant?: (variantId: string | null) => void;
  onAddToCart?: () => void;
};

const ProductAddToCart: FC<ProductAddToCartProps> = ({
  product,
  shopSlug,
  showId,
  isGuest,
  login,
  selectedVariantId,
  defaultVariantId,
  onSelectVariant,
  onAddToCart,
  ...props
}) => {
  const [quantityToAdd, setQuantityToAdd] = useState<number>(1);
  const { cartItems } = useViewerCartItemsByShopSlug(shopSlug!, !Boolean(shopSlug));
  const [addingToCart, setAddingToCart] = useState<boolean>(false);
  const [addVariantToCart] = useAddVariantToCart();
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();

  const productCartItems =
    cartItems.filter((ci) => product?.variants?.nodes?.find((v) => v!.id === ci.variantId)) ?? [];
  const [addToCartError, setAddToCartError] = useState<AddVariantToCartError | null>(null);
  const selectedVariant = product?.variants?.nodes?.find((v) => v!.id === selectedVariantId);

  const { quantity, loading: loadingInventoryItemStock } = useInventoryItemQuantity(
    selectedVariant?.inventoryItem?.id!,
    !Boolean(selectedVariant?.inventoryItem?.id)
  );

  const reserved = quantity?.reserved ?? 0;
  const available = quantity?.available ?? 0;

  let availableColor = 'green.700';

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  const addToCart = useCallback(
    async (variantId: string, quantity: number) => {
      setQuantityToAdd(1);
      if (!isGuest) {
        const cartItem = productCartItems.find((ci) => ci.variantId === variantId);
        if (cartItem) {
          try {
            datadogRum.addAction('change_item_quantity', {
              cartItemId: cartItem.id,
              showId: showId ? toGidString('Show', showId) : undefined,
              quantity
            });
            await updateCartItem({
              cartItemId: cartItem.id,
              quantity: cartItem.quantity + quantity
            });
          } catch (error) {
            console.error(error);
            toast('Error updating quantity.', { type: 'error' });
          }
        } else {
          try {
            setAddingToCart(true);
            datadogRum.addAction('add_to_cart', {
              variantId,
              showId: showId ? toGidString('Show', showId as string) : undefined,
              quantity
            });
            const { errors } = await addVariantToCart({
              variantId,
              showId: showId ? toGidString('Show', showId as string) : undefined,
              quantity
            });

            if (!errors) {
              toast('Added to cart!', { type: 'success' });
              onAddToCart?.();
            } else {
              setAddToCartError(errors[0] as any);
            }
          } catch (error) {
            console.error(error);
            toast('Unable to add to cart.', { type: 'error' });
          } finally {
            setAddingToCart(false);
          }
        }
      } else {
        login?.();
      }
    },
    [addVariantToCart, updateCartItem, removeItemFromCart, productCartItems, onAddToCart]
  );

  const maxQuantity = selectedVariant?.inventoryItem?.maxReservable
    ? selectedVariant?.inventoryItem?.maxReservable -
      (productCartItems.find((ci) => ci.variantId === selectedVariantId)?.quantity ?? 0)
    : undefined;

  const addToCartDisabled = !selectedVariantId || available === 0 || maxQuantity === 0;

  return (
    <VStack {...props}>
      <ProductOptionsSelect
        product={product}
        defaultVariantId={defaultVariantId ?? product!.defaultVariantId}
        selectedVariantId={selectedVariantId}
        onSelectVariant={onSelectVariant}
      />
      {selectedVariant && (
        <HStack px="1rem" alignItems="center">
          {!loadingInventoryItemStock ? (
            <Body1 bold color={availableColor}>
              {available !== 0 ? `${available} Left` : 'Out of stock'}
            </Body1>
          ) : (
            <Body1 bold color="primary.500">
              Checking stock
            </Body1>
          )}
          {Boolean(reserved) && (
            <Body1 bold color="primary.500">
              {reserved} Sold
            </Body1>
          )}
          {loadingInventoryItemStock && <Spinner color="primary.500" size="1rem" />}
        </HStack>
      )}
      <HStack px="1rem">
        <CartItemQuantity
          flex={1}
          isDisabled={addToCartDisabled}
          available={selectedVariant?.inventoryItem?.quantity?.available ?? 0}
          reserved={selectedVariant?.inventoryItem?.quantity?.reserved ?? 0}
          onChangeQuantity={setQuantityToAdd}
          quantity={quantityToAdd}
          maxQuantity={maxQuantity}
          disableRemove
        />
        <Button
          flex={1}
          colorScheme="primary"
          iconLeft={<AddToCart color="white" />}
          isDisabled={addToCartDisabled}
          isLoading={addingToCart}
          onPress={() => addToCart(selectedVariantId!, quantityToAdd)}
        >
          {isGuest ? 'Sign in to add to cart' : 'Add to cart'}
        </Button>
      </HStack>
      <AddToCartErrorAlert
        error={addToCartError}
        isOpen={Boolean(addToCartError)}
        onClose={() => setAddToCartError(null)}
      />
    </VStack>
  );
};

export default ProductAddToCart;
