import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TimeRangeSection from '../src/components/orders/search/filter/TimeRangeSection';
import { StatusFilters } from '@/MetaData';

// Given Seller is on the New Sub-Status
test('Given Seller is on the New Sub-Status', () => {
  // Time Range Section is rendered
  render(<TimeRangeSection status={StatusFilters.NEW} />);

  // and has the time range values “All Time” and “Custom”
  expect(screen.getByText('All Time')).toBeInTheDocument();
  expect(screen.getByText('Custom')).toBeInTheDocument();

  // And the default value is All Time
  expect(screen.getByDisplayValue('All Time')).toBeChecked();
});

// Given Seller is on the In Progress Sub-Status
test('Given Seller is on the In Progress Sub-Status', () => {
  // Time Range Section is rendered
  render(<TimeRangeSection status={StatusFilters.IN_PROGRESS} />);

  // and has the time range values “All Time” and “Custom”
  expect(screen.getByText('All Time')).toBeInTheDocument();
  expect(screen.getByText('Custom')).toBeInTheDocument();

  // And the default value is All Time
  expect(screen.getByDisplayValue('All Time')).toBeChecked();
});

// Given Seller is on the Complete Sub-Status
test('Given Seller is on the Complete Sub-Status', () => {
  // Time Range Section is rendered
  render(<TimeRangeSection status={StatusFilters.COMPLETED} />);

  // and has the time range values “Last 7 Days” “Current Month” “Last Month” “Year-to-Date" and “Custom”
  expect(screen.getByText('Last 7 Days')).toBeInTheDocument();
  expect(screen.getByText('Current Month')).toBeInTheDocument();
  expect(screen.getByText('Last Month')).toBeInTheDocument();
  expect(screen.getByText('Year-to-Date')).toBeInTheDocument();
  expect(screen.getByText('Custom')).toBeInTheDocument();

  // And the default value is Last 7 Days
  expect(screen.getByDisplayValue('Last 7 Days')).toBeChecked();
});
