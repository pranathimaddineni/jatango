import React, { useCallback, useState } from 'react';
import { Page } from '@/lib';
import ShopLayout from '@/layouts/ShopLayout';
import { useRouter } from 'next/router';
import {
  AddVariantToCartError,
  CartItemFragment,
  fbCommentsSessionByShowSlugQuery,
  getId,
  showBySlugQuery,
  ShowCardFragment,
  useAddVariantToCart,
  useCartItemsSubscriptions,
  useFbCommentsSessionByShow,
  useRemoveItemFromCart,
  useShopBySlug,
  useShowBySlug,
  useUpdateCartItem,
  useViewer,
  useViewerCartItemsByShopSlug,
  viewerCartItemsByShopSlugQuery
} from '@/api';
import { withQueries, withSession } from '@/ssr';
import ShowCardList from '@/components/shows/ShowCardList';
import CartButton from '@/components/shows/buttons/CartButton';
import {
  Box,
  Button,
  Center,
  Heading5,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Paragraph,
  VStack
} from '@jatango/design';
import { useUser } from '@auth0/nextjs-auth0';
import { toast } from 'react-toastify';
import useSound from 'use-sound';
import { AutoSizer } from 'react-virtualized';
import EmptyStreet from '@/img/empty-street.svg';
import LoginForm from '@/components/LoginForm';
import { datadogRum } from '@datadog/browser-rum';
import AddToCartErrorAlert from '@/components/shows/modals/AddToCartErrorAlert';

