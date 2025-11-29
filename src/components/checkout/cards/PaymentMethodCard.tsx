import React, { FC } from 'react';
import { Body1, Flex, FlexProps, VStack } from '@jatango/design';
import { ChevronRight } from '@jatango/icons';
import { AddressFragment, CustomerPaymentMethodFragment } from '@/api';

export type PaymentMethodCardProps = FlexProps & {
  billingAddress?: AddressFragment | null;
  paymentMethod?: CustomerPaymentMethodFragment | null;
  onBillingAddress?: () => void;
  onPaymentMethod?: () => void;
};

const PaymentMethodCard: FC<PaymentMethodCardProps> = ({
  billingAddress,
  paymentMethod,
  onBillingAddress,
  onPaymentMethod,
  ...props
}) => (
  <VStack spacing="0" bg="white" borderRadius="md" boxShadow="md" {...props}>
    <Flex
      alignItems="center"
      height="4.5rem"
      px="1rem"
      borderBottom="1px"
      borderBottomColor="gray.300"
      cursor="pointer"
      onClick={onPaymentMethod}
    >
      <VStack spacing="0.25rem">
        <Body1 bold>Payment method</Body1>
        <Body1>
          {paymentMethod ? `${paymentMethod.brand} ending in ${paymentMethod.last4}` : 'Add a payment method'}
        </Body1>
      </VStack>
      <ChevronRight size="1.5rem" ml="auto" color="gray.500" />
    </Flex>
    <Flex alignItems="center" height="6rem" px="1rem" cursor="pointer" onClick={onBillingAddress}>
      <VStack spacing="0.25rem" mr="0.5rem" minWidth="0">
        <Body1 bold>Billing address</Body1>
        {billingAddress ? (
          <VStack spacing="0.25rem">
            <Body1>{billingAddress.name}</Body1>
            <Body1 overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
              {billingAddress.line1} {billingAddress.line2} {billingAddress.line3} {billingAddress.cityLocality},{' '}
              {billingAddress.stateProvince} {billingAddress.postalCode}
            </Body1>
          </VStack>
        ) : (
          <Body1>Select a billing address</Body1>
        )}
      </VStack>
      <ChevronRight size="1.5rem" ml="auto" color="gray.500" />
    </Flex>
  </VStack>
);

export default PaymentMethodCard;
