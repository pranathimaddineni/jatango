import Stack from '@mui/material/Stack';
import React, { FC, useState, useEffect } from 'react';
import { useRemoveItemFromCart, useUpdateCartItem } from '@/api';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import ContainedIconButton from '../buttons/IconButtons/ContainedIconButton';
import { styled } from '@mui/material/styles';
import { colorTokens } from '../../theme/color-tokens';
import GhostIconButton from '../buttons/IconButtons/GhostIconButton';
import TrashIcon from '@/img/trash-full.svg';

interface SplitScreenQuantityCounterProps {
  initialQuantity: number;
  maxQuantity: number;
  itemId: string;
}

const SplitScreenQuantityCounter: FC<SplitScreenQuantityCounterProps> = ({ initialQuantity, maxQuantity, itemId }) => {
  const [quantity, setQuantity] = useState(initialQuantity);
  const [updateCartItem] = useUpdateCartItem();
  const [removeItemFromCart] = useRemoveItemFromCart();

  const onQuantityChange = async (quantity: number) => {
    const { cartItem, errors } = await updateCartItem({
      cartItemId: itemId,
      quantity: quantity
    });

    if (errors) {
      console.warn(errors);
      return errors;
    } else {
      return cartItem;
    }
  };

  const onChange = (qty: number) => {
    setQuantity((prev) => (qty <= maxQuantity ? qty : prev));
  };

  useEffect(() => {
    // Set a 2-second timeout for calling onQuantityChange
    const timeoutId = setTimeout(() => {
      onQuantityChange(quantity);
    }, 500);

    // Clear the timeout if quantity changes within the debounce period
    return () => clearTimeout(timeoutId);
  }, [quantity]);

  return (
    <Stack direction="row" gap="4px">
      {quantity > 1 ? (
        <ContainedIconButton
          disabled={quantity === 1}
          onClick={() =>
            setQuantity((prev) => {
              if (prev > 1) {
                return prev - 1;
              } else return prev;
            })
          }
        >
          <RemoveRoundedIcon />
        </ContainedIconButton>
      ) : (
        <GhostIconButton onClick={() => removeItemFromCart({
          "cartItemId": itemId
        })}>
          <TrashIcon />
        </GhostIconButton>
      )}
      <NumberInput type="number" value={quantity} onChange={(e) => onChange(+e.target.value)} />
      <ContainedIconButton
        onClick={() =>
          setQuantity((prev) => {
            if (prev <= maxQuantity) {
              return prev + 1;
            } else return prev;
          })
        }
      >
        <AddRoundedIcon />
      </ContainedIconButton>
    </Stack>
  );
};

export default SplitScreenQuantityCounter;

const NumberInput = styled('input')(() => ({
  fontSize: '16px',
  color: colorTokens.textDefault,
  width: '100%',
  textAlign: 'center',
  lineHeight: '24px',
  letterSpacing: '0',
  borderRadius: '8px',
  border: `1px solid ${colorTokens.borderDark}`
}));
