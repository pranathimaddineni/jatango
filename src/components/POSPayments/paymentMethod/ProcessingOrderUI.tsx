import React, { FC } from 'react';
import Box from '@mui/material/Box';
import { Stack } from '@mui/material';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

import { Heading } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import { colors } from '../../../theme/colors';
import ProgressSpinner from '../../ProgressSpinner';

const theme = createTheme({});

interface ProcessingOrderUIProps {
  placingOrder: boolean;
}

const ProcessingOrderUI: FC<ProcessingOrderUIProps> = ({ placingOrder }) => {
  return (
    <ThemeProvider theme={theme}>
      <OrderProcessingContainer open={placingOrder}>
        <StackedUIContainer spacing="40px">
          <Heading size="xl" color={colorTokens.textPrimary} fontWeight="semibold">
            {' '}
            Processing <br /> Payment
          </Heading>
          <ProgressSpinner color={colors.purple500} />
        </StackedUIContainer>
      </OrderProcessingContainer>
    </ThemeProvider>
  );
};

export default ProcessingOrderUI;

const OrderProcessingContainer = styled(Box)<{ open: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5000;
  width: 100%;
  background-color: #fff;
  display: ${({ open }) => (open ? 'block' : 'none')};
`;

const StackedUIContainer = styled(Stack)`
  height: 100vh;
  align-items: center;
  justify-content: center;
  text-align: center;
`;
