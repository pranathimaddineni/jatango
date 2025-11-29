import React, { FC } from 'react';
import { Body, Box, Caption, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import { ProductFragment } from '@/api';
import Check from '@mui/icons-material/Check';
import { styled } from '@mui/material';
import { colors } from '../../theme/colors';
export type ProductItemProps = FlexProps & {
  product: ProductFragment;
  selected?: boolean;
};

const ProductItem: FC<ProductItemProps> = ({ product, selected, ...props }) => {
  const prices = product.productPrices;
  const reserved = product.quantity.reserved;
  const available = product.quantity.available;
  const stock = product.quantity.total;

  let availableColor = 'green.500';
  let stockColor = 'gray.800';

  if (stock <= 2) {
    stockColor = 'red.500';
  }

  if (available <= 2) {
    availableColor = 'red.500';
  } else if (available <= 5) {
    availableColor = 'orange.500';
  }

  return (
    <HStack
      spacing="1rem"
      padding="0.5rem"
      minWidth="20rem"
      borderRadius="md"
      bg="white"
      alignItems="center"
      cursor="pointer"
      boxShadow="sm"
      {...props}
    >
      {selected && (
        <Box position="absolute" right="10%" top="30%"  p="4px" borderRadius="full" zIndex={1}>
          <CheckIcon />
        </Box>      )}

      <Box
        size="5rem"
        borderRadius="md"
        bg="gray.500"
        backgroundImage={product.defaultImage?.thumbnailSrc && `url(${product.defaultImage?.thumbnailSrc})`}
        backgroundSize="cover"
      />
      <VStack spacing="0.5rem" flex="1" minWidth="0">
        <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
          {product.name}
        </Paragraph>
        <HStack spacing="0.5rem" alignItems="center">
          <Body bold>
            {prices.maxPrice === prices.minPrice
              ? `$${prices.maxPrice ?? '--.--'}`
              : `$${prices.minPrice} - $${prices.maxPrice}`}
          </Body>
          {prices.maxRetailPrice && (
            <Body color="gray.800" textDecoration="line-through" variant={2} bold>
              ${prices.maxRetailPrice}
            </Body>
          )}
        </HStack>
        <HStack spacing="0.5rem">
          <Caption variant={2} color={stockColor}>
            {stock} In Stock
          </Caption>
          {Boolean(reserved) && (
            <Caption variant={2} color={availableColor}>
              {available} Available
            </Caption>
          )}
        </HStack>
      </VStack>
    </HStack>
  );
};export default ProductItem;

const CheckIcon = styled(Check)(() => ({
  fill: colors.purple500
}));
