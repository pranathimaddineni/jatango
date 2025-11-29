import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0';
import useSound from 'use-sound';
import {
  CartItem,
  fbCommentsSessionByShowSlugQuery,
  Show,
  showBySlugQuery,
  useShopBySlug,
  useShowBySlug,
  useViewer,
  useViewerCartItemsByShopSlug,
  viewerCartItemsByShopSlugQuery
} from '@/api';
import Image from 'next/image';
import CartAnimationGif from '@/img/cart_animation_new2.gif';

import EmptyStreet from '@/img/empty-street.svg';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import ProductCards from '@/componentsV2/cards/ProductCards';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import ShoppingCartIcon from '@/img/shopping-cart-icon.svg';
import { withQueries, withSession } from '@/ssr';
import { colors } from '@/theme/colors';
import IconButton from '../../../../../componentsV2/buttons/IconButtons/IconButton';
import UserIcon from '@/img/user-default.svg';
import { useAuth, useSplitScreen } from '@/lib';
import ContainedButton from '../../../../../componentsV2/buttons/ContainedButton';
import { useEffect, useState } from 'react';
import RoutingLoaderLayout from '../../../../../layouts/RoutingLoaderLayout';

const theme = createTheme({});

const ShowPage = () => {
  const [newItemInCart, setNewItemInCart] = useState(false);
  const [cartButtonClicked, setCartButtonClicked] = useState(false);
  const isSplitScreen = useSplitScreen();


  const { query, push, asPath } = useRouter();
  const { user } = useUser();
  const { viewer } = useViewer();
  const [playChime] = useSound('/sounds/ding.mp3');
  const { isLoggedIn, login } = useAuth();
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
  const { cartItems, refetch } = useViewerCartItemsByShopSlug(
    show?.shop?.slug! as string,
    !Boolean(user) || !Boolean(show)
  );

  const cartItemsCount = cartItems.reduce((prev, cartItem) => prev + cartItem.quantity, 0);

  const playCartAnimation = () => {
    setTimeout(() => {
      setNewItemInCart(false);
    }, 2000);
  };

  useEffect(() => {
    if (newItemInCart) {
      playCartAnimation();
    }
  }, [newItemInCart]);

  let content;

  if (cards.length === 0) {
    content = (
      <Box>
        <Stack height="100vh" alignItems="center" justifyContent="center">
          <Box display="flex" justifyContent="center">
            <EmptyStreet />
          </Box>
          <Heading size="lg" color={colorTokens.textPrimary} textAlign="center" marginTop="12px">
            No Products
          </Heading>
          <Paragraph size="lg" textAlign="center">
            The seller hasn't added any products to this show yet. <br /> Please check again later.
          </Paragraph>
        </Stack>
      </Box>
    );
  } else
    content = (
      <ProductCards
        isLoggedIn={isLoggedIn}
        setNewItemInCart={setNewItemInCart}
        featuredCard={featuredCard}
        cards={cards}
        fetchMoreCards={fetchMoreCards}
        hasMoreCards={hasMoreCards}
        fetchingMoreCards={fetchingMoreCards}
        show={show as Show}
        cartItems={cartItems as CartItem[]}
      />
    );

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout isSplitScreen={isSplitScreen}>
        <FixedHeader width="100%">
          <Stack p="0 8px" width="100%" direction="row" justifyContent="space-between" alignItems="center">
            <Heading size="lg" color={colorTokens.textPrimary}>
              {show?.name}
            </Heading>
            {isLoggedIn ? (
              <Stack direction="row" alignItems="center">
                <IconButton size="large" onClick={() => push('/account')}>
                  <UserIcon />
                </IconButton>
                <Box position="relative">
                  {cartItemsCount > 0 && !cartButtonClicked && (
                    <ProductCount>
                      <Paragraph size="xs" fontWeight="bold" color={colors.white}>
                        {cartItemsCount}
                      </Paragraph>
                    </ProductCount>
                  )}
                  {newItemInCart ? (
                    <Image src={CartAnimationGif.src} alt="cart animation" width={56} height={52} />
                  ) : (
                    <IconButton
                      size="large"
                      loading={cartButtonClicked}
                      onClick={() => {
                        setCartButtonClicked(true);
                        push(`/live/${query.shopSlug}/${query.showSlug}/v2/cart`);
                      }}
                    >
                      <CartIcon />
                    </IconButton>
                  )}
                </Box>
              </Stack>
            ) : (
              <Stack>
                <ContainedButton size="medium" onClick={() => login(`/live/${query.shopSlug}/${query.showSlug}/v2`)}>
                  Log In
                </ContainedButton>
              </Stack>
            )}
          </Stack>
        </FixedHeader>
        <Stack>
          <Box>{content}</Box>
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};
export default ShowPage;

export const getServerSideProps = withSession(
  withQueries(showBySlugQuery, viewerCartItemsByShopSlugQuery, fbCommentsSessionByShowSlugQuery)
);

const FixedHeader = styled(Box)(() => ({
  position: 'fixed',
  top: '0',
  height: '56px',
  width: '100%',
  backgroundColor: colors.white,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  zIndex: '1000',

  // [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
  //   position: 'static'
  // }
}));

const CartIcon = styled(ShoppingCartIcon)(() => ({
  height: '24px',
  width: '24px'
}));

const ProductCount = styled(Box)(() => ({
  height: '20px',
  width: '20px',
  borderRadius: '16px',
  position: 'absolute',
  right: '0',
  top: '4px',
  backgroundColor: colors.orange600,

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}));
