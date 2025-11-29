import { Box, Stack, styled } from '@mui/material';
import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import { Paragraph } from '@/theme/text-variants';
import { colors } from '@/theme/colors';
import { colorTokens } from '@/theme/color-tokens';
import ContainedButton from '../buttons/ContainedButton';
import AddToCart from '@/img/add-to-cart.svg';
import { CartItem, FeaturedShowCardFragment, Show, useUpdateCartItem, VariantDetailsFragment } from '@/api';
import CardNumberCard from './CardNumberCard';
import QuantityCounter from '../inputs/QuantityCounter';
import { useRouter } from 'next/router';
import PlaceholderImage from '@/img/placeholder_square.png';
import ColorBox from '../ColorBox';
import SplitScreenQuantityCounter from '../inputs/SplitScreenQuantityCounter';
import { SpliScreenBreakPoints } from '../../MetaData';

export type FeaturedProductCardProps = {
  isLoggedIn?: boolean;
  card?: FeaturedShowCardFragment;
  productTitleWidth?: number;
  number?: number;
  show: Show;
  cartItems: CartItem[];
  onAddToCart: (e: Event, variant: VariantDetailsFragment, show: Show) => any;
  setNewItemInCart: Dispatch<SetStateAction<boolean>>;
};

const FeaturedProductCard: FC<FeaturedProductCardProps> = ({
  isLoggedIn,
  card,
  onAddToCart,
  show,
  number,
  cartItems
}) => {
  const product = card?.variant?.product;
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(card?.variantId!);
  const selectedVariant = product?.variants?.nodes?.find((v) => v!.id === selectedVariantId) ?? null;
  const available = selectedVariant?.inventoryItem?.quantity?.available ?? 0;
  const [availableColor, setAvailableColor] = useState(colorTokens.textSuccess);
  const image = selectedVariant?.defaultImage?.thumbnailSrc ?? product?.defaultImage?.thumbnailSrc;

  const [updateCartItem] = useUpdateCartItem();

  // const { isLoggedIn, login } = useAuth();
  const { query } = useRouter();

  const [itemDetails, setItemDetails] = useState<{
    item: CartItem | null;
    inCart: boolean;
    quantity: number;
  }>({
    item: null,
    inCart: false,
    quantity: 0
  });
  const [addingToCart, setAddingToCart] = useState(false);

  let shownImage = image;
  if (!image) {
    shownImage = PlaceholderImage.src;
  }
  useEffect(() => {
    if (available <= 2) {
      setAvailableColor(colorTokens.textAlert);
    } else if (available <= 5) {
      setAvailableColor(colorTokens.textAccent);
    }
  }, [card]);

  const checkIfItemInCart = (variantId: string) => {
    const isInCart = cartItems.find((item) => item.variantId === variantId);
    setItemDetails((prev: any) => {
      return {
        ...prev,
        item: isInCart,
        inCart: Boolean(isInCart),
        quantity: isInCart?.quantity!
      };
    });
  };

  useEffect(() => {
    checkIfItemInCart(card?.variant?.id as string);
  }, [cartItems]);

  const onQuantityChange = async (quantity: number) => {
    const { cartItem, errors } = await updateCartItem({
      cartItemId: itemDetails.item?.id!,
      quantity: quantity
    });

    if (errors) {
      console.warn(errors);
      return errors;
    } else {
      setItemDetails((prev: any) => {
        return {
          ...prev,
          quantity: cartItem?.quantity
        };
      });

      return cartItem;
    }
  };

  const onChange = (quantity: number) => {
    onQuantityChange(quantity);
  };

  // Variables
  const optionValues = card?.variant.optionValues?.nodes;
  const productName = product?.name;
  const productCategory = product?.category?.name;

  const price = selectedVariant?.prices?.price;
  const retailPrice = selectedVariant?.prices?.retailPrice;

  const reservedQuantity = selectedVariant?.inventoryItem?.quantity?.reserved;

  return (
    <Container direction="row" gap="8px" flexGrow={1} alignItems="center" position="relative">
      {/* Image, Card Number, Text Options and Product Details Row */}

      {/* Image */}
      <ProductImage src={shownImage!} alt={`${card?.variant?.product?.name} image`} />
      {/* Card Number */}
      {number && <CardNumberCard number={number} />}
      {/* Options */}
      <Stack position="absolute" left="8px" bottom="8px" direction="row" alignItems="center" gap="4px">
        {optionValues?.map((option) =>
          option?.__typename === 'ColorOptionValue' ? (
            <ColorBox color={option.color} variant="variant" size="small" />
          ) : (
            <TextOption>
              {' '}
              <Paragraph size="md" fontWeight="bold">
                {option?.label}
              </Paragraph>{' '}
            </TextOption>
          )
        )}
      </Stack>

      {/* Product Details Row */}
      <Stack gap="4px" flexGrow={1} pr="16px">
        {/* Name */}
        <Paragraph size="md" color={colors.black} fontWeight={'bold'}>
          {/* Need to figure out how to truncate with breakpoints */}
          {productName?.length! > 26 ? productName?.slice(0, 26 - 3) + '...' : productName}
        </Paragraph>

        {/* Categeory, List Price and Price Row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          {/* Category and List Price */}
          <Stack gap="2px">
            <Paragraph size="xs">{productCategory}</Paragraph>
            {selectedVariant?.prices?.retailPrice && (
              <Paragraph size="2xs">
                List Price:{' '}
                <Paragraph strikeThrough size="2xs" variant="caption">
                  ${retailPrice}
                </Paragraph>
              </Paragraph>
            )}
          </Stack>

          {/* Price */}
          <Paragraph size="md" fontWeight="bold">
            ${price}
          </Paragraph>
        </Stack>

        {/* Left, Sold and Add to Cart Button Row */}
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          {/* Left and Sold */}
          <Stack>
            {/* Left */}
            <Paragraph size="xs" fontWeight="bold" color={availableColor}>
              {available !== 0 ? (available > 100 ? '100+ Left' : `${available} Left`) : 'Out of stock'}
            </Paragraph>
            <Paragraph size="xs" fontWeight="bold" color={colorTokens.textPrimary}>
              {reservedQuantity ?? 0} Sold
            </Paragraph>
          </Stack>

          {/* Quantity Counter or Add To Cart Button */}

          {itemDetails?.inCart ? (
            // <QuantityCounter
            //   quantity={itemDetails.quantity}
            //   available={available}
            //   onChange={onChange}
            //   onQuantityChange={onQuantityChange}
            <Stack width="132px" onClick={(e) => e.stopPropagation()}>
              <SplitScreenQuantityCounter
                itemId={itemDetails.item?.id as string}
                initialQuantity={itemDetails.quantity}
                maxQuantity={available}
              />
            </Stack>
          ) : (
            <ContainedButton
              disabled={!isLoggedIn}
              size="medium"
              startIcon={addingToCart ? '' : <AddToCartIcon />}
              loading={addingToCart}
              onClick={(e: Event) => {
                e.preventDefault();
                if (isLoggedIn) {
                  setAddingToCart(true);
                  onAddToCart(e, card?.variant!, show).then((res: any) => {
                    if (res) {
                      setAddingToCart(false);
                    }
                  });
                }

                // else {
                //   login(`/live/${query.shopSlug}/${query.showSlug}/v2`);
                // }
              }}
            >
              {isLoggedIn ? 'Add to Cart' : 'Log In'}
            </ContainedButton>
          )}
        </Stack>
      </Stack>
    </Container>
  );
};

export default FeaturedProductCard;

const AddToCartIcon = styled(AddToCart)(() => ({
  height: '20px',
  width: '20px'
}));

const Container = styled(Stack)(() => ({
  padding: '8px 0px',
  [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
    padding: '0px'
  },
  [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
    padding: '0px'
  }
}));

const ProductImage = styled('img')(() => ({
  width: '144px',
  height: '136px',
  objectFit: 'cover',

  [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
    height: '124px'
  },
  [`@media (max-height: ${SpliScreenBreakPoints.SMALL})`]: {
    height: '112px'
  }
}));

const TextOption = styled(Box)(() => ({
  width: '24px',
  height: '24px',
  borderRadius: '20px',
  backgroundColor: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));
