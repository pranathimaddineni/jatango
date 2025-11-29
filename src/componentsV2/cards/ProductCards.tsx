import React, { Dispatch, FC, SetStateAction, useEffect, useRef, useState } from 'react';
import FeaturedProductCard from '@/componentsV2/cards/FeaturedProductCard';
import Box, { BoxProps } from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Overline } from '@/theme/text-variants';
import {
  CartItem,
  FeaturedShowCardFragment,
  getId,
  Show,
  ShowCardFragment,
  toGidString,
  useAddVariantToCart,
  VariantDetailsFragment
} from '@/api';
import { colors } from '../../theme/colors';
import { colorTokens } from '../../theme/color-tokens';
import { useRouter } from 'next/router';
import MultiItemSlider from '../slider/MultiItemSlider';
import ProductCard from './ProductCard';
import { SpliScreenBreakPoints } from '../../MetaData';
import { useSplitScreen } from '../../lib';

interface ProductCardProps {
  isLoggedIn?: boolean;
  featuredCard?: FeaturedShowCardFragment;
  cards?: ShowCardFragment[];
  fetchMoreCards?: () => Promise<any>;
  hasMoreCards?: boolean;
  fetchingMoreCards?: boolean;
  show: Show;
  cartItems: CartItem[];
  setNewItemInCart: Dispatch<SetStateAction<boolean>>;
}

const ProductCards: FC<ProductCardProps> = ({
  isLoggedIn = false,
  featuredCard,
  cards = [],
  hasMoreCards,
  fetchingMoreCards,
  show,
  cartItems,
  fetchMoreCards,
  setNewItemInCart
}) => {
  const previousCards = cards.filter((c) => c.id !== featuredCard?.id);
  const lastOrderRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const isSplitScreen = useSplitScreen();

  const { push, query } = useRouter();
  const [addVariantToCart] = useAddVariantToCart();

  const loadMoreRows = async () => {
    try {
      await fetchMoreCards?.();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadMoreRows();
  }, [currentPage]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const lastOrderEntry = entries[0];
        if (lastOrderEntry.isIntersecting && !fetchingMoreCards && hasMoreCards) {
          setCurrentPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 1 }
    );

    if (lastOrderRef.current) {
      observer.observe(lastOrderRef.current);
    }

    return () => {
      if (lastOrderRef.current) {
        observer.unobserve(lastOrderRef.current);
      }
    };
  }, [fetchingMoreCards, currentPage, hasMoreCards]);

  const handleAddToCart = async (e: Event, variant: VariantDetailsFragment, show: Show) => {
    e?.preventDefault();
    e?.stopPropagation();

    setNewItemInCart(true);

    setTimeout(async () => {
      const { cartItem, errors } = await addVariantToCart({
        variantId: variant?.id as string,
        showId: show?.id ? toGidString('Show', show?.id as string) : undefined,
        quantity: 1
      });

      if (!errors || cartItem) {
        return cartItem;
      }

      if (errors) {
        // Error handling here
        return errors;
      }
    }, 2000);
  };

  const previousCardsList = previousCards.map((card, index) => (
    <ProductCard
      number={card?.number}
      isLoggedIn={isLoggedIn}
      onAddToCart={handleAddToCart}
      isSplitScreen={isSplitScreen}
      key={index}
      variant={card?.variant}
      show={show}
      cartItems={cartItems}
      onClick={async () => {
        const productId = getId(card.variant.productId);

        let queryString = '';

        card?.variant?.optionValues?.nodes?.map((option, index) => {
          queryString += `${index > 0 ? '&' : ''}${option?.option?.name}=${option!.label}`;
        });

        await push(
          `/live/${query.shopSlug}/${
            query.showSlug
          }/v2/${productId}${`?number=${card?.number}&variantId=${card.variantId}&${queryString}`}`
        );
      }}
    />
  ));

  return (
    <>
      <FixedSection>
        <Box
          onClick={async () => {
            const productId = getId(featuredCard?.variant?.productId!);

            let queryString = '';

            featuredCard?.variant?.optionValues?.nodes?.map((option, index) => {
              queryString += `${index > 0 ? '&' : ''}${option?.option?.name}=${option!.label}`;
            });

            await push(
              `/live/${query.shopSlug}/${
                query.showSlug
              }/v2/${productId}${`?number=${featuredCard?.number}&variantId=${featuredCard?.variant?.id}&${queryString}`}`
            );
          }}
        >
          <FeaturedProductCard
            isLoggedIn={isLoggedIn}
            cartItems={cartItems}
            show={show}
            number={featuredCard?.number!}
            card={featuredCard!}
            onAddToCart={handleAddToCart}
            setNewItemInCart={setNewItemInCart}
          />
        </Box>
        <Stack
          direction="row"
          alignItems="center"
          p="4px 0 4px 16px"
          borderBottom={`1px solid ${colorTokens.borderSubtle}`}
        >
          <Overline size="xs" fontWeight="bold">
            PREVIOUSLY SHOWN
          </Overline>
        </Stack>
      </FixedSection>
      <CardsContainer isFacebookBrowser={isSplitScreen}>
        {isSplitScreen ? (
          <MultiItemSlider padding={16} gap={16} slidesToShow={3} slidesToScroll={1}>
            {previousCardsList}
            <Box width="16px" />
          </MultiItemSlider>
        ) : (
          <PreviousCardsGrid>{previousCardsList}</PreviousCardsGrid>
        )}
      </CardsContainer>
    </>
  );
};

export default ProductCards;

const CardsContainer = styled(Box)<BoxProps & { isFacebookBrowser: boolean }>(({ isFacebookBrowser }) => ({
  position: isFacebookBrowser ? 'fixed' : 'static',
  width: '100%',
  marginTop: isFacebookBrowser ? '0' : '243px',
  // padding: '8px 16px 0px 0px',
  top: '243px',

  [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
    marginTop: isFacebookBrowser ? '0' : '215px',
    top: '215px'
  },

  [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
    marginTop: isFacebookBrowser ? '0' : '198px',
    top: '198px'
  }
}));

const PreviousCardsGrid = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
  padding: '0px 16px'
}));

const FixedSection = styled(Box)(() => ({
  position: 'fixed',
  top: '56px',
  width: '100%',
  backgroundColor: colors.white,
  zIndex: '1000'
}));
