import React, { useState, useMemo } from 'react';
import { Box, createTheme, Stack, styled, ThemeProvider } from '@mui/material';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '../../layouts/RoutingLoaderLayout';
import Header from '../../componentsV2/headers/Header';
import Input from '../../componentsV2/inputs/Input';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { colors } from '../../theme/colors';
import { useShowBySlug } from '../../api/shows/hooks';
import { Show } from '../../api/__generated__/types';
import { getId } from '@/api/types';
import OrderListCard, { Order } from './OrderListCard';

const theme = createTheme({});

const formatTime = (timestamp: string) => {
  const date = new Date(timestamp);
  const now = new Date();

  if (date.toDateString() === now.toDateString()) {
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    return `${diffHours} hours ago`;
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const OrdersPlacedList: React.FC = () => {
  const { push, query } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const { show } = useShowBySlug(query.shopSlug as string, query.showSlug as string) as { show: Show | null };

  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value);
  };

  const handleOrderClick = (orderId: string) => {
    if (show?.shopOrders?.nodes) {
      const orderNode = show.shopOrders.nodes.find((node) => node?.id === orderId);
      if (orderNode) {
        push(`/${query.shopSlug}/sales/details/${getId(orderId)}`);
      }
    }
  };

  const orders = useMemo(() => {
    if (!show?.shopOrders?.nodes) return [];
    return show.shopOrders.nodes
      .map(
        (order) =>
          ({
            orderNumber: String(order?.order?.orderNumber || ''),
            name: order?.customer?.name || '',
            time: formatTime(order?.createdAt || ''),
            timestamp: order?.createdAt || '',
            status: order?.status || '',
            amount: order?.order?.total || 0,
            orderId: order?.id || ''
          } as Order)
      )
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }, [show]);

  const filteredOrders = useMemo(
    () =>
      orders.filter(
        (order) =>
          order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [searchQuery, orders]
  );

  if (!show) {
    return <RoutingLoaderLayout />;
  }

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <Stack height="100vh" overflow="auto">
          <Box position="sticky" top={0} zIndex={1000} bgcolor="white" borderBottom="1px solid #ECEEF8">
            <Header
              title="Orders Placed"
              shadow
              onBack={() => push(`/${query.shopSlug}/shows/${query.showSlug}/summary`)}
            />
            <SearchContainer>
              <Input
                margin="0"
                label="Search"
                placeholder="Search by Customer Name "
                shrinkLabel
                startIcon={<SearchIcon />}
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </SearchContainer>
          </Box>
          {filteredOrders.map((order: Order) => (
            <OrderListCard key={order.orderNumber} order={order} onClick={handleOrderClick} />
          ))}
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default OrdersPlacedList;

export const SearchIcon = styled(SearchOutlinedIcon)(() => ({
  fill: colors.black
}));

const SearchContainer = styled(Box)(() => ({
  backgroundColor: colors.white,
  padding: '16px'
}));
