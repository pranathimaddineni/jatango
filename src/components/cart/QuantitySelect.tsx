import React, { FC, useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import ButtonBase from '@mui/material/ButtonBase';
import { SelectChangeEvent } from '@mui/material/Select';

import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import Check from '@mui/icons-material/Check';
import Close from '@mui/icons-material/Close';

import DropDownSelect from '../Selects/DropDownSelectNumber';
import QuantityInput from '../Inputs/QuantityInput';
import CounterButton from '../Buttons/CounterButton';
import { colors } from '../../theme/colors';
import { StringNullableChain } from 'lodash';

interface QuantitySelectProps {
  quantity: number;
  available: number;
  onChangeQuantity?: (quantity: number) => void;
  label?: string;
  noLabel?: boolean;
}

const QuantitySelect: FC<QuantitySelectProps> = ({ quantity, available, onChangeQuantity, label, noLabel = false }) => {
  const [isLargeQty, setLargeQtyState] = useState(false);
  const [disableUpdateBtn, setDisableUpdateBtn] = useState(false);
  const [inputValue, setInputValue] = useState(0);

  useEffect(() => {
    setInputValue(quantity);
  }, [quantity]);

  function handleSelectChange(e: SelectChangeEvent<unknown>) {
    const { value } = e.target;
    const returnValue = value ? value : '';
    if (value === '10+') {
      setLargeQtyState(true);
    } else {
      setLargeQtyState(false);
      onChangeQuantity?.(+returnValue);
      setInputValue(+returnValue);
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { value } = e.target;
    if (value === '') {
      setInputValue(0);
    } else {
      if (/^\d+$/.test(value)) {
        if (+value > available) {
          setDisableUpdateBtn(true);
        } else {
          setDisableUpdateBtn(false);
        }
        setInputValue(+value);
      }
    }
  }

  function handleCounterChange(action: string) {
    if (action === 'increase') {
      onChangeQuantity?.(quantity + 1);
    } else if (action === 'decrease') {
      onChangeQuantity?.(quantity - 1);
    } else {
      return null;
    }
  }

  function handleInputQuantityUpdate() {
    onChangeQuantity?.(+inputValue);
    setLargeQtyState(false);
  }

  return (
    <>
      {isLargeQty ? (
        <Stack direction="row" spacing="8px">
          <QuantityInput value={inputValue} onChange={handleInputChange} />
          {typeof inputValue === 'number' && (
            <UpdateButton disabled={disableUpdateBtn} onClick={handleInputQuantityUpdate}>
              <CheckIcon />
            </UpdateButton>
          )}
          <CancelUpdateButton
            onClick={() => {
              setLargeQtyState(false);
              setInputValue(quantity);
            }}
          >
            <CloseIcon />
          </CancelUpdateButton>
        </Stack>
      ) : (
        <Stack spacing={1} direction="row">
          <CounterButton disabled={quantity === 1} onClick={() => handleCounterChange('decrease')}>
            <RemoveIcon />
          </CounterButton>
          <DropDownSelect
            noLabel={noLabel}
            label={label}
            available={available}
            quantity={quantity}
            handleChange={handleSelectChange}
          />
          <CounterButton disabled={quantity >= available} onClick={() => handleCounterChange('increase')}>
            <AddIcon />
          </CounterButton>
        </Stack>
      )}
    </>
  );
};

export default QuantitySelect;

const CheckIcon = styled(Check)`
  height: 20px;
`;

const CloseIcon = styled(Close)`
  height: 20px;
`;

const UpdateButton = styled(ButtonBase)`
  font-family: Poppins;
  background-color: ${colors.purple500};
  color: #fff;
  padding: 8px;
  border-radius: 8px;
  opacity: ${({ disabled }) => (disabled ? '0.5' : '1')};
`;

const CancelUpdateButton = styled(ButtonBase)`
  font-family: Poppins;
  border: 1px solid ${colors.gray500};
  color: ${colors.gray500};
  padding: 8px;
  border-radius: 8px;
`;
