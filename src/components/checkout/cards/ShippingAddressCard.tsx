import React, { FC } from 'react';
import { Body1, Flex, FlexProps, VStack } from '@jatango/design';
import { ChevronRight } from '@jatango/icons';
import { AddressFragment } from '@/api';

export type ShippingAddressCardProps = FlexProps & {
  shippingAddress?: AddressFragment | null;
};

const ShippingAddressCard: FC<ShippingAddressCardProps> = ({ shippingAddress, ...props }) => (
  <Flex
    bg="white"
    borderRadius="md"
    boxShadow="md"
    height="6rem"
    px="1rem"
    cursor="pointer"
    alignItems="center"
    {...props}
  >
    <VStack spacing="0.25rem" mr="0.5rem" minWidth="0">
      <Body1 bold>Ship to</Body1>
      {shippingAddress ? (
        <VStack spacing="0.25rem">
          <Body1>{shippingAddress.name}</Body1>
          <Body1 overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
            {shippingAddress.line1} {shippingAddress.line2} {shippingAddress.line3} {shippingAddress.cityLocality},{' '}
            {shippingAddress.stateProvince} {shippingAddress.postalCode}
          </Body1>
        </VStack>
      ) : (
        <Body1>Add a shipping address</Body1>
      )}
    </VStack>
    <ChevronRight size="1.5rem" ml="auto" color="gray.500" />
  </Flex>
);

export default ShippingAddressCard;
