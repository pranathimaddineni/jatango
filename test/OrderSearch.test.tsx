import { ThemeProvider, createTheme } from '@mui/material';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { FC, useState } from 'react';
import OrdersSearch from '../src/components/orders/search/OrdersSearch';

const theme = createTheme({});

const SearchAndFilter: FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div>
      <ThemeProvider theme={theme}>
        <OrdersSearch 
          setSearchQuery={setSearchQuery}
          searchQuery={searchQuery}
        />
      </ThemeProvider>
    </div>
  );
};

test('When Seller uses the search bar', async () => {
  render(<SearchAndFilter />);

  // Then the search bar is rendered
  const searchInput = screen.getByPlaceholderText('Name, order #, email, or phone') as HTMLInputElement;

  // When the user types in the search bar
  fireEvent.change(searchInput, { target: { value: 'Order123' } });

  // Then the search query is updated
  expect(searchInput.value).toBe('Order123');
});