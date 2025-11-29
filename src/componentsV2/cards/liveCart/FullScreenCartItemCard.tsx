import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, styled, createTheme } from '@mui/material/styles';
import React, { FC } from 'react';
import { colorTokens } from '../../../theme/color-tokens';
import { Paragraph } from '../../../theme/text-variants';
import CustomCard from '../../../components/cards/Card';
import { CartItemFragment, useRemoveItemFromCart } from '../../../api';
import { colors } from '../../../theme/colors';
import { useUpdateCartItem } from '../../../api';
import QuantityCounter from '../../inputs/QuantityCounter';
import PlaceholderImage from '@/img/placeholder_square.png';
import ColorBox from '../../ColorBox';

const theme = createTheme({});

interface HalfScreenCartItemCardProps {
  card: CartItemFragment;
}

const FullScreenCartItemCard: FC<HalfScreenCartItemCardProps> = ({ card }) => {
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();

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
      <Box m="8px 16px">
        <CustomCard contentPadding="0" margin="0">
          <Stack spacing="4px" direction="row">
            <Stack position="relative">
              <StyledImage
                src={card?.variant?.product?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src}
                alt="Product Image"
              />
              <Box position="absolute" bottom="4px" left="4px" display="flex" columnGap="4px" alignItems="center">
                {(card?.variant?.optionValues?.nodes?.find((ov) => ov?.__typename === 'ColorOptionValue') as any)
                  ?.color && (
                  <ColorBox
                    variant="variant"
                    size="small"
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
            <Stack width="100%" justifyContent="center" p="8px">
              <Paragraph size="md" fontWeight="bold" lineHeight="24px">
                {card?.variant?.product?.name}
              </Paragraph>
              <Stack>
                <Stack justifyContent="space-between">
                  <Paragraph size="xs">{card?.variant?.product?.category?.name}</Paragraph>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    {card?.variant?.prices?.retailPrice ? (
                      <Stack direction="row" spacing="4px">
                        <Paragraph size="2xs">List Price: </Paragraph>
                        <Paragraph size="2xs" strikeThrough>
                          ${card?.variant?.prices?.retailPrice}
                        </Paragraph>
                      </Stack>
                    ) : (
                      <Box></Box>
                    )}
                    <Paragraph size="md" fontWeight="bold">
                      ${card?.variant?.prices?.price}
                    </Paragraph>
                  </Stack>
                </Stack>
              </Stack>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                <Stack>
                  <Paragraph size="2xs" fontWeight="bold" color={colorTokens.textSuccess}>
                    {card?.variant?.product?.quantity?.available} Left
                  </Paragraph>
                  <Paragraph size="2xs" fontWeight="bold" color={colorTokens.textPrimary}>
                    {card?.variant?.product?.quantity?.reserved} Sold
                  </Paragraph>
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
          </Stack>
        </CustomCard>
      </Box>
    </ThemeProvider>
  );
};

export default FullScreenCartItemCard;


const SizeOption = styled(Box)(() => ({
  width: '24px',
  height: '24px',
  borderRadius: '50px',
  textAlign: 'center',
  backgroundColor: colors.white
}));


const StyledImage = styled('img')(() => ({
  height: '126px',
  width: '128px',
  objectFit: 'cover'
}));
