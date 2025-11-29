import React, { ReactNode, FC } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY!);

interface AppMockProps {
  children?: ReactNode;
}

const AppMock: FC<AppMockProps> = ({ children }) => {
  return <Elements stripe={stripePromise}>{children}</Elements>;
};

export default AppMock;
