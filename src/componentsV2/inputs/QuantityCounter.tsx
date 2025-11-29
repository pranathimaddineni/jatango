import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import React, { FC, useState } from 'react';
import ContainedIconButton from '../buttons/IconButtons/ContainedIconButton';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import Input from './Input';
import OutlineIconButton from '../buttons/IconButtons/OutlineIconButton';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import TrashIcon from '@/img/trash-full.svg';
import GhostIconButton from '../buttons/IconButtons/GhostIconButton';

interface QuantityCounterprops {
  quantity: number;
  available: number;
  onQuantityChange?: (quantity: number) => any;
  onChange?: (quantity: number) => any;
  itemId?: string;
  onRemoveItem?: (id: string) => any;
  label?: string;
  removeItemOption?: boolean;
}

const quantityOptions = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

const QuantityCounter: FC<QuantityCounterprops> = ({
  quantity,
  available,
  onQuantityChange,
  onChange,
  itemId,
  onRemoveItem,
  label,
  removeItemOption,
}) => {
  const [largeQuantityState, setLargeQuantityState] = useState({
    state: false,
    value: quantity?.toString()
  });
  const [updatingQuantity, setUpdatingQuantity] = useState(false);
  const [removingItem, setRemovingItem] = useState<{ [key: string]: boolean }>({
    [itemId as string]: false
  });

  const handleUpdateLargeQuantityState = (name: string, value: boolean | string) => {
    setLargeQuantityState((prev) => {
      return {
        ...prev,
        [name]: value
      }
    })
  }

  return !largeQuantityState.state ? (
    <Stack
      direction="row"
      gap="4px"
      alignItems="center"
      onClick={(e) => {
        e?.preventDefault();
        e?.stopPropagation();
      }}
    >
      {removeItemOption ? (
        <GhostIconButton
          loading={removingItem?.[itemId as string]}
          onClick={() => {
            if (itemId) {
              setRemovingItem((prev) => {
                return {
                  ...prev,
                  [itemId]: true
                };
              });
              onRemoveItem?.(itemId).then(() => {
                setRemovingItem((prev) => {
                  return {
                    ...prev,
                    [itemId]: true
                  };
                });
              });
            }
          }}
        >
          <TrashIcon/>
        </GhostIconButton>
      ) : (
        <ContainedIconButton
          disabled={quantity === 1 || updatingQuantity}
          loading={updatingQuantity}
          onClick={() => {
            if (quantity > 1) {
              onQuantityChange?.(quantity - 1);
            }
          }}
        >
          <RemoveRoundedIcon />
        </ContainedIconButton>
      )}

      <Input
        size="small"
        select={!largeQuantityState.state}
        label={label}
        margin="0"
        options={
          quantityOptions.includes(quantity?.toString()) ? quantityOptions : [quantity?.toString(), ...quantityOptions]
        }
        onChange={(e) => {
          const { value } = e.target;
          if (value === '10+') {
            handleUpdateLargeQuantityState("state", true)
          } else {
            onChange?.(+value);
          }
        }}
        value={quantity?.toString()}
      />
      <ContainedIconButton
        onClick={() => {
          onQuantityChange?.(quantity + 1);
        }}
      >
        <AddRoundedIcon />
      </ContainedIconButton>
    </Stack>
  ) : (
    <Stack
      direction="row"
      gap="4px"
      onClick={(e) => {
        e?.preventDefault();
        e?.stopPropagation();
      }}
    >
      <Box width="68px">
        <Input
          size="small"
          margin="0"
          value={largeQuantityState.value}
          onChange={(e) => {
            const { value } = e.target;
            handleUpdateLargeQuantityState("value", value)
          }}
        />
      </Box>
      <ContainedIconButton
        disabled={+largeQuantityState.value > available || updatingQuantity}
        loading={updatingQuantity}
        onClick={() => {
          setUpdatingQuantity(true);
          onQuantityChange?.(+largeQuantityState.value).then((res: any) => {
            if (res) {
              setUpdatingQuantity(false);
              handleUpdateLargeQuantityState("state", false)
            }
          });
        }}
      >
        <CheckRoundedIcon />
      </ContainedIconButton>
      <OutlineIconButton onClick={() => handleUpdateLargeQuantityState("state", false)}>
        <CloseRoundedIcon />
      </OutlineIconButton>
    </Stack>
  );
};

export default QuantityCounter;
