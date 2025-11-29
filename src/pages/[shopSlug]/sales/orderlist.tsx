import { getId, useSearchShopOrdersByShop, useShopBySlug, useShopOrders } from '@/api';
import ShopOrderList from '@/components/orders/ShopOrderList';
import SearchBar from '@/components/products/SearchBar';
import EmptyClipboards from '@/img/empty-clipboards.svg';
import { ShopAdminLayout } from '@/layouts';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { Box, Center, Flex, Heading5, Paragraph, Spinner, VStack } from '@jatango/design';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from 'react-use';
import { AutoSizer } from 'react-virtualized';
import FloatingButton from '../../../components/Buttons/FloatingButton';
import FullScreenPopUp from '../../../components/Dialogs/FullScreenDialog';
import GuestForm from '../../../components/GuestUser/GuestForm';
import { colors } from '../../../theme/colors';

const AdminOrdersPage: Page = () => {
  const { pathname, query, push } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentQuery, setCurrentQuery] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);

  const {
    loading: loadingShopOrders,
    shopOrders: baseShopOrders,
    hasMoreShopOrders: hasMoreBaseShopOrders,
    fetchMoreShopOrders: fetchMoreBaseShopOrders,
    fetchingMoreShopOrders: fetchingMoreBaseShopOrders
  } = useShopOrders(shop?.id!, {
    skip: !Boolean(shop?.id)
  });

  const {
    loading: searchingShopOrders,
    shopOrderResults,
    hasMoreShopOrderResults,
    fetchingMoreShopOrderResults,
    fetchMoreShopOrderResults
  } = useSearchShopOrdersByShop(shop?.id!, currentQuery, {
    skip: !Boolean(shop?.id) || !Boolean(currentQuery)
  });

  let shopOrders = baseShopOrders;
  let hasMoreShopOrders = hasMoreBaseShopOrders;
  let fetchingMoreShopOrders = fetchingMoreBaseShopOrders;
  let fetchMoreShopOrders = fetchMoreBaseShopOrders;

  if (Boolean(searchQuery)) {
    shopOrders = shopOrderResults;
    hasMoreShopOrders = hasMoreShopOrderResults;
    fetchingMoreShopOrders = fetchingMoreShopOrderResults;
    fetchMoreShopOrders = fetchMoreShopOrderResults;
  }
  useDebounce(
    () => {
      if (currentQuery !== searchQuery) setCurrentQuery(searchQuery);
    },
    300,
    [searchQuery]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('PosCustomerId');
      localStorage.removeItem('cartId');
    }
  }, []);

  const onOpen = useCallback(
    async (id: string) => {
      await push(`/${query.shopSlug}/sales/details/${getId(id)}`);
    },
    [pathname, query, push]
  );

  let content = (
    <AutoSizer>
      {({ height, width }) => (
        <ShopOrderList
          height={height}
          width={width}
          loading={loadingShopOrders}
          shopOrders={shopOrders}
          hasMoreShopOrders={hasMoreShopOrders}
          fetchMoreShopOrders={fetchMoreShopOrders}
          fetchingMoreShopOrders={fetchingMoreShopOrders}
          onOpen={(shopOrder) => onOpen(shopOrder.id)}
        />
      )}
    </AutoSizer>
  );

  if (loadingShopOrders || searchingShopOrders) {
    content = (
      <Center height="100%">
        <Spinner size="5rem" colorScheme="primary" />
      </Center>
    );
  } else if (shopOrders.length === 0) {
    content = (
      <Center height="100%">
        <VStack p="2rem" alignItems="center" spacing="2rem">
          <Box>
            <EmptyClipboards />
          </Box>
          <VStack>
            <Heading5 textAlign="center" color="primary.500">
              No Orders
            </Heading5>
            <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
              It looks like you don&apos;t have any orders yet. Please check later.
            </Paragraph>
          </VStack>
        </VStack>
      </Center>
    );
  }

  return (
    <Flex height="100%" width="100%" flexDirection="column">
      <Box p="0.5rem" bg="white" boxShadow="md">
        <SearchBar
          loading={searchingShopOrders}
          isDisabled={loadingShopOrders}
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={() => setCurrentQuery(searchQuery)}
          placeholder="Search orders"
        />
        <FloatingButton onClick={() => setOpen(true)} bottom={'75px'}></FloatingButton>
        <FullScreenPopUp
          heading={'Customer Details'}
          open={open}
          Icon={<CloseIcon />}
          styles={{
            top: '33vh',
            height: '480px',
            borderRadius: '20px 20px 0 0',
            backgroundColor: colors.white
          }}
          bodyColor={colors.white}
          onClose={() => setOpen(false)}
          children={<GuestForm shopSlug={query?.shopSlug || ''} />}
        />
      </Box>
      <Box flex="1" marginBottom={'80px'}>
        {content}
      </Box>
    </Flex>
  );
};

AdminOrdersPage.layout = (props) => <ShopAdminLayout lockBodyScroll {...props} />;

export default AdminOrdersPage;

export const getServerSideProps = withShopAdminLayout();
