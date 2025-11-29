import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, styled, createTheme } from '@mui/material/styles';
import React, { FC } from 'react';
import { colorTokens } from '../../../theme/color-tokens';
import { Heading, Paragraph } from '../../../theme/text-variants';
import CustomCard from '../../../components/cards/Card';
import { CartItemFragment, useRemoveItemFromCart } from '../../../api';
import { useUpdateCartItem } from '../../../api';
import QuantityCounter from '../../inputs/QuantityCounter';
import PlaceholderImage from '@/img/placeholder_square.png';
import ColorBox from '../../ColorBox';

const theme = createTheme({});

interface HalfScreenCartItemCardProps {
  card: CartItemFragment;
}

const HalfScreenCartItemCard: FC<HalfScreenCartItemCardProps> = ({ card }) => {
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();

  // console.log((card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'ColorOptionValue') as any)?.color)
  const onQuantityChange = async (quantity: number) => {
    const { cartItem, errors } = await updateCartItem({
      cartItemId: card?.id!,
      quantity: quantity
    });

    if (errors) {
      console.warn(errors);
      return errors;
    } else {
      return cartItem;
    }
  };

  const onChange = (quantity: number) => {
    onQuantityChange(quantity);
  };

  const onRemoveItem = async (id: string) => {
    const { cartItem } = await removeItemFromCart({
      cartItemId: id
    });

    return cartItem;
  };

  return (
    <ThemeProvider theme={theme}>
      <Box m="0 0 0 8px">
        <CustomCard contentPadding="0px" margin="0">
          <Stack spacing="4px">
            <Stack position="relative">
              <StyledImage
                src={card?.variant?.product?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src}
                alt="Product Image"
              />
              <Box position="absolute" left="8px" bottom="8px" display="flex" columnGap="4px" alignItems="center">
                {(card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'ColorOptionValue') as any)
                  ?.color && (
                  <ColorBox
                    size="small"
                    variant="variant"
                    color={
                      (card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'ColorOptionValue') as any)
                        ?.color
                    }
                  />
                )}
                {(card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'TextOptionValue') as any)
                  ?.label && (
                  <SizeOption>
                    <Paragraph size="md" fontWeight="bold">
                      {
                        (card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'TextOptionValue') as any)
                          ?.label
                      }
                    </Paragraph>
                  </SizeOption>
                )}
              </Box>
            </Stack>
            <Stack padding="8px">
              <Heading size="xs">{card?.variant?.product?.name}</Heading>
              <Stack direction="row" justifyContent="space-between">
                <Stack justifyContent="space-between">
                  <Paragraph maxWidth="100px" truncate noWrap size="2xs">
                    {card?.variant?.product?.category?.name}
                  </Paragraph>
                  <Paragraph size="2xs" fontWeight="bold" color={colorTokens.textSuccess}>
                    {card?.variant?.product?.quantity?.available} Left
                  </Paragraph>
                </Stack>
                <Stack>
                  <Paragraph size="md" fontWeight="bold">
                    ${card?.variant?.prices?.price}
                  </Paragraph>
                  {card?.variant?.prices?.retailPrice && (
                    <Paragraph size="2xs" strikeThrough>
                      ${card?.variant?.prices?.retailPrice}
                    </Paragraph>
                  )}
                </Stack>
              </Stack>
              <QuantityCounter
                removeItemOption
                onChange={onChange}
                onQuantityChange={onQuantityChange}
                onRemoveItem={onRemoveItem}
                itemId={card?.id}
                quantity={card?.quantity}
                available={card?.variant?.product?.quantity?.available}
                label={'Units'}
              />
            </Stack>
          </Stack>
        </CustomCard>
      </Box>
    </ThemeProvider>
  );
};

export default HalfScreenCartItemCard;

const SizeOption = styled(Box)(() => ({
  width: '24px',
  height: '24px',
  borderRadius: '50px',
  textAlign: 'center'
}));

const StyledImage = styled('img')(() => ({
  height: '96px',
  width: '100%',
  objectFit: 'cover'
}));
