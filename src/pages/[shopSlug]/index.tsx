import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { ShopAdminLayout } from '@/layouts/ShopAdminLayout';
import {
  fbBusinessAccountsByShopSlugQuery,
  shopPaymentAccountsBySlugQuery,
  shopProductsByShopSlugQuery,
  shopShowsByShopSlugQuery,
  useShopBySlug,
  useGetTotalShopRevenue
} from '@/api';
// import SellerWelcomeCard from '@/components/cards/SellerWelcomeCard';
// import SetupPaymentsCard from '@/components/cards/SetupPaymentsCard';
// import AddProductCard from '@/components/cards/AddProductCard';
// import CreateShowCard from '@/components/cards/CreateShowCard';
// import ManagePaymentsCard from '@/components/cards/ManagePayments';
// import ViewOrdersCard from '@/components/cards/ViewOrdersCard';
// import SetupJCommentsCard from '@/components/cards/SetupJCommentsCard';
// import JCommentsCard from '@/components/cards/JCommentsCard';
// import JCommentsSettingsSheet from '@/components/shows/modals/JCommentsSettingsSheet';

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Card from '../../componentsV2/cards/Card';
import { Paragraph } from '../../theme/text-variants';
import Money from '@/img/money.svg';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import Tag from '../../componentsV2/Tag';
import { OptionTabs } from '../../componentsV2/Tabs/OptionTabs';
import axios from 'axios';
import { devBaseUrl } from '@/RestAPI';
import { getAccessToken } from '@auth0/nextjs-auth0';
import { TagProps } from '../../componentsV2/Tag';
import ProgressSpinner from '../../components/ProgressSpinner';
import HomePagePlaceholderUI from '../../componentsV2/homepage/HomePagePlaceholderUI';

const theme = createTheme({});

