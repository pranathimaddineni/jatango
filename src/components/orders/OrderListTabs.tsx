import Box from '@mui/material/Box';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';

import { FC, useMemo } from 'react';
import { Paragraph } from '@/theme/text-variants';
import { colors } from '@/theme/colors';
import { colorTokens } from '@/theme/color-tokens';
import { StatusFilters, TimeRangeFilters } from '@/MetaData';
import { useRouter } from 'next/router';
import { OrderTabStatus } from '../../pages/[shopSlug]/sales';
import { getDates } from '../../DateUtils';

interface OrderListTabsProps {
  active: OrderTabStatus;
  setActive: (value: OrderTabStatus) => void;
  setDateRange?: (dates: any) => void;
  setActiveFilters?: (filters: any) => void;
  setShopOrderFilters?: (filters: any) => void;
  setCurrentPage?: (currentpage: number) => void;
  shopOrderFilters?: any;
  statusLengths: {
    new: number;
    inProgress: number;
    completed: number;
  };
}

const OrderListTabs: FC<OrderListTabsProps> = ({
  active,
  setActive,
  statusLengths,
  shopOrderFilters,
  setShopOrderFilters,
  setDateRange,
  setCurrentPage
}) => {
  const theme = useMemo(() => createTheme(), []);

  const { query, push, pathname } = useRouter();
  const { shopSlug } = query;
  const { sevenDaysAgo, today } = getDates();

  const Tabs = [
    {
      title: StatusFilters.NEW,
      value: statusLengths.new ? statusLengths.new : 0
    },
    {
      title: StatusFilters.IN_PROGRESS,
      value: statusLengths.inProgress ? statusLengths.inProgress : 0
    },
    {
      title: StatusFilters.COMPLETED,
      value: statusLengths.completed ? statusLengths.completed : 0
    }
  ];

  const handleActiveTab = (title: string) => {
    // Clear any previously selected time range options on tab change"
    // push({
    //   pathname: `/${shopSlug}/orders`,
    //   query: {}
    // });
    setActive(title as OrderTabStatus);
    setCurrentPage?.(1);
    if (shopOrderFilters && setShopOrderFilters) {
      const updatedShopOrderFilters = { ...shopOrderFilters, Status: title as StatusFilters };
      if ('SubStatus' in updatedShopOrderFilters) {
        delete updatedShopOrderFilters.SubStatus;
      }
      if ('StartDate' in updatedShopOrderFilters && title !== StatusFilters.COMPLETED) {
        delete updatedShopOrderFilters.StartDate;
      } else if (title === StatusFilters.COMPLETED) {
        updatedShopOrderFilters.StartDate = sevenDaysAgo;
        setDateRange?.({
          StartDate: sevenDaysAgo,
          EndDate: today
        });
      }
      if ('EndDate' in updatedShopOrderFilters && title !== StatusFilters.COMPLETED) {
        delete updatedShopOrderFilters.EndDate;
      } else if (title === StatusFilters.COMPLETED) {
        setDateRange?.({
          StartDate: sevenDaysAgo,
          EndDate: today
        });
        updatedShopOrderFilters.EndDate = today;
      }
      if(title === StatusFilters.COMPLETED) {
        updatedShopOrderFilters.sortOptions = [{ sortBy: 'LastUpdatedDate', sortAscending: false }];
      }
      else {
        updatedShopOrderFilters.sortOptions = [{ sortBy: 'OrderedDate', sortAscending: false }];
      }
      setShopOrderFilters(updatedShopOrderFilters);
    }
  };

  return (
    <>
      <ThemeProvider theme={theme}>
        <Box display={'flex'} justifyContent={'center'}>
          {Tabs.map((tab, index) => {
            return (
              <TabSegment key={index} onClick={() => handleActiveTab(tab.title)} isActive={active === tab.title}>
                <Paragraph
                  fontWeight={'semibold'}
                  size={'sm'}
                  marginTop={'12px'}
                  color={active === tab.title ? colors.purple500 : colors.white}
                  textAlign={'center'}
                >
                  {tab.title}
                </Paragraph>
                <OrderCount isActive={active === tab.title}>
                  <Paragraph
                    fontWeight={'semibold'}
                    size={'sm'}
                    color={active === tab.title ? colors.white : colors.purple500}
                  >
                    {tab.value}
                  </Paragraph>
                </OrderCount>
              </TabSegment>
            );
          })}
        </Box>
      </ThemeProvider>
    </>
  );
};

export default OrderListTabs;

const TabSegment = styled(Box)<{ isActive: boolean }>`
  position: relative;
  cursor: pointer;
  width: 124.67px;
  height: 53px;
  background-color: ${({ isActive }) => (isActive ? colors.white : colors.purple500)};
  display: flex;
  border: 1px solid ${colorTokens.borderSubtle};
  border-bottom: none;
  border-top-left-radius: 8px;
  border-top-right-radius: 10px;
  justify-content: center;
  box-shadow: rgba(141, 143, 168, 0.22);
  align-items: center;
  margin-right: 4px;
  margin-left: 4px;
  margin-top: 10px;
  margin-bottom: -3px;
`;

const OrderCount = styled(Box)<{ isActive: boolean }>`
  height: 21px;
  background-color: ${({ isActive }) => (isActive ? colors.purple500 : colors.white)};
  padding: 0 5.5px;
  display: flex;
  top: 0%;
  right: 0%;
  justify-content: center;
  border-top-right-radius: 8px;
  border-bottom-left-radius: 8px;
  position: absolute;
`;
