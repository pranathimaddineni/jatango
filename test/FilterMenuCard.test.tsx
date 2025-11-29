import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FilterMenuCard from '../src/components/orders/search/filter/FilterMenuCard';
import { StatusFilters } from '@/MetaData';

// Given New Tab is selected and filter icon button is clicked
test(' Given New Tab is selected and filter icon button is clicked', () => {
  render(<FilterMenuCard status={StatusFilters.NEW} />);

  // then Sub-Status section is NOT displayed
  expect(screen.queryByText('SUB-STATUS')).toBeNull();

  // and the Time Range section is displayed
  expect(screen.getByText('TIME RANGE')).toBeInTheDocument();
});

// Given In Progress Tab is selected and filter icon button is clicked
test('Given In Progress Tab is selected and filter icon button is clicked', () => {
  render(<FilterMenuCard status={StatusFilters.IN_PROGRESS} />);

  // then Sub-Status section is displayed
  expect(screen.getByText('SUB-STATUS')).toBeInTheDocument();

  // and the Time Range section is displayed
  expect(screen.getByText('TIME RANGE')).toBeInTheDocument();
});

// Given Completed Tab is selected and filter icon button is clicked
test('Given Completed Tab is selected and filter icon button is clicked', () => {
  render(<FilterMenuCard status={StatusFilters.COMPLETED} />);

  // then Sub-Status section is displayed
  expect(screen.getByText('SUB-STATUS')).toBeInTheDocument();

  // and the Time Range section is displayed
  expect(screen.getByText('TIME RANGE')).toBeInTheDocument();
});
