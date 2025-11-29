import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import React, { useState, FC } from 'react';
import FilterMenuCard from '../src/components/orders/search/filter/FilterMenuCard';
import { createTheme, ThemeProvider } from '@mui/material';
import OrdersSearch from '../src/components/orders/search/OrdersSearch';
import { OrderTabStatus } from '../src/pages/[shopSlug]/sales';

const theme = createTheme({});

interface SearchAndFilterProps {
  status: OrderTabStatus;
}

const SearchAndFilter: FC<SearchAndFilterProps> = ({ status }) => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div>
      <ThemeProvider theme={theme}>
        <OrdersSearch
          onFilterClick={() => setOpenMenu((prev) => !prev)}
          openFilterMenu={openMenu}
          searchQuery={''}
          setSearchQuery={function (query: string): void {
            throw new Error('Function not implemented.');
          }}
          dateRange={undefined}
        />
        {openMenu && <FilterMenuCard status={status} onClose={() => setOpenMenu(false)} />}
      </ThemeProvider>
    </div>
  );
};

// Given the seller is in the orders page
test('When Seller clicks on the Filter Icon button', async () => {
  render(<SearchAndFilter status="new" />);

  //  Then filter icon button is rendered
  const filterBtn = screen.getByRole('button');

  // When the user clicks on the filter icon button
  fireEvent.click(filterBtn);
  // Then the filter menu is rendered
  await screen.findByText('TIME RANGE');

  // When the user clicks on the filter icon button again
  fireEvent.click(filterBtn);
  // Then the filter menu is removed
  expect(screen.queryByText('TIME RANGE')).toBeNull();
});

// Given the seller is in the orders page
test('When Seller clicks on the Filter Icon button', async () => {
  render(<SearchAndFilter status="new" />);

  //  Then filter icon button is rendered
  const filterBtn = screen.getByRole('button');

  // When the user clicks on the filter icon button
  fireEvent.click(filterBtn);
  // Then the filter menu is rendered
  await screen.findByText('TIME RANGE');

  // When the user clicks on the document body
  fireEvent.click(document);
  // Then the filter menu is removed
  expect(screen.queryByText('TIME RANGE')).toBeNull();
});
