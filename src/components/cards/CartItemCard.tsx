import React, { FC } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

import CustomCard from './Card';
import { colors } from '../../theme/colors';
import QuantitySelect from '../cart/QuantitySelect';
import TrashIcon from '../../../public/trash-full.png';
import { useRemoveItemFromCartPos, useUpdateCartItemPos } from '@/api/carts';
import ProgressSpinner from '../ProgressSpinner';

interface CartItemCardProps {
  cartItem?: any;
  refetch?: () => void;
}

const CartItemCard: FC<CartItemCardProps> = ({ cartItem, refetch }) => {
  const {
    item: {
      variant: { product }
    }
  } = cartItem;
  const { item } = cartItem;
  const customerId = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');
  const [removeItemFromCartPos, { loading }] = useRemoveItemFromCartPos();
  const [updateCartItemPos] = useUpdateCartItemPos();

  const removeItem = (cartid: string) => {
    removeItemFromCartPos({
      cartItemId: cartid,
      customerId: customerId || ''
    }).then(() => {
      if (refetch) {
        refetch();
      }
    });
  };

  const updateItem = (cartid: string, quantity: number) => {
    updateCartItemPos({
      cartItemId: cartid,
      customerId: customerId || '',
      quantity: quantity
    });
  };

  const onChangeQuantity = (quantity: number) => {
    if (quantity === 0) {
      removeItem(item?.id);
    } else {
      updateItem(item?.id, quantity);
    }
  };

  return (
    <CustomCard>
      <Grid container justifyContent="space-between">
        <Grid item xs={4}>
          <Box height="100%" display="flex" alignItems="center" justifyContent="start">
            {item?.variant?.defaultImage?.thumbnailSrc ? (
              <ProductImage
                src={item.variant.product.defaultImage?.thumbnailSrc || ''}
                alt={'product-image'}
                height={45}
                width={45}
              />
            ) : (
              <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
            )}
          </Box>
        </Grid>
        <Grid item xs={8}>
          <Stack direction="column" spacing="2px">
            <ProductName>{product?.name}</ProductName>
            <Stack direction="row" alignItems="center" spacing="8px">
              {item?.variant?.optionValues?.nodes?.map((property: any) =>
                property.__typename === 'TextOptionValue' ? (
                  <VariantProperties
                    key={property.id}
                  >{`${property.option.name}: ${property.label}`}</VariantProperties>
                ) : property.__typename === 'ColorOptionValue' ? (
                  <>
                    <Box height="16px" width="16px" borderRadius="100px" bgcolor={property.color} />
                    <VariantProperties key={property.id}>{property.label}</VariantProperties>
                  </>
                ) : (
                  <VariantProperties key={property.id}>{property.label}</VariantProperties>
                )
              )}
            </Stack>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Stack direction="row" alignItems="center" spacing="2px">
                <ProductPrice>${product?.productPrices?.maxPrice}</ProductPrice>
                <Text2xs>/unit</Text2xs>
              </Stack>
              <ProductAvailability>{product?.quantity?.available || 0} in stock</ProductAvailability>
            </Box>
            <Box display="flex" justifyContent="space-between" maxHeight="40px">
              <RemoveButton onClick={() => removeItem(item?.id)}>
                {loading ? <ProgressSpinner size="1rem" /> : <img src={TrashIcon.src} />}
              </RemoveButton>
              <QuantitySelect
                available={product?.quantity?.available}
                quantity={item?.quantity}
                onChangeQuantity={onChangeQuantity}
              />
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </CustomCard>
  );
};

export default CartItemCard;

const ProductName = styled(Typography)`
  font-family: Poppins;
  font-size: 20px;
  font-weight: 600;
`;

const ProductImage = styled('img')`
  height: 88px;
  width: 88px;
`;

const VariantProperties = styled(Typography)`
  font-size: 14px;
  color: ${colors.gray800};
`;

const ProductPrice = styled(Typography)`
  font-size: 16px;
  font-weight: bold;
`;

const Text2xs = styled(Typography)`
  font-size: 10px;
  color: ${colors.gray800};
`;

const ProductAvailability = styled(Typography)`
  font-size: 14px;
  color: ${colors.green800};
`;

const RemoveButton = styled(IconButton)`
  border: 1px solid ${colors.gray500};
  border-radius: 8px;
`;
