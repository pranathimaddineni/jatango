import React, { FC, useState } from 'react';
import FailureStateUI from '../../../src/components/POSPayments/paymentMethod/FailureStateUI';
import ProcessingOrderUI from '../../../src/components/POSPayments/paymentMethod/ProcessingOrderUI';
import AppMock from './AppMock';
import CardPaymentFormMock from './CardPaymentFormMock';

interface PaymentMethodMockProps {
  setFormValid?: boolean;
  setFailedState?: boolean;
}

const PaymentMethodMock: FC<PaymentMethodMockProps> = ({ setFormValid, setFailedState }) => {
  const [placingOrder, setPlacingOrderState] = useState<boolean>(false);
  const [orderState, setOrderState] = useState<'draft' | 'success' | 'failure'>('draft');

  return (
    <AppMock>
      <ProcessingOrderUI placingOrder={placingOrder} />
      {
        orderState === 'failure' &&
        <FailureStateUI />
      }
      <CardPaymentFormMock
        setFailedState={setFailedState}
        setFormValid={setFormValid}
        setPlacingOrderState={setPlacingOrderState}
        setOrderState={setOrderState}
      />
    </AppMock>
  );
};

export default PaymentMethodMock;
