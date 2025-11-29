import React, { FC } from 'react';
import { Body2, Flex, FlexProps, Heading5, VStack } from '@jatango/design';
import { CheckoutShipmentFragment, CheckoutShippingRateFragment } from '@/api';
import ShipmentLineItem from '@/components/checkout/cards/ShipmentCard/components/ShipmentLineItem';
import ShipmentRateItem from '@/components/checkout/cards/ShipmentCard/components/ShipmentRateItem';

export type ShipmentCardProps = FlexProps & {
  checkoutShipment?: CheckoutShipmentFragment | null;
  onSelectCheckoutShipmentShippingRate?: (
    shipment: CheckoutShipmentFragment,
    shippingRate: CheckoutShippingRateFragment
  ) => void;
};

const ShipmentCard: FC<ShipmentCardProps> = ({ checkoutShipment, onSelectCheckoutShipmentShippingRate, ...props }) => {
  return (
    <VStack bg="white" borderRadius="md" boxShadow="md" px="0.5rem" py="1rem" {...props}>
      <Flex alignItems="center" height="3rem" px="1rem">
        <VStack spacing="0.125rem">
          <Body2 bold>{checkoutShipment?.shop?.name}</Body2>
          <Body2>
            {checkoutShipment?.sourceShopLocation?.address?.cityLocality},{' '}
            {checkoutShipment?.sourceShopLocation?.address?.stateProvince}
          </Body2>
        </VStack>
        <Heading5 ml="auto">${checkoutShipment?.subtotal.amount}</Heading5>
      </Flex>
      <VStack spacing="0" borderRadius="sm" border="1px" borderColor="gray.300" overflow="hidden">
        {checkoutShipment?.checkoutShippingRates?.edges?.map((edge) => (
          <ShipmentRateItem
            key={edge.node.id}
            checkoutShippingRate={edge.node}
            isSelected={checkoutShipment?.selectedCheckoutShippingRateId === edge.node.id}
            onClick={() => onSelectCheckoutShipmentShippingRate?.(checkoutShipment, edge.node)}
          />
        ))}
      </VStack>
      <VStack spacing="0">
        {checkoutShipment?.checkoutShipmentLineItems?.edges?.map((edge) => (
          <ShipmentLineItem key={edge.node.id} checkoutLineItem={edge.node.checkoutLineItem} />
        ))}
      </VStack>
    </VStack>
  );
};

export default ShipmentCard;
