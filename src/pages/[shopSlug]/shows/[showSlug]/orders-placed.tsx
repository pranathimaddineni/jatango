import React from 'react';
import OrdersPlacedList from '../../../../components/orders/OrdersPlacedList';
import { createTheme } from '@mui/material';
import { ThemeProvider } from '@mui/material';


const theme = createTheme({});

const OrdersPlacedPage = () => {
  return (
    <ThemeProvider theme={theme}>
      <OrdersPlacedList />
    </ThemeProvider>
  );
};

export default OrdersPlacedPage;