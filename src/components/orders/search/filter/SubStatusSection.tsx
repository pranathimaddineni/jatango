import React, { FC, useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Overline } from '../../../../theme/text-variants';
import { colorTokens } from '../../../../theme/color-tokens';
import FilterChip from '../../../../componentsV2/chips/FilterChip';
import { StatusFilters, SubStatusFilters } from '@/MetaData';
import { OrderTabStatus } from '../../../../pages/[shopSlug]/sales';
interface SubStatusSectionProps {
  status: OrderTabStatus;
  setShopOrderFilters?: (filters: any) => void;
  shopOrderFilters?: any;
  activeFilters?: any;
  setActiveFilters?: (filters: any) => void;
}

export const getSubStatuses = (substatus: string) => {
  switch (substatus) {
    case SubStatusFilters.PARTIALLY_PICKED:
      return 'PartiallyPicked';
    case SubStatusFilters.READY_FOR_PACKING:
      return 'ReadyForPacking';
    case SubStatusFilters.READY_TO_PRINT_LABEL:
      return 'ReadyToPrintLable';
    case SubStatusFilters.PARTIALLY_SHIPPED:
      return 'PartiallyShipped';
    case SubStatusFilters.IN_TRANSIT:
      return 'InTransit';
    case SubStatusFilters.DELIVERED:
      return 'Delivered';
    case SubStatusFilters.FULFILLED:
      return 'Fulfilled';
    case SubStatusFilters.CANCELED:
      return 'Canceled';
    default:
      return '';
  }
};

export const InProgressSubStatus = [
  SubStatusFilters.PARTIALLY_PICKED,
  SubStatusFilters.READY_FOR_PACKING,
  SubStatusFilters.READY_TO_PRINT_LABEL,
  SubStatusFilters.PARTIALLY_SHIPPED
];
export const CompletedSubStatus = [
  SubStatusFilters.IN_TRANSIT,
  SubStatusFilters.DELIVERED,
  SubStatusFilters.FULFILLED,
  SubStatusFilters.CANCELED
];

export const FinalFilters = (filters: any[], status: OrderTabStatus) => {
  switch (status) {
    case StatusFilters.IN_PROGRESS:
      const inProgressFilters = InProgressSubStatus.map(getSubStatuses);
      return filters.filter((filter) => inProgressFilters.includes(filter));
    case StatusFilters.COMPLETED:
      const completedFilters = CompletedSubStatus.map(getSubStatuses);
      return filters.filter((filter) => completedFilters.includes(filter));
    default:
      return [];
  }
};

const SubStatusSection: FC<SubStatusSectionProps> = ({
  status,
  setShopOrderFilters,
  shopOrderFilters,
  activeFilters,
  setActiveFilters
}) => {
  const subStatusOptions =
    status === StatusFilters.IN_PROGRESS
      ? InProgressSubStatus
      : status === StatusFilters.COMPLETED
      ? CompletedSubStatus
      : null;

      const handleActiveFilters = (filter: string) => {
        const newFilter = getSubStatuses(filter);
        let updatedFilters;
      
        if (activeFilters.includes(newFilter)) {
          updatedFilters = activeFilters.filter((f: string) => f !== newFilter);
        } else {
          updatedFilters = [...new Set([...activeFilters, newFilter])];
        }
      
        if (setActiveFilters && updatedFilters.length !== activeFilters.length) {
          setActiveFilters(updatedFilters);
        }
      };
      
  useEffect(() => {
    if (activeFilters) {
      if (shopOrderFilters && setShopOrderFilters) {
        setShopOrderFilters({ ...shopOrderFilters, SubStatus: FinalFilters(activeFilters, status) });
      }
    }
  }, [activeFilters, status]);

  return (
    <>
      {subStatusOptions && (
        <Box>
          <Box>
            <Overline
              size="md"
              color={colorTokens.textSubtle}
              marginBottom="16px"
              fontWeight="semibold"
              letterSpacing="0.8px"
              margin="0"
            >
              SUB-STATUS
            </Overline>
            <Stack direction="row" flexWrap="wrap" columnGap="8px" rowGap="16px" padding="8px 0 16px 0">
              {subStatusOptions?.map((subStatus, index) => (
               <FilterChip
               key={index}
               label={subStatus}
               handleClick={() => handleActiveFilters(subStatus)}
               active={activeFilters?.includes(getSubStatuses(subStatus))}
             />
              ))}
            </Stack>
          </Box>
        </Box>
      )}
    </>
  );
};

export default SubStatusSection;
