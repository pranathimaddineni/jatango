import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PaymentMethodMock from './mock/components/PaymentMethodMock';
import AppMock from './mock/components/AppMock';

test('Complete Order Button is disabled by default', () => {
    render(
        <AppMock>
            <PaymentMethodMock />
        </AppMock>
    );

    expect(screen.getByText('Complete Order')).toBeDisabled();
});

test('Given All Card Info is filled but incorrectly', () => {
    render(
        <AppMock>
            <PaymentMethodMock setFormValid setFailedState/>
        </AppMock>
    );

    // App Enables Complete Order Button
    expect(screen.getByText('Complete Order')).toBeEnabled();
    // When Seller clicks on Complete Order button
    fireEvent.click(screen.getByText('Complete Order'));
    // The Processing UI is rendered
    expect(screen.getByText('Processing', { exact: false })).toBeInTheDocument();
    // Payment Failed UI is rendered
    expect(screen.getByText('Payment Failed', { exact: false })).toBeInTheDocument();
});