import React, { FC } from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack'; // 'Stack' is a default import
import { Fab, ButtonBase } from '@mui/material'; // 'Fab' and 'ButtonBase' are named imports
import { Paragraph } from '../../theme/text-variants';

import ProgressSpinner from '../ProgressSpinner';
interface FloatingCheckoutButtonProps {
  bottom?: string;
  total: number;
  ready: boolean;
  loading: boolean;
  onClick?: () => void;
}

const FloatingCheckoutButton: FC<FloatingCheckoutButtonProps> = ({ total, ready, loading, bottom, onClick }) => {
  return (
    <>
      {ready && (
        <CheckoutFab
          variant="extended"
          bottom={bottom}
          onClick={onClick}
          disableFocusRipple
          disableRipple
          disableTouchRipple
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing="8px">
            <Stack direction="column" alignItems="flex-end" justifyContent="center" pl="16px">
              <Paragraph size="xs" color={'#000'} fontWeight={'regular'}>
                TOTAL
              </Paragraph>
              {/* Handles edge case where total is very big*/}
              <Paragraph size="xl" fontWeight={'semibold'}>{`$${total < 1000000 ? total.toFixed(2) : '999,999.99'}`}</Paragraph>
            </Stack>
            <CheckoutButton>{loading ? <ProgressSpinner color="#fff" size="24px" /> : 'Checkout'}</CheckoutButton>
          </Stack>
        </CheckoutFab>
      )}
    </>
  );
};

export default FloatingCheckoutButton;

const CheckoutFab = styled(Fab)<{ bottom?: string }>`
  background-color: #fff;
  padding: 4px 4px;
  min-width: 243px;
  height: 56px;

  z-index: 1000;

  border-radius: 28px;

  position: fixed;
  bottom: ${(props) => props.bottom};
  right: 16px;

  &:hover {
    background-color: #fff;
  }
`;

const CheckoutButton = styled(ButtonBase)`
  font-family: Poppins, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';

  background-color: #5a37bc;
  color: #fff;
  width: 140px;
  height: 48px;
  border-radius: 28px;

  font-size: 16px;
`;
