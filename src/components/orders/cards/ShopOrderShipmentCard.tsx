import React, { FC, useState } from 'react';
import { Body1, Body2, Box, Checkbox, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import { ColorOptionValue, OrderShipmentFragment, OrderShipmentLineItemFragment } from '@/api';

export type ShopOrderShipmentCardProps = FlexProps & {
  orderShipment: OrderShipmentFragment;
  fulfillmentDisabled?: boolean;
  onFulfill?: (orderShipmentLineItem: OrderShipmentLineItemFragment) => Promise<any> | void;
  onUnfulfill?: (orderShipmentLineItem: OrderShipmentLineItemFragment) => Promise<any> | void;
};

const ShopOrderShipmentCard: FC<ShopOrderShipmentCardProps> = ({
  orderShipment,
  fulfillmentDisabled,
  onFulfill,
  onUnfulfill,
  ...props
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  return (
    <VStack bg="white" borderRadius="md" boxShadow="md" padding="0.5rem" spacing="1rem" {...props}>
      <VStack padding="0.5rem">
        <VStack spacing="0.25rem">
          {Boolean(orderShipment.shippingMethod?.shippingRate?.__typename !== 'PickupShippingRate') && (
            <>
              <VStack spacing="0.25rem">
                <Paragraph bold>Ship From</Paragraph>
                <Body1>{orderShipment.sourceAddress.companyName ?? orderShipment.sourceAddress.name}</Body1>
                <Body1>
                  {orderShipment.sourceAddress.line1} {orderShipment.sourceAddress.line2}{' '}
                  {orderShipment.sourceAddress.cityLocality}, {orderShipment.sourceAddress.stateProvince}{' '}
                  {orderShipment.sourceAddress.postalCode}
                </Body1>
              </VStack>
              <VStack spacing="0.25rem">
                <Paragraph bold>Ship To</Paragraph>
                <Body1>
                  {orderShipment.destinationAddress.name} {orderShipment.destinationAddress.companyName}
                </Body1>
                <Body1>
                  {orderShipment.destinationAddress.line1} {orderShipment.destinationAddress.line2}{' '}
                  {orderShipment.destinationAddress.cityLocality}, {orderShipment.destinationAddress.stateProvince}{' '}
                  {orderShipment.destinationAddress.postalCode}
                </Body1>
              </VStack>
            </>
          )}
        </VStack>
        <VStack spacing="0.25rem">
          <Paragraph bold>Shipping Method</Paragraph>
          <Body1>
            {orderShipment.shippingMethod?.name} (
            {orderShipment?.shippingPrice?.amount === '0.00' ? 'Free' : '$' + orderShipment?.shippingPrice?.amount})
          </Body1>
          {orderShipment.shippingMethod?.shippingRate?.__typename === 'CarrierShippingRate' && (
            <Body1>
              {orderShipment.shippingMethod?.shippingRate?.shippingCarrierService?.name} -{' '}
              {orderShipment.shippingMethod?.shippingRate?.defaultShippingCarrierPackage?.name}
            </Body1>
          )}
          {orderShipment.shippingMethod?.shippingRate?.__typename === 'PickupShippingRate' && (
            <Body1>
              Pickup at: {orderShipment.destinationAddress.line1} {orderShipment.destinationAddress.line2}{' '}
              {orderShipment.destinationAddress.cityLocality}, {orderShipment.destinationAddress.stateProvince}{' '}
              {orderShipment.destinationAddress.postalCode}
            </Body1>
          )}
        </VStack>
      </VStack>
      <VStack>
        {orderShipment.orderShipmentLineItems?.nodes?.map((orderShipmentLineItem) => {
          const image =
            orderShipmentLineItem?.orderLineItem?.variant?.defaultImage?.thumbnailSrc ??
            orderShipmentLineItem?.orderLineItem?.variant?.product.defaultImage?.thumbnailSrc;

          const sourceLocationInventory =
            orderShipmentLineItem.orderLineItem?.variant?.inventoryItem?.locationInventories?.nodes?.find(
              (li) => li.shopLocationId == orderShipment.sourceShopLocationId
            );

          return (
            <HStack
              key={orderShipmentLineItem.id}
              alignItems="center"
              spacing="0.75rem"
              padding="0.5rem"
              borderRadius="md"
              border="1px"
              borderColor="gray.100"
              onClick={async () => {
                if (!fulfillmentDisabled) {
                  if (orderShipmentLineItem.fulfilledQuantity !== orderShipmentLineItem.totalQuantity) {
                    setLoading(true);
                    try {
                      await onFulfill?.(orderShipmentLineItem);
                    } finally {
                      setLoading(false);
                    }
                  } else {
                    setLoading(true);
                    try {
                      await onUnfulfill?.(orderShipmentLineItem);
                    } finally {
                      setLoading(false);
                    }
                  }
                }
              }}
            >
              {!fulfillmentDisabled && (
                <Checkbox
                  aria-label="Mark fulfilled"
                  colorScheme="primary"
                  isDisabled={loading}
                  isChecked={orderShipmentLineItem.fulfilledQuantity === orderShipmentLineItem.totalQuantity}
                />
              )}

              <Paragraph bold>{orderShipmentLineItem.totalQuantity}x</Paragraph>
              <Box
                size="4rem"
                borderRadius="md"
                bg="gray.500"
                backgroundImage={image && `url(${image})`}
                backgroundSize="cover"
                style={{ flexShrink: 0 }}
              />
              <VStack spacing="0.25rem" minWidth="0">
                <Body1 bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
                  {orderShipmentLineItem.orderLineItem.name}
                </Body1>
                <Body2 overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
                  {orderShipmentLineItem.orderLineItem?.variant?.inventoryItem?.sku}{' '}
                  {sourceLocationInventory?.stockLocation &&
                    `(Aisle: ${sourceLocationInventory?.stockLocation?.storageLocation2 || 'N/A'} Bin: ${
                      sourceLocationInventory?.stockLocation?.storageLocation1 || 'N/A'
                    })`}
                </Body2>
                <HStack spacing="0.1rem">
                  {orderShipmentLineItem?.orderLineItem?.variant?.optionValues?.nodes
                    ?.filter((v) => v!.__typename !== 'CustomizationOptionValue')
                    .map((v) => (
                      <HStack key={`${orderShipmentLineItem.id}-${v!.id}`} alignItems="center" spacing="0.5rem">
                        {v!.__typename === 'ColorOptionValue' ? (
                          <Box
                            size="1rem"
                            borderRadius="full"
                            bg={(v as ColorOptionValue).color}
                            borderWidth="1px"
                            borderColor="gray.300"
                            borderStyle="solid"
                          />
                        ) : null}
                        <Body1>{v!.label}</Body1>
                      </HStack>
                    ))}
                </HStack>
                {orderShipmentLineItem.orderLineItem.sku && (
                  <Body1 bold>{orderShipmentLineItem.orderLineItem.sku}</Body1>
                )}
                <Body2>${orderShipmentLineItem.orderLineItem.unitPrice.amount}</Body2>
                {Boolean(orderShipmentLineItem.orderLineItem.customizations?.nodes?.length) && (
                  <VStack spacing="0.5rem">
                    <Body2 bold>Customizations</Body2>
                    {orderShipmentLineItem.orderLineItem.customizations?.nodes?.map((c) => (
                      <Body2 key={`${c.orderLineItemId}-${c.customizationOptionId}-${c.index}`}>
                        {c.customizationOption.name}: {c.value}
                      </Body2>
                    ))}
                  </VStack>
                )}
              </VStack>
            </HStack>
          );
        })}
      </VStack>
    </VStack>
  );
};

export default ShopOrderShipmentCard;
