import React, { FC, useEffect, useRef, useState } from 'react';
import Stack from '@mui/material/Stack';
import { CartItemFragment, FeaturedShowCardFragment } from '@/api';
import CartItemCard from './CartItemCard';
import MultiItemSlider from '../../slider/MultiItemSlider';
import Box from '@mui/material/Box';

interface CartItemCards {
  featuredCard?: FeaturedShowCardFragment;
  cards?: CartItemFragment[];
  fetchMoreCards?: () => Promise<any>;
  hasMoreCards?: boolean;
  fetchingMoreCards?: boolean;
}

const CartItemCards: FC<CartItemCards> = ({
  featuredCard,
  cards = [],
  hasMoreCards,
  fetchingMoreCards,
  fetchMoreCards
}) => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [width, setWidth] = useState<number>(0);
  const lastOrderRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isFacebookBrowser, setIsFacebookBrowser] = useState(false);


  const checkFacebookBrowser = () => {
    const userAgent = navigator.userAgent || navigator.vendor;
    if (userAgent.includes('FBAN') || userAgent.includes('FBAV')) {
      setIsFacebookBrowser(true);
    }
  };

  useEffect(() => {
    checkFacebookBrowser();
  }, []);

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

  return (
    <>
      <Stack>
        {isFacebookBrowser ? (
          <MultiItemSlider slidesToShow={2} slidesToScroll={1} gap={16} padding={16}>
            {cards.map((card, index) => (
              <CartItemCard key={index} card={card} isSplitScreen={isFacebookBrowser} />
            ))}
            <Box width="16px" />
          </MultiItemSlider>
        ) : (
          <Stack gap="16px" padding="16px">
            {cards.map((card, index) => (
                <CartItemCard key={index} card={card} />
            ))}
          </Stack>
        )}
      </Stack>
    </>
  );
};

export default CartItemCards;
