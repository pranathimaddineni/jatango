import React, { FC, useEffect, useState } from 'react';
import Card from '@/components/cards/Card';
import { Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colors } from '@/theme/colors';
import AddToCart from '@/img/add-to-cart.svg';
import { CartItem, Show, VariantDetailsFragment } from '@/api';
import { StyledCardMedia } from '@/componentsV2/cards/HalfScreenProductCard';
import OutlineIconButton from '../buttons/IconButtons/OutlineIconButton';
import ContainedIconButton from '../buttons/IconButtons/ContainedIconButton';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PlaceholderImage from '@/img/placeholder_square.png';

interface HalfScreenProductCardProps {
  variant?: VariantDetailsFragment;
  margin?: string;
  imageHeight: string;
  width?: number;
  show: Show;
  cartItems: CartItem[];
  onAddToCart: (e: Event, variant: VariantDetailsFragment, show: Show) => any;
}

const HalfScreenProductCard: FC<HalfScreenProductCardProps> = ({
  variant,
  margin,
  imageHeight,
  cartItems,
  onAddToCart,
  show,
  width
}) => {
  const [itemInCart, setItemInCart] = useState(false);

  const available = variant?.quantity?.available ?? 0;
  const [availableColor, setAvailableColor] = useState(colorTokens.textSuccess);
  let image = variant?.product?.defaultImage?.thumbnailSrc;
  let shownImage = image;
  if (!image) {
    shownImage = PlaceholderImage.src;
  }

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
      image = variant?.defaultImage?.thumbnailSrc;
    }
  }, [variant]);

  return (
    <Card margin={margin} contentPadding="0px">
      <Stack direction="row">
        <Box minWidth="88px">
          <StyledCardMedia component="img" src={shownImage!} height={imageHeight} />
        </Box>
        <Box margin="4px 4px 4px 4px" width="100%">
          <Box height="34px">
            <Paragraph size="sm" fontWeight="bold" noWrap truncate maxWidth="100px">
              {variant?.product?.name}
            </Paragraph>
          </Box>
          <Stack direction="row" justifyContent="space-between" marginTop="4px">
            <Box>
              <Stack spacing="8px">
                <Paragraph size="xs" fontWeight="bold" noWrap>
                  ${variant?.prices?.price}
                </Paragraph>
                <Paragraph size="2xs" fontWeight="bold" color={availableColor} noWrap>
                  {available !== 0 ? (available > 100 ? '100+ Left' : `${available} Left`) : 'Out of stock'}
                </Paragraph>
              </Stack>
            </Box>
            {itemInCart ? (
              <OutlineIconButton>
                <CheckIcon />
              </OutlineIconButton>
            ) : (
              <ContainedIconButton onClick={(e: Event) => onAddToCart?.(e, variant!, show)}>
                <AddToCart />
              </ContainedIconButton>
            )}
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
};

export default HalfScreenProductCard;

const CheckIcon = styled(CheckRoundedIcon)(() => ({
  color: colors.purple500
}));
