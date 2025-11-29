import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
import EmptyClipboards from '@/img/empty-clipboards.svg';
import { ShopAdminLayout } from '@/layouts';
import { withShopAdminLayout } from '@/ssr';
// import { Center, Flex, Heading5, Paragraph, VStack } from '@jatango/design';
import { AlertColor } from '@mui/material/Alert'; // Adjust if necessary based on your MUI version
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import axios from 'axios';
import { useRouter } from 'next/router';
import { FC, useEffect, useRef, useState } from 'react';
import { useDebounce } from 'react-use';
import OrdersSearch from '@/components/orders/search/OrdersSearch';
import FilterMenuCard from '@/components/orders/search/filter/FilterMenuCard';
// import BottomSheet from '@/components/Dialogs/BottomSheet';
// import Fab from '@/api/componentsV2/buttons/Fab';
// import GuestForm from '@/components/GuestUser/GuestForm';
import OrderListTabs from '@/components/orders/OrderListTabs';
import { devBaseUrl } from '@/RestAPI';
import ShopOrderDetail from '@/components/orders/ShopOrderDetail';
import { getDates } from '@/DateUtils';
import { StatusFilters } from '@/MetaData';
import { colors } from '../../../theme/colors';
import { useShopBySlug } from '@/api';
import ProgressSpinner from '../../../components/ProgressSpinner';
import { FinalFilters } from '@/components/orders/search/filter/SubStatusSection';
import { Heading, Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import { getAccessToken } from '@auth0/nextjs-auth0';
import { GetServerSideProps } from 'next';

const theme = createTheme({});
export type OrderTabStatus = StatusFilters.NEW | StatusFilters.IN_PROGRESS | StatusFilters.COMPLETED;
interface SnackbarStatus {
  description: string;
  open: boolean;
  severity?: AlertColor;
}

export type DateRanges = {
  StartDate: string;
  EndDate: string;
};

export type ShopOrderFilters = {
  Status: StatusFilters;
  shopId?: string;
  PageSize?: string;
  SearchText?: string;
  StartDate: any;
  EndDate?: any;
  SubStatus?: string[];
  sortOptions?: Array<{
    sortBy: string;
    sortAscending: boolean;
  }>;
};

const AdminOrdersPage: FC<{ accessToken: string }> = ({ accessToken }) => {
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false,
    severity: 'success'
  };
  let router = useRouter();
  const lastOrderRef = useRef<HTMLDivElement>(null);
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { sevenDaysAgo, today } = getDates();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [orderTabStatus, setOrderTabStatus] = useState<OrderTabStatus>(StatusFilters.NEW);
  const [openFilterMenu, setOpenFilterMenu] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<DateRanges>({
    StartDate: sevenDaysAgo,
    EndDate: today
  });
  const [statusLengths, setStatusLengths] = useState({
    new: 0,
    inProgress: 0,
    completed: 0
  });

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [maxPageNumber, setMaxPageNumber] = useState<number>(10);
  const [shopOrderFilters, setShopOrderFilters] = useState<ShopOrderFilters>({
    Status: StatusFilters.NEW,
    shopId: shop?.id || '',
    PageSize: '10',
    SearchText: '',
    StartDate: null,
    EndDate: null,
    SubStatus: [],
    sortOptions: [
      {
        sortBy:'OrderedDate',
        sortAscending: false
      }
    ]
  });
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(false);
  const [contentTopPadding, setContentTopPadding] = useState('');
  const HeaderRef = useRef<HTMLDivElement>(null);
  // const constructOrdersUrl = (params: Record<string, any>) => {
  //   const urlParams = new URLSearchParams();
  //   for (const [key, value] of Object.entries(params)) {
  //     if (key === 'SubStatus' && Array.isArray(value)) {
  //       value.forEach((subStatus) => urlParams.append(key, subStatus));
  //     } else {
  //       urlParams.append(key, value.toString());
  //     }
  //   }
  //   return `${devBaseUrl}/Orders?${urlParams.toString()}`;
  // };

  const fetchOrders = async (params: Record<string, any>, append = false) => {
    // const url = constructOrdersUrl({ shopId: shop?.id }); // Construct the URL based on params
    setLoadingOrders(true);
    try {
      const response = await axios.post(`${devBaseUrl}/Orders?shopId=${shop?.id}`, params, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data) {
        setFilteredOrders((prevOrders) => (append ? [...prevOrders, ...response.data.items] : response.data.items));
      }
    } catch (error) {
      setOpenSnackbar({
        open: true,
        description: `Something went wrong! Try again.`,
        severity: 'error'
      });
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    setFilteredOrders([]);
    const params: Record<string, any> = {
      ...shopOrderFilters,
      Status: mapOrderTabStatusToServerEnum(orderTabStatus),
      Page: 1,
      SubStatus: FinalFilters(activeFilters, orderTabStatus)
    };

    fetchOrders(params, false);
  }, [
    orderTabStatus,
    shopOrderFilters.Status,
    shopOrderFilters.shopId,
    shopOrderFilters.SearchText,
    shopOrderFilters.StartDate,
    shopOrderFilters.EndDate,
    shopOrderFilters.SubStatus,
    shopOrderFilters.sortOptions
  ]);

  useEffect(() => {
    const updateMaxPageNumber = () => {
      switch (orderTabStatus) {
        case StatusFilters.NEW:
          setMaxPageNumber(Math.floor(statusLengths.new / 10));
          break;
        case StatusFilters.IN_PROGRESS:
          setMaxPageNumber(Math.floor(statusLengths.inProgress / 10));
          break;
        case StatusFilters.COMPLETED:
          setMaxPageNumber(Math.floor(statusLengths.completed / 10));
          break;
        default:
          setMaxPageNumber(0);
          break;
      }
    };
    updateMaxPageNumber();
  }, [orderTabStatus, statusLengths]);

  const fetchOrderNumbers = async () => {
    try {
      const response = await axios.post(`${devBaseUrl}/Orders?shopId=${shop?.id}`,{}, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.data) {
        setStatusLengths({
          new: response.data.statusCounts.New,
          inProgress: response.data.statusCounts.InProgress,
          completed: response.data.statusCounts.Completed
        });
      }
    } catch (error) {
      console.log(error);
    } 
  };

  const mapOrderTabStatusToServerEnum = (orderTabStatus: OrderTabStatus) => {
    switch (orderTabStatus) {
      case StatusFilters.NEW:
        return 'New';
      case StatusFilters.IN_PROGRESS:
        return 'InProgress';
      case StatusFilters.COMPLETED:
        return 'Completed';
      default:
        return 'New';
    }
  };

  useEffect(() => {
    if (HeaderRef.current) {
      setContentTopPadding(`${HeaderRef.current.clientHeight}`);
    }
  }, [HeaderRef?.current?.clientHeight]);

  useEffect(() => {
    fetchOrderNumbers();
  }, []);

  useEffect(() => {
    const params: Record<string, any> = {
      ...shopOrderFilters,
      Status: mapOrderTabStatusToServerEnum(orderTabStatus),
      Page: currentPage,
      SubStatus: FinalFilters(activeFilters, orderTabStatus)
    };
    if (currentPage > 1) {
      fetchOrders(params, currentPage > 1);
    }
  }, [shopOrderFilters, currentPage, activeFilters, orderTabStatus]);

  useDebounce(
    () => {
      setShopOrderFilters({
        ...shopOrderFilters,
        SearchText: searchQuery
      });
    },
    300,
    [searchQuery]
  );

  useEffect(() => {
    if (query.ordercancelsuccess && query.refnumber) {
      setOpenSnackbar({
        open: true,
        description: `Order #${query.refnumber} has been cancelled `,
        severity: 'success'
      });

      const removeQueryParams = () => {
        router.replace(
          {
            pathname: `/${query.shopSlug}/sales`,
            query: {}
          },
          undefined,
          { shallow: true }
        );
      };

      const timeoutId = setTimeout(removeQueryParams, 5000);
      return () => clearTimeout(timeoutId);
    }
  }, [query.ordercancelsuccess, query.refnumber, query.shopSlug]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('PosCustomerId');
      localStorage.removeItem('cartId');
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const lastOrderEntry = entries[0];
        if (lastOrderEntry.isIntersecting && !loadingOrders && currentPage < maxPageNumber + 1) {
          setCurrentPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 1 }
    );

    if (lastOrderRef.current) {
      observer.observe(lastOrderRef.current);
    }

    return () => {
      if (lastOrderRef.current) {
        observer.unobserve(lastOrderRef.current);
      }
    };
  }, [loadingOrders, currentPage, maxPageNumber]);

  let content = (
    <ThemeProvider theme={theme}>
      <Box overflow={'auto'} width={'100%'}>
        {filteredOrders.map((order, index) => {
          return (
            <Box key={index} ref={lastOrderRef} marginBottom={index === filteredOrders.length - 1 ? '8rem' : 0}>
              <ShopOrderDetail order={order} />
            </Box>
          );
        })}
        {loadingOrders && <ProgressSpinner size="3rem" />}
      </Box>
    </ThemeProvider>
  );

  if (filteredOrders.length === 0 && !loadingOrders) {
    content = (
      <Box height="100%">
        <Stack p="2rem" alignItems="center" spacing="2rem">
          <EmptyClipboards />
          <Stack alignItems="center">
            <Heading size="lg" color={colorTokens.textPrimary}>
              No Orders
            </Heading>
            <Paragraph size="sm" textAlign="center" color={colorTokens.textSubtle}>
              It looks like you don't have any orders yet. Please check later.
            </Paragraph>
          </Stack>
        </Stack>
      </Box>
    );
  }

  return (
    <>
      <ShopAdminLayout>
        <ThemeProvider theme={theme}>
          <Box maxWidth={'430px'} margin={'0 auto'}>
            <Header onClick={(e) => e.stopPropagation()} ref={HeaderRef}>
              <OrderListTabs
                setActive={setOrderTabStatus}
                active={orderTabStatus}
                setActiveFilters={setActiveFilters}
                statusLengths={statusLengths}
                shopOrderFilters={shopOrderFilters}
                setShopOrderFilters={setShopOrderFilters}
                setDateRange={setDateRange}
                setCurrentPage={setCurrentPage}
              />
              <OrdersSearch
                dateRange={shopOrderFilters.StartDate?.length > 0 ? dateRange : null}
                onFilterClick={() => setOpenFilterMenu((prev) => !prev)}
                openFilterMenu={openFilterMenu}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                orderTabStatus={orderTabStatus}
                activeFilters={activeFilters}
                setActiveFilters={setActiveFilters}
                shopOrderFilters={shopOrderFilters}
                setShopOrderFilters={setShopOrderFilters}
              />
              {openFilterMenu && (
                <FilterMenuCard
                  status={orderTabStatus}
                  onClose={() => setOpenFilterMenu(false)}
                  shopOrderFilters={shopOrderFilters}
                  setShopOrderFilters={setShopOrderFilters}
                  activeFilters={activeFilters}
                  setActiveFilters={setActiveFilters}
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                />
              )}
            </Header>
            <Box paddingTop={`${contentTopPadding}px`} paddingBottom={'32px'}>
              {content}
            </Box>
            {/* <Box>
              <ButtonBox>
                <Fab onClick={() => setOpen(true)}>{<Add />}</Fab>
              </ButtonBox>
              <BottomSheet
                title={'Customer Details'}
                open={open}
                leftButton={
                  <StyledIconButton onClick={() => setOpen(false)}>
                    <CloseIcon />
                  </StyledIconButton>
                }
                bodyColor={colors.white}
                onClose={() => setOpen(false)}
                children={<GuestForm shopSlug={query?.shopSlug || ''} />}
              />
            </Box> */}
            {openSnackbar.open && (
              <>
                <SnackbarComponent
                  margin="70px 16px 0px 16px"
                  open={openSnackbar.open}
                  autoHideDuration={6000}
                  severity={openSnackbar.severity || 'success'}
                  onClose={() => {
                    setOpenSnackbar(defaultSnackbarStatus);
                  }}
                  description={openSnackbar.description}
                />
              </>
            )}
          </Box>
        </ThemeProvider>
      </ShopAdminLayout>
    </>
  );
};