const AdminHomePage: Page<{ accessToken: string }> = ({ accessToken }) => {
  const { query, push } = useRouter();
  // const { paymentAccounts } = useShopPaymentAccountsBySlug(query.shopSlug as string);
  // const [manageJComments, setManageJComments] = useState<boolean>(false);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { revenue } = useGetTotalShopRevenue(shop?.id as string);
  const [selectedTab, setSelectedTab] = useState(1);

  // const { shows } = useShopShows(shop?.id!, {
  //   skip: !Boolean(shop?.id)
  // });
  // const { data } = useFbBusinessAccountByShopQuery({
  //   variables: { shopId: shop?.id! },
  //   skip: !Boolean(shop)
  // });
  // const { products } = useShopProducts(shop?.id!, { skip: !Boolean(shop?.id) });
  // const { pushCreateShow } = useShowModalRoutes();
  // const { loginWithFbBusiness } = useAuth();

  // const hasActivePaymentAccount = Boolean(paymentAccounts.find((a) => a.status !== PaymentAccountStatus.DISABLED));

  const [orders, setOrders] = useState<{
    items: any[];
    statusCounts: {
      New?: number;
      InProgress?: number;
      Completed?: number;
    };
  }>();

  const [loadingOrders, setLoadingOrders] = useState(false);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const getOnlyPast24HourOrders = (items: any) => {
    const statusCounts = {
      New: 0,
      InProgress: 0,
      Completed: 0
    };

    const filteredOrders = items.filter((order: any) => {
      const time = new Date(order.OrderedDate).getTime(); // Ordered date in milliseconds
      const isRecent = isWithinPast24Hours(time); // Check if the order is recent

      if (isRecent) {
        (statusCounts as any)[order.Status] = (statusCounts as any)[order.Status] + 1;
      }
      return isRecent;
    });

    return {
      orders: filteredOrders,
      statusCounts: statusCounts
    };
  };

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const response = await axios.post(
        `${devBaseUrl}/Orders?shopId=${shop?.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
      if (response.data) {
        setLoadingOrders(false);
        const recentOrders = getOnlyPast24HourOrders(response.data.items);
        setOrders({
          items: recentOrders?.orders,
          statusCounts: {
            ...recentOrders.statusCounts
          }
        });
      }
    } catch (error) {
      setLoadingOrders(false);
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const mapStatusToTag: { [key: string]: TagProps['variant'] } = {
    New: 'default',
    InProgress: 'accent',
    Completed: 'success'
  };

  function convertMilliseconds(milliseconds: number): string {
    const MS_IN_SECOND = 1000;
    const MS_IN_MINUTE = MS_IN_SECOND * 60;
    const MS_IN_HOUR = MS_IN_MINUTE * 60;
    const MS_IN_DAY = MS_IN_HOUR * 24;
    const MS_IN_WEEK = MS_IN_DAY * 7;
    const MS_IN_MONTH = MS_IN_DAY * 30; // Approximation (30 days)
    const MS_IN_YEAR = MS_IN_DAY * 365; // Approximation (365 days)

    const formatTime = (value: number, unit: string): string => {
      return `${value} ${unit}${value === 1 ? '' : 's'}`;
    };

    if (milliseconds < MS_IN_MINUTE) {
      const seconds = Math.floor(milliseconds / MS_IN_SECOND);
      return formatTime(seconds, 'second');
    } else if (milliseconds < MS_IN_HOUR) {
      const minutes = Math.floor(milliseconds / MS_IN_MINUTE);
      return formatTime(minutes, 'minute');
    } else if (milliseconds < MS_IN_DAY) {
      const hours = Math.floor(milliseconds / MS_IN_HOUR);
      return formatTime(hours, 'hour');
    } else if (milliseconds < MS_IN_WEEK) {
      const days = Math.floor(milliseconds / MS_IN_DAY);
      return formatTime(days, 'day');
    } else if (milliseconds < MS_IN_MONTH) {
      const weeks = Math.floor(milliseconds / MS_IN_WEEK);
      return formatTime(weeks, 'week');
    } else if (milliseconds < MS_IN_YEAR) {
      const months = Math.floor(milliseconds / MS_IN_MONTH);
      return formatTime(months, 'month');
    } else {
      const years = Math.floor(milliseconds / MS_IN_YEAR);
      return formatTime(years, 'year');
    }
  }

  function isWithinPast24Hours(timeInMilliseconds: number): boolean {
    const now = Date.now(); // Current time in milliseconds
    const twentyFourHoursAgo = now - 24 * 60 * 60 * 1000; // 24 hours ago in milliseconds

    return timeInMilliseconds >= twentyFourHoursAgo && timeInMilliseconds <= now;
  }

  useEffect(() => {
    const redirectUrl = `/${query.shopSlug}/incomplete`;
    if (shop?.shopSetupLastCompleted !== 'COMPLETED') {
      push(redirectUrl);
    }
  }, [shop]);

  return (
    <ThemeProvider theme={theme}>
      <Box>
        <OptionTabs value={selectedTab} onChange={handleTabChange} tabs={['Shop', 'Dashboard', 'Resources']} />

        {selectedTab === 0 ? (
          <Stack p="16px">
            <HomePagePlaceholderUI />
          </Stack>
        ) : selectedTab === 1 ? (
          <Stack p="16px" gap="16px">
            <Card padding="16px" header={{ title: 'STORE ANALYTICS', backgroundColor: colors.blue500 }}>
              <Stack width="140px">
                <Card padding="8px">
                  <Stack>
                    <Stack direction="row">
                      <Paragraph size="sm" color={colors.gray700}>
                        Total Revenue
                      </Paragraph>
                      <Money />
                    </Stack>
                    <Stack direction="row">
                      <Paragraph
                        size="lg"
                        color={colorTokens.textPrimary}
                        alignItems="center"
                        justifyContent="space-between"
                        width="100%"
                      >
                        ${revenue?.amount ?? 0}
                      </Paragraph>
                      {/* <Stack direction="row" alignItems="center">
                    <ArrowUpIcon />
                    <Paragraph size="sm" color={colorTokens.textSuccess}>
                      %
                    </Paragraph>
                  </Stack> */}
                    </Stack>
                  </Stack>
                </Card>
              </Stack>
            </Card>

            <Card
              header={{
                title: 'RECENT SALES',
                backgroundColor: colors.orange500,
                button: {
                  text: 'View All',
                  onClick: () => push(`/${query?.shopSlug}/orders`)
                }
              }}
            >
              <Stack>
                {loadingOrders ? (
                  <Stack p="16px">
                    <ProgressSpinner />
                  </Stack>
                ) : (
                  <>
                    <Stack direction="row" justifyContent="space-between" width="100%" p="8px 24px">
                      <Stack>
                        <Paragraph size="lg" color={colorTokens.textPrimary} textAlign="center">
                          {orders?.statusCounts.New ?? 0}
                        </Paragraph>
                        <Paragraph size="sm" textAlign="center">
                          New
                        </Paragraph>
                      </Stack>

                      <Stack>
                        <Paragraph size="lg" color={colorTokens.textAccent} textAlign="center">
                          {orders?.statusCounts.InProgress ?? 0}
                        </Paragraph>
                        <Paragraph size="sm" textAlign="center">
                          In Progress
                        </Paragraph>
                      </Stack>

                      <Stack>
                        <Paragraph size="lg" color={colorTokens.textSuccess} textAlign="center">
                          {orders?.statusCounts.Completed ?? 0}
                        </Paragraph>
                        <Paragraph size="sm" textAlign="center">
                          Completed
                        </Paragraph>
                      </Stack>
                    </Stack>

                    {orders?.items.map((order, index) => {
                      const time = new Date(order.OrderedDate).getTime();
                      const now = Date.now();
                      const elapsedTime = now - time;
                      const readableTime = convertMilliseconds(elapsedTime);
                      const moreThanOneOrder = orders.items.length > 1;
                      const isEvenIndex = index % 2 === 0;

                      return (
                        <OrderRow key={index} isEven={isEvenIndex} hasMultipleOrders={moreThanOneOrder}>
                          <Stack p="8px 16px" direction="row" gap="16px" alignItems="center">
                            <Paragraph size="sm" color={colors.black}>
                              #{order.OrderNumber}
                            </Paragraph>
                            <Stack flexGrow={1}>
                              <Paragraph size="md">{order.CustomerName}</Paragraph>
                              <Paragraph size="xs" color={colors.gray700}>
                                {readableTime} ago
                              </Paragraph>
                            </Stack>
                            <Tag
                              variant={mapStatusToTag[order.Status as 'New' | 'InProgress' | 'Completed']}
                              label={order.Status === 'InProgress' ? 'In Progress' : order.Status}
                            />
                            <Paragraph size="md" color={colors.black}>
                              ${order.Total}
                            </Paragraph>
                          </Stack>
                        </OrderRow>
                      );
                    })}
                  </>
                )}
              </Stack>
            </Card>
          </Stack>
        ) : (
          <Stack p="16px">{/* //content of resources tab here */}</Stack>
        )}
      </Box>
    </ThemeProvider>

    // <VStack alignItems="center" p="1rem" pb="6rem">
    //   <SellerWelcomeCard />
    //   {!hasActivePaymentAccount ? (
    //     <SetupPaymentsCard onSetup={() => push(`/${query.shopSlug}/settings/payments`)} />
    //   ) : (
    //     <ManagePaymentsCard onManage={() => push(`/${query.shopSlug}/settings/payments`)} />
    //   )}
    //   {products.length === 0 && (
    //     <AddProductCard onAddProduct={() => push(`/${query.shopSlug}/products/create`)} />
    //   )}
    //   {process.env.NEXT_PUBLIC_ENABLE_JCOMMENTS &&
    //     (!data?.fbBusinessAccountByShop ? (
    //       <SetupJCommentsCard
    //         onSetup={() => loginWithFbBusiness({ returnTo: `/${shop?.slug}`, shopId: shop?.id! })}
    //       />
    //     ) : (
    //       <JCommentsCard onManage={() => setManageJComments(true)} />
    //     ))}
    //   {shows.length === 0 ? (
    //     <CreateShowCard onCreateShow={pushCreateShow} />
    //   ) : (
    //     <ViewOrdersCard onViewOrders={() => push(`/${query.shopSlug}/sales`)} />
    //   )}
    //   <JCommentsSettingsSheet shopId={shop?.id!} isOpen={manageJComments} onClose={() => setManageJComments(false)} />
    // </VStack>
  );
};

AdminHomePage.layout = (props) => <ShopAdminLayout lockBodyScroll={false} {...props} />;

export default AdminHomePage;

export const getServerSideProps = withShopAdminLayout({
  getServerSideProps: async (context) => {
    const { accessToken } = await getAccessToken(context.req, context.res);
    return {
      props: { accessToken }
    };
  },
  translations: ['cards'],
  queries: [
    shopPaymentAccountsBySlugQuery,
    shopProductsByShopSlugQuery,
    shopShowsByShopSlugQuery,
    fbBusinessAccountsByShopSlugQuery
  ]
});

const OrderRow = styled(Box)<{ isEven: boolean; hasMultipleOrders: boolean }>`
  background-color: ${({ isEven, hasMultipleOrders, theme }) =>
    hasMultipleOrders && isEven ? colors.gray50 : 'inherit'};
`;