const ShowPage: Page = () => {
  const { query, push, asPath } = useRouter();
  const { user } = useUser();
  const [playChime] = useSound('/sounds/ding.mp3');

  const { show, cards, featuredCard, fetchMoreCards, hasMoreCards, fetchingMoreCards } = useShowBySlug(
    query.shopSlug as string,
    query.showSlug as string,
    {
      onProductQuantityChange(_, previous, next) {
        if (next.available < previous.available) {
          playChime();
        }
      }
    }
  );
  const { fbCommentsSession } = useFbCommentsSessionByShow({ showId: show?.id!, skip: !Boolean(show) });
  const [addVariantToCart] = useAddVariantToCart();
  const [addingToCartIds, setAddingToCartIds] = useState<string[]>([]);
  const [updatingQuantityIds, setUpdatingQuantityIds] = useState<string[]>([]);
  const { cartItems } = useViewerCartItemsByShopSlug(show?.shop?.slug! as string, !Boolean(user) || !Boolean(show));
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [addToCartError, setAddToCartError] = useState<AddVariantToCartError | null>(null);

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

  const cartItemsCount = cartItems.reduce((prev, cartItem) => prev + cartItem.quantity, 0);

  const onAddToCart = useCallback(
    async (card: ShowCardFragment, quantity: number) => {
      if (user) {
        datadogRum.addAction('add_to_cart', {
          variantId: card.variantId,
          showId: show?.id,
          quantity
        });
        setAddingToCartIds([...addingToCartIds, card.id]);
        try {
          const { errors } = await addVariantToCart({ variantId: card.variant!.id, showId: show!.id, quantity });
          if (!errors) {
            toast('Added to cart!', { type: 'success' });
          } else {
            setAddToCartError(errors[0] as any);
          }
        } catch (error) {
          console.error(error);
          toast.error('System error, please try again later.');
        } finally {
          setAddingToCartIds(addingToCartIds.filter((id) => id !== card.id));
        }
      } else {
        setLoginModalOpen(true);
      }
    },
    [addingToCartIds, addVariantToCart]
  );

  const onUpdateQuantity = useCallback(
    async (card: ShowCardFragment, cartItem: CartItemFragment, quantity: number) => {
      setUpdatingQuantityIds([...updatingQuantityIds, cartItem.id]);
      try {
        if (quantity === 0) {
          datadogRum.addAction('remove_from_cart', {
            cartItemId: cartItem.id,
            cartId: cartItem.cartId,
            variantId: cartItem.variantId,
            showId: show?.id
          });
          await removeItemFromCart({
            cartItemId: cartItem.id
          });
        } else {
          datadogRum.addAction('change_item_quantity', {
            cartItemId: cartItem.id,
            cartId: cartItem.cartId,
            variantId: cartItem.variantId,
            showId: show?.id,
            quantity
          });
          await updateCartItem({
            cartItemId: cartItem.id,
            quantity: quantity
          });
        }
      } catch (error) {
        console.error(error);
        toast.error('Error updating quantity.');
      } finally {
        updatingQuantityIds.filter((id) => id !== card.id);
      }
    },
    [updatingQuantityIds, updateCartItem, removeItemFromCart]
  );

  let content;

  if (cards.length === 0) {
    content = (
      <Center height="100%" width="100%" pb="8rem">
        <VStack spacing="2rem" p="2rem" alignItems="center">
          <Box>
            <EmptyStreet />
          </Box>
          <VStack>
            <Heading5 textAlign="center" color="primary.500">
              No Products
            </Heading5>
            <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
              The seller hasn&apos;t added any products to this show yet. <br /> Please check again later.
            </Paragraph>
          </VStack>
        </VStack>
      </Center>
    );
  } else {
    content = (
      <AutoSizer>
        {({ height, width }) => (
          <ShowCardList
            showNumbers={Boolean(process.env.NEXT_PUBLIC_ENABLE_JCOMMENTS)}
            isLive={Boolean(fbCommentsSession)}
            height={height}
            width={width}
            show={show}
            cards={cards}
            shopSlug={query.shopSlug as string}
            featuredCard={featuredCard}
            fetchMoreCards={fetchMoreCards}
            hasMoreCards={hasMoreCards}
            fetchingMoreCards={fetchingMoreCards}
            isGuest={!Boolean(user)}
            cartItems={cartItems}
            addingToCartIds={addingToCartIds}
            updatingQuantityIds={updatingQuantityIds}
            onAddToCart={onAddToCart}
            onChangeQuantity={onUpdateQuantity}
            onOpenCard={async (card) => {
              datadogRum.addAction('view_product', {
                variant: card.variant,
                showId: show?.id
              });
              const productId = getId(card.variant.productId);
              const variantId = getId(card.variantId);
              await push(`/live/${query.shopSlug}/${query.showSlug}/${productId}?variantId=${variantId}`);
            }}
          />
        )}
      </AutoSizer>
    );
  }

  return (
    <Box position="relative" height="100%" width="100%">
      <AddToCartErrorAlert
        error={addToCartError}
        isOpen={Boolean(addToCartError)}
        onClose={() => setAddToCartError(null)}
      />
      <Modal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)}>
        <ModalOverlay />
        <ModalContent maxWidth="25rem">
          <ModalBody display="flex" flexDirection="column" p="2rem">
            <LoginForm width="100%" returnTo={asPath} />
            <Button width="100%" mt="2rem" borderRadius="lg" variant="ghost" onPress={() => setLoginModalOpen(false)}>
              Cancel
            </Button>
          </ModalBody>
        </ModalContent>
      </Modal>
      {content}
      {cartItemsCount > 0 && (
        <CartButton
          position="fixed"
          bottom="4rem"
          left="1rem"
          isLoading={Boolean(addingToCartIds.length)}
          count={cartItemsCount}
          zIndex={10000}
          onPress={async () => {
            datadogRum.addAction('view_cart', { showId: show?.id, shopSlug: query.shopSlug });
            const showId = getId(show!.id);
            await push(
              {
                pathname: '/[shopSlug]/cart',
                query: {
                  showId
                }
              },
              `/${query.shopSlug}/cart?showId=${showId}`,
              {
                shallow: true
              }
            );
          }}
        />
      )}
    </Box>
  );
};

ShowPage.layout = (props) => <ShopLayout lockBodyScroll {...props} />;

export default ShowPage;

export const getServerSideProps = withSession(
  withQueries(showBySlugQuery, viewerCartItemsByShopSlugQuery, fbCommentsSessionByShowSlugQuery)
);