export default AdminOrdersPage;

export const getServerSideProps: GetServerSideProps = withShopAdminLayout({
  getServerSideProps: async (context) => {
    const { accessToken } = await getAccessToken(context.req, context.res);
    return {
      props: { accessToken }
    };
  }
});

const Header = styled(Box)(() => ({
  position: 'fixed',
  boxSizing: 'border-box',
  backgroundColor: colors.white,
  width: '100%',
  top: '47px',
  left: '0',
  zIndex: '1000',
  boxShadow: ' 0px 6px 6px 0px rgba(141, 143, 168, 0.2)'
}));

// const CloseIcon = styled(Close)(() => ({
//   fill: colors.black
// }));

// const StyledIconButton = styled(ButtonBase)(() => ({
//   height: '100%',
//   width: '100%',
//   display: 'flex',
//   justifyContent: 'flex-start',
//   alignItems: 'center',
//   paddingLeft: '16px'
// }));

// const ButtonBox = styled(Box)`
//   position: fixed;
//   left: 8px;
//   bottom: 72px;
//   z-index: 500;
//   width: 100%;

//   @media (min-width: 1024px) {
//     position: fixed;
//     left: 33%;
//     bottom: 5%;
//     gap: 16px;
//     transform: translate(-50%, -50%);
//     width: auto;
//   }
// `;
