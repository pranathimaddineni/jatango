import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import SubStatusSection from '../src/components/orders/search/filter/SubStatusSection';
import { StatusFilters } from '@/MetaData';

// Given Seller is on the In Progress Sub-Status
test('Given Seller is on the In Progress Sub-Status', () => {
  // Sub-Status Section is rendered
  render(<SubStatusSection status={StatusFilters.IN_PROGRESS} />);

  // and has the sub-statuses “Ready for Packing”, “Ready to Print Label”, “Partially Picked”, and “Partially Shipped”
  expect(screen.getByText('Ready for Packing')).toBeInTheDocument();
  expect(screen.getByText('Ready to Print Label')).toBeInTheDocument();
  expect(screen.getByText('Partially Picked')).toBeInTheDocument();
  expect(screen.getByText('Partially Shipped')).toBeInTheDocument();
});

// Given Seller is on the Completed Sub-Status
test('Given Seller is on the Completed Sub-Status', () => {
  // Sub-Status Section is rendered
  render(<SubStatusSection status={StatusFilters.COMPLETED} />);

  // and has the sub-statuses “Ready for Packing”, “Ready to Print Label”, “Partially Picked”, and “Partially Shipped”
  // and has the sub-statuses “In Transit”, “Delivered”, “Fulfilled”, and “Canceled”
  expect(screen.getByText('In Transit')).toBeInTheDocument();
  expect(screen.getByText('Delivered')).toBeInTheDocument();
  expect(screen.getByText('Fulfilled')).toBeInTheDocument();
  expect(screen.getByText('Canceled')).toBeInTheDocument();
});
