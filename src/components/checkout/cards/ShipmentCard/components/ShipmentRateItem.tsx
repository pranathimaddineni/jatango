import React, { FC } from 'react';
import { Body2, Checkbox, Flex, FlexProps, VStack } from '@jatango/design';
import { format } from 'date-fns';
import { CheckoutShippingRateFragment } from '@/api';

export type ShipmentRateItemProps = FlexProps & {
  checkoutShippingRate: CheckoutShippingRateFragment;
  isSelected?: boolean;
};

const ShipmentRateItem: FC<ShipmentRateItemProps> = ({ checkoutShippingRate, isSelected, ...props }) => (
  <Flex height="5rem" alignItems="center" px="1rem" bg={isSelected ? 'purple.50' : 'white'} cursor="pointer" {...props}>
    <Checkbox isChecked={isSelected} aria-label={checkoutShippingRate?.shippingMethod?.name} colorScheme="primary" />
    <VStack spacing="0.125rem" ml="1rem">
      <Body2 bold>{checkoutShippingRate.shippingMethod?.name}</Body2>
      {Boolean(checkoutShippingRate.estimatedDeliveryDate) && (
        <Body2 bold color="green.600">
          Arrives {format(new Date(checkoutShippingRate.estimatedDeliveryDate!), 'MMM. dd')}
        </Body2>
      )}
      <Body2 bold color="gray.800">
        {checkoutShippingRate.price.amount === '0.00' ? 'Free' : '$' + checkoutShippingRate.price.amount}
      </Body2>
    </VStack>
  </Flex>
);

export default ShipmentRateItem;
