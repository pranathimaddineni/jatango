import React, { ChangeEvent, Dispatch, FC, SetStateAction, useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

import Input from '../../../componentsV2/inputs/Input';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { colors } from '../../../theme/colors';
import GhostIconButton from '../../../componentsV2/buttons/IconButtons/GhostIconButton';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import { formatDateToLongString } from '@/DateUtils';
import { StatusFilters } from '../../../MetaData';
import { CompletedSubStatus, FinalFilters, InProgressSubStatus, getSubStatuses } from './filter/SubStatusSection';
import FilterChip from '../../../componentsV2/chips/FilterChip';
import { OrderTabStatus } from '../../../pages/[shopSlug]/sales';

interface OrdersSearchProps {
  onFilterClick?: () => void;
  openFilterMenu?: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  dateRange: any;
  orderTabStatus: OrderTabStatus;
  activeFilters: string[];
  setActiveFilters?: Dispatch<SetStateAction<string[]>>;
  shopOrderFilters?: any;
  setShopOrderFilters?: (filters: any) => void;
}

const OrdersSearch: FC<OrdersSearchProps> = ({
  onFilterClick,
  openFilterMenu,
  searchQuery,
  setSearchQuery,
  dateRange,
  orderTabStatus,
  activeFilters,
  setActiveFilters,
  shopOrderFilters,
  setShopOrderFilters
}) => {
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSearchQuery(e.target.value);
  };
  const subStatusOptions =
    orderTabStatus === StatusFilters.IN_PROGRESS
      ? InProgressSubStatus
      : orderTabStatus === StatusFilters.COMPLETED
      ? CompletedSubStatus
      : null;
  const handleRemoveSelected = (filterToRemove: string) => {
    const updatedActiveFilters = activeFilters.filter((f: string) => f !== filterToRemove);
    setActiveFilters?.(updatedActiveFilters);

    const updatedShopOrderFilters = {
      ...shopOrderFilters,
      SubStatus: FinalFilters(updatedActiveFilters, orderTabStatus)
    };
    setShopOrderFilters?.(updatedShopOrderFilters);
  };

  // useEffect(() => {
  //   if (dateRange) {
  //     if (orderTabStatus !== StatusFilters.NEW && activeFilters.length > 0) {
  //       setContentTopPadding?.('203px');
  //     } else {
  //       setContentTopPadding?.('165px');
  //     }
  //   } else {
  //     setContentTopPadding?.('136px')
  //   }
  // }, [dateRange, orderTabStatus, activeFilters.length]);

  return (
    <Container>
      <Stack direction="row" columnGap="8px">
        <Input
          margin="0"
          label="Search"
          placeholder="Name, order #, email, or phone"
          shrinkLabel
          startIcon={<SearchIcon />}
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <GhostIconButton
          data-testid="filterBtn"
          size="large"
          onClick={onFilterClick}
          active={openFilterMenu}
          disableFocusShadow
        >
          <FilterIcon />
        </GhostIconButton>
      </Stack>
      {dateRange && (
        <Paragraph size="sm" padding="4px 8px 0 8px" color={colorTokens.textSubtle}>
          From {formatDateToLongString(dateRange.StartDate)} to {formatDateToLongString(dateRange.EndDate)}
        </Paragraph>
      )}
      {orderTabStatus !== StatusFilters.NEW && activeFilters.length > 0 && (
        <Stack direction="row" flexWrap="wrap" columnGap="8px" rowGap="16px" paddingTop="8px">
          {subStatusOptions?.map((selectedstatus, index) => {
            const isStatusActive = activeFilters?.includes(getSubStatuses(selectedstatus));
            return (
              isStatusActive && (
                <FilterChip
                  key={index}
                  label={selectedstatus}
                  selectedFilter={isStatusActive}
                  removeSelected={() => handleRemoveSelected(getSubStatuses(selectedstatus))}
                />
              )
            );
          })}
        </Stack>
      )}
    </Container>
  );
};

export default OrdersSearch;

const Container = styled(Box)(() => ({
  padding: '16px 8px 8px 8px',
  boxShadow: '0px 1px 6px 0px rgba(141,143,168, 0.2)',
  marginTop: '3px'
}));

const SearchIcon = styled(SearchOutlinedIcon)(() => ({
  fill: colors.black
}));

const FilterIcon = styled(FilterAltOutlinedIcon)(() => ({
  fill: colors.black
}));