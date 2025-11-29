import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { CartItemFragment } from '../../../api';
import Card from '../Card';
import PlaceholderImage from '@/img/placeholder_square.png';
import { fontWeight, Paragraph } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';
import { Box } from '@mui/material';
import SplitScreenQuantityCounter from '../../inputs/SplitScreenQuantityCounter';
import { SpliScreenBreakPoints } from '@/MetaData';

interface CartItemCardProps {
  isLoggedIn?: boolean;
  card?: CartItemFragment;
  isSplitScreen?: boolean;
  onClick?: () => {};
}

const CartItemCard: FC<CartItemCardProps> = ({ card, isSplitScreen }) => {
  const itemId = card?.id;
  const image = card?.variant?.product?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src;
  const name = card?.variant?.product?.name;
  const category = card?.variant?.product?.category?.name;
  const available = card?.variant?.inventoryItem?.quantity?.available;
  const reserved = card?.variant?.inventoryItem?.quantity?.reserved;
  const price = card?.variant?.prices?.price;
  const retailPrice = card?.variant?.prices?.retailPrice;
  const quantity = card?.quantity;

  const FullScreenProductDetails = (
    <FSDetailsContainer isSplitScreen={isSplitScreen}>
      {/* Name */}
      <Paragraph
        size="sm"
        fontWeight={'bold' as fontWeight}
        color={colors.black}
        textOverflow="ellipsis"
        width="214px"
        noWrap
        overflow="hidden"
      >
        {name}
      </Paragraph>
      {/* Category */}
      <Paragraph size="xs" color={colorTokens.textSubtle}>
        {category}
      </Paragraph>
      {/* List Price and Price row */}
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        {/* List Price */}
        {retailPrice && (
          <Stack direction="row" spacing="4px">
            <Paragraph size="2xs">List Price: </Paragraph>
            <Paragraph size="2xs" strikeThrough>
              ${card?.variant?.prices?.retailPrice}
            </Paragraph>
          </Stack>
        )}
        {/* Price */}
        <Paragraph size="md" fontWeight={'bold' as fontWeight}>
          ${price}
        </Paragraph>
      </Stack>
      {/* Available, Sold and Counter Row */}
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack>
          <Paragraph size="xs" fontWeight={'bold' as fontWeight} color={colorTokens.textSuccess}>
            {available} Left
          </Paragraph>
          <Paragraph size="xs" fontWeight={'bold' as fontWeight} color={colorTokens.textPrimary}>
            {reserved} Sold
          </Paragraph>
        </Stack>
        <Stack width="132px">
          <SplitScreenQuantityCounter initialQuantity={quantity!} maxQuantity={available!} itemId={itemId!} />
        </Stack>
      </Stack>
    </FSDetailsContainer>
  );

  const StandardScreenProductDetails = (
    <StSDetailsContainer isSplitScreen={isSplitScreen}>
      <Stack gap="4px">
        {/* Name */}
        <Paragraph
          size="sm"
          fontWeight={'bold' as fontWeight}
          color={colors.black}
          textOverflow="ellipsis"
          width="164px"
          noWrap
          overflow="hidden"
        >
          {name?.length! > 16 ? name?.slice(0, 16 - 3) + '...' : name}
        </Paragraph>
        {/* Category, Availability, Price and List Price Row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          {/* Category and Availability Column */}
          <Stack>
            <Paragraph size="2xs" color={colorTokens.textSubtle}>
              {category}
            </Paragraph>
            <Paragraph size="2xs" fontWeight={'bold' as fontWeight} color={colorTokens.textSuccess}>
              {available} Left
            </Paragraph>
          </Stack>
          {/* Price and List Price column */}
          <Stack textAlign="right">
            {/* Price */}
            <Paragraph size="md" fontWeight={'bold' as fontWeight} color={colorTokens.textDefault}>
              ${price}
            </Paragraph>
            {/* List Price */}
            {retailPrice && (
              <Paragraph size="2xs" strikeThrough>
                ${card?.variant?.prices?.retailPrice}
              </Paragraph>
            )}
          </Stack>
        </Stack>
      </Stack>
      {/* Counter */}
      <Stack>
        <SplitScreenQuantityCounter initialQuantity={+quantity!} maxQuantity={available!} itemId={itemId!} />
      </Stack>
    </StSDetailsContainer>
  );

  const SmallScreenProductDetails = (
    <SmSDetailsContainer isSplitScreen={isSplitScreen}>
      <Stack>
        {/* Name */}
        <Paragraph
          size="sm"
          fontWeight={'bold' as fontWeight}
          color={colors.black}
          textOverflow="ellipsis"
          width="164px"
          noWrap
          overflow="hidden"
        >
          {name}
        </Paragraph>
        {/* Category */}
        {/* Availability and Price Row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Paragraph size="2xs" fontWeight={'bold' as fontWeight} color={colorTokens.textSuccess}>
            {available} Left
          </Paragraph>
          <Paragraph size="md" fontWeight={'bold' as fontWeight} color={colorTokens.textDefault}>
            ${price}
          </Paragraph>
        </Stack>
      </Stack>
      {/* Counter */}
      <Stack>
        <SplitScreenQuantityCounter initialQuantity={+quantity!} maxQuantity={available!} itemId={itemId!} />
      </Stack>
    </SmSDetailsContainer>
  );

  return (
    <ItemCard isSplitScreen={isSplitScreen}>
      <CardContent isSplitScreen={isSplitScreen}>
        <ProductImage src={image} isSplitScreen={isSplitScreen} />
        <ProductDetails isSplitScreen={isSplitScreen}>
          {FullScreenProductDetails}
          {StandardScreenProductDetails}
          {SmallScreenProductDetails}
        </ProductDetails>
      </CardContent>
    </ItemCard>
  );
};

export default CartItemCard;

const ItemCard = styled(Card)<CartItemCardProps>(({ isSplitScreen }) => ({
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      width: '172px'
    }
  })
}));

const CardContent = styled(Stack)<CartItemCardProps>(({ isSplitScreen }) => ({
  width: '100%',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      flexDirection: 'column ',
      gap: '4px'
    }
  })
}));

const ProductImage = styled(Box)<CartItemCardProps & { src: string }>(({ isSplitScreen, src }) => ({
  width: '128px',
  height: '122px',
  backgroundImage: `url(${src})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',

  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      width: '100%',
      height: '160px'
    },
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      width: '100%',
      height: '96px'
    }
  })
}));

const ProductDetails = styled(Stack)<CartItemCardProps>(({ isSplitScreen }) => ({
  textAlign: 'left',
  minHeight: '0px',
  padding: '0px',
  paddingRight: '8px',
  flexGrow: '1',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      justifyContent: 'space-between',
      padding: '0px 8px 8px 8px'
    },
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      justifyContent: 'space-between',
      padding: '4px'
    }
  })
}));

const FSDetailsContainer = styled(Stack)<CartItemCardProps>(({ isSplitScreen }) => ({
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      display: 'none'
    }
  })
}));

const StSDetailsContainer = styled(Stack)<CartItemCardProps>(({ isSplitScreen }) => ({
  display: 'none',
  justifyContent: 'space-between',
  minHeight: '104px',
  ...(isSplitScreen && {
    [`@media (min-height: ${SpliScreenBreakPoints.SMALL}) and (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      display: 'flex'
    }
  })
}));

const SmSDetailsContainer = styled(Stack)<CartItemCardProps>(({ isSplitScreen }) => ({
  display: 'none',
  justifyContent: 'space-between',
  height: '100%',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
      display: 'flex'
    }
  })
}));
