import { Body1, Caption1, Flex, FlexProps, VStack } from '@jatango/design';
import { CustomerFragment } from '@/api';
import React, { FC } from 'react';
import { ChevronRight } from '@jatango/icons';

export type CustomerDetailsCardProps = FlexProps & {
  customer?: CustomerFragment | null;
};

const CustomerDetailsCard: FC<CustomerDetailsCardProps> = ({ customer, ...props }) => (
  <Flex
    bg="white"
    borderRadius="md"
    boxShadow="md"
    height="7.5rem"
    px="1rem"
    cursor="pointer"
    alignItems="center"
    {...props}
  >
    <VStack spacing="0.25rem" mr="0.5rem" minWidth="0">
      <Body1 bold>Customer details</Body1>
      {customer?.name && customer?.email ? (
        <VStack spacing="0.2rem">
          <Body1>{customer?.name}</Body1>
          <Body1>{customer?.email}</Body1>
          <Body1>{customer?.phone}</Body1>
        </VStack>
      ) : (
        <VStack spacing="0.2rem">
          <Body1>Add customer details</Body1>
          <Caption1>Add your contact information for the order</Caption1>
        </VStack>
      )}
    </VStack>
    <ChevronRight size="1.5rem" ml="auto" color="gray.500" />
  </Flex>
);

export default CustomerDetailsCard;
