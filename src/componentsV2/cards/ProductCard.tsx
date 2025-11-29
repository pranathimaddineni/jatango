import React, { FC, useEffect, useState } from 'react';
import { Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colors } from '@/theme/colors';
import AddToCart from '@/img/add-to-cart.svg';
import { CartItem, Show, VariantDetailsFragment } from '@/api';
import OutlineIconButton from '../buttons/IconButtons/OutlineIconButton';
import ContainedIconButton from '../buttons/IconButtons/ContainedIconButton';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PlaceholderImage from '@/img/placeholder_square.png';
import Card from './Card';
import { SpliScreenBreakPoints } from '@/MetaData';
import CardNumberCard from './CardNumberCard';

export interface ProductCardProps {
  number?: number;
  isLoggedIn?: boolean;
  variant?: VariantDetailsFragment;
  show?: Show;
  cartItems?: CartItem[];
  onAddToCart?: (e: Event, variant: VariantDetailsFragment, show: Show) => any;
  isSplitScreen?: boolean;
  onClick?: () => {};
}

const ProductCard: FC<ProductCardProps> = ({
  number,
  isLoggedIn,
  variant,
  cartItems,
  isSplitScreen = false,
  onAddToCart,
  show,
  onClick
}) => {
  const name = variant?.product?.name;
  const price = variant?.prices?.price;
  const available = variant?.quantity?.available ?? 0;
  let image = variant?.product?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src;


  const [itemInCart, setItemInCart] = useState(false);
  const [availableColor, setAvailableColor] = useState(colorTokens.textSuccess);
  const [addingToCart, setAddingToCart] = useState(false);

  const checkIfItemInCart = (variantId: string) => {
    const isInCart = cartItems?.find((item) => item.variantId === variantId);
    setItemInCart(Boolean(isInCart));
  };

  useEffect(() => {
    checkIfItemInCart(variant?.id as string);
  }, [cartItems]);

  useEffect(() => {
    if (available <= 2) {
      setAvailableColor(colorTokens.textAlert);
    } else if (available <= 5) {
      setAvailableColor(colorTokens.textAccent);
    }
  }, [variant]);



  return (
    <Card onClick={() => onClick?.()}>
      <CardContent isSplitScreen={isSplitScreen} position="relative">
        <ProductImage src={image} isSplitScreen={isSplitScreen} />
        <CardNumberCard number={number!} />
        <ProductDetails gap="4px" flexGrow={1} isSplitScreen={isSplitScreen}>
          <Paragraph size="sm" fontWeight="bold">
            {name?.length! > 16 ? name?.slice(0, 16 - 3) + '...' : name}
          </Paragraph>
          <Stack direction="row" justifyContent="space-between">
            <PriceAndAvailabilityContainer isSplitScreen={isSplitScreen}>
              <Paragraph size="sm" fontWeight="bold">
                ${price}
              </Paragraph>
              <Paragraph size="2xs" fontWeight="bold" color={availableColor}>
                {available !== 0 ? (available > 100 ? '100+ Left' : `${available} Left`) : 'Out of stock'}
              </Paragraph>
            </PriceAndAvailabilityContainer>
            <Stack>
              {itemInCart ? (
                <OutlineIconButton>
                  <CheckIcon />
                </OutlineIconButton>
              ) : (
                <ContainedIconButton
                  disabled={!isLoggedIn}
                  size="small"
                  loading={addingToCart}
                  onClick={(e: Event) => {
                    setAddingToCart(true);
                    onAddToCart?.(e, variant!, show!).then((res: any) => {
                      if (res) {
                        setAddingToCart(false);
                      }
                    });
                  }}
                >
                  <AddToCart />
                </ContainedIconButton>
              )}
            </Stack>
          </Stack>
        </ProductDetails>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

const CardContent = styled(Stack)<ProductCardProps>(({ isSplitScreen }) => ({
  width: '100%',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      flexDirection: 'row',
      gap: '4px',
      alignItems: 'center',
      width: '196px'
    }
  })
}));

const ProductImage = styled('img')<ProductCardProps>(({ isSplitScreen }) => ({
  position: "relative",
  width: '100%',
  height: '120px',
  objectFit: 'cover',

  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      // width: '120px',
      height: '88px'
    },
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      width: '88px',
      height: '88px'
    }
  })
}));

const ProductDetails = styled(Stack)<ProductCardProps>(({ isSplitScreen }) => ({
  textAlign: 'left',
  minHeight: '85px',
  padding: '0px 16px 8px 16px',
  justifyContent: 'space-between',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      minHeight: '86px',
      padding: '0px 8px 8px 8px'
    },
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      // minHeight: '0px',
      padding: '0px',
      paddingRight: '8px'
    }
  })
}));

const PriceAndAvailabilityContainer = styled(Stack)<ProductCardProps>(({ isSplitScreen }) => ({
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      justifyContent: 'space-between'
    }
  })
}));

const CheckIcon = styled(CheckRoundedIcon)(() => ({
  color: colors.purple500
}));



