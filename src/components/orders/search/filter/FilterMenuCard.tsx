import React, { FC, useEffect } from 'react';
import CustomCard from '../../../cards/Card';
import Box from '@mui/material/Box';
import { createTheme, ThemeProvider, TypographyProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import { colorTokens } from '../../../../theme/color-tokens';
import TimeRangeSection from './TimeRangeSection';
import SubStatusSection from './SubStatusSection';
import { OrderTabStatus } from '../../../../pages/[shopSlug]/sales';
import useMediaQuery from '@mui/material/useMediaQuery';
import SortBySection from './SortBySection';

interface FilterMenuCardProps {
  status: OrderTabStatus;
  onClose?: () => void;
  setShopOrderFilters?: (filters: any) => void;
  shopOrderFilters?: any;
  activeFilters?: any;
  setActiveFilters?: (filters: any) => void;
  dateRange?: any;
  setDateRange?: (dates: any) => void;
}

const theme = createTheme({});
const FilterMenuCard: FC<FilterMenuCardProps> = ({
  status,
  onClose,
  setShopOrderFilters,
  shopOrderFilters,
  activeFilters,
  setActiveFilters,
  dateRange,
  setDateRange
}) => {
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      e.stopPropagation();
      onClose?.();
    };

    document.addEventListener('click', (e) => {
      handleDocumentClick(e);
    });

    return () => {
      document.removeEventListener('click', (e) => {
        handleDocumentClick(e);
      });
    };
  }, []);

  const iphoneSeSize = useMediaQuery('(max-height:667px)');
  return (
    <ThemeProvider theme={theme}>
      <Container>
        <CustomCard borderRadius="0" contentPadding="8px 16px">
          <Box width="100%" overflow="scroll" height={iphoneSeSize && status !== 'New' ? '45vh' : 'auto'}>
            <SortBySection setShopOrderFilters={setShopOrderFilters} shopOrderFilters={shopOrderFilters} />

            <SubStatusSection
              status={status}
              setShopOrderFilters={setShopOrderFilters}
              shopOrderFilters={shopOrderFilters}
              activeFilters={activeFilters}
              setActiveFilters={setActiveFilters}
            />
            <TimeRangeSection
              status={status}
              setShopOrderFilters={setShopOrderFilters}
              shopOrderFilters={shopOrderFilters}
              dateRange={dateRange}
              setDateRange={setDateRange}
            />
          </Box>
        </CustomCard>
      </Container>
    </ThemeProvider>
  );
};

export default FilterMenuCard;

const Container = styled(Box)(() => ({
  position: 'fixed',
  right: 0
}));

export const formLabelTypographyProps: TypographyProps = {
  variant: 'body1',
  fontSize: '16px',
  color: colorTokens.textDefault,
  lineHeight: '24px',
  letterSpacing: '0',
  fontFamily: 'Inter'
};
