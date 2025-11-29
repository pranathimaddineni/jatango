import React, { FC, useEffect, useState } from 'react';
import CustomCard from '@/components/cards/Card';
import { Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import Box from '@mui/material/Box';
import CardMedia from '@mui/material/CardMedia';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colors } from '@/theme/colors';
import {
  CartItem,
  ColorOptionValue,
  Show,
  TextOptionValue,
  VariantDetailsFragment
} from '@/api';
import GreyBackground from '@/img/grey-background.png';
import AddToCart from '@/img/add-to-cart.svg';
import CardNumberCard from './CardNumberCard';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import OutlineIconButton from '../buttons/IconButtons/OutlineIconButton';
import ContainedIconButton from '../buttons/IconButtons/ContainedIconButton';
import { useRouter } from 'next/router';
import PlaceholderImage from '@/img/placeholder_square.png';
interface styledCardMediaProps {
  component: string;
  src: string;
  height: string;
}

interface HalfScreenProductCardProps {
  variant?: VariantDetailsFragment;
  margin?: string;
  imageHeight: string;
  contentHeight: string;
  useFixedImages: boolean;
  number: number;
  show: Show;
  cartItems: CartItem[];
  options: (ColorOptionValue | TextOptionValue)[];
  onAddToCart: (e: Event, variant: VariantDetailsFragment, show: Show) => any;
}

const HalfScreenProductCard: FC<HalfScreenProductCardProps> = ({
  variant,
  margin,
  imageHeight,
  contentHeight,
  useFixedImages,
  number,
  show,
  cartItems,
  options,
  onAddToCart
}) => {
  const [itemInCart, setItemInCart] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const available = variant?.quantity?.available ?? 0;
  const [availableColor, setAvailableColor] = useState(colorTokens.textSuccess);
  let image = variant?.product.defaultImage?.thumbnailSrc ?? PlaceholderImage.src;

  const checkIfItemInCart = (variantId: string) => {
    const isInCart = cartItems.find((item) => item.variantId === variantId);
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
    if (variant?.defaultImage) {
      image = variant?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src;
    }
  }, [variant]);

  return (
    <CustomCard margin={margin} contentPadding="0">
      <Box position="relative">
        <CardNumberCard number={number} />
        {useFixedImages ? (
          image ? (
            <StyledCardMedia component="img" src={image} height={imageHeight} />
          ) : (
            <StyledCardMedia component="img" src={GreyBackground.src} height={imageHeight} />
          )
        ) : image ? (
          <CardMedia component="img" src={image} height={imageHeight} />
        ) : (
          <CardMedia component="img" src={GreyBackground.src} height={imageHeight} />
        )}
      </Box>
      <Box>
        <Stack direction="column" margin="8px 8px 8px 8px" height="100%">
          <Paragraph size="md" fontWeight="bold" noWrap>
            {variant?.product?.name}
          </Paragraph>
          <Stack direction="row" justifyContent="space-between" marginTop="4px">
            <Box>
              <Paragraph size="xs" fontWeight="bold">
                ${variant?.prices?.price}
              </Paragraph>
              <Paragraph size="2xs" fontWeight="bold" color={availableColor}>
                {available !== 0 ? (available > 100 ? '100+ Left' : `${available} Left`) : 'Out of stock'}
              </Paragraph>
            </Box>
            {itemInCart ? (
              <OutlineIconButton>
                <CheckIcon />
              </OutlineIconButton>
            ) : (
              <ContainedIconButton
                loading={addingToCart}
                onClick={(e: Event) => {
                  setAddingToCart(true);
                  onAddToCart?.(e, variant!, show).then((res: any) => {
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
      </Box>
    </CustomCard>
  );
};

export default HalfScreenProductCard;

const CheckIcon = styled(CheckRoundedIcon)(() => ({
  color: colors.purple500
}));

export const StyledCardMedia = styled((props: styledCardMediaProps) => <CardMedia {...props} />)({
  objectFit: 'contain'
});
