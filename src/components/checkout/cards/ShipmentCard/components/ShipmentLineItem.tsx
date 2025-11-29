import React, { FC } from 'react';
import { Body1, Body2, Box, Flex, FlexProps, Heading6, HStack, Paragraph, VStack } from '@jatango/design';
import { CheckoutLineItemFragment } from '@/api';

export type ShipmentItemProps = FlexProps & {
  checkoutLineItem: CheckoutLineItemFragment;
};

const ShipmentLineItem: FC<ShipmentItemProps> = ({ checkoutLineItem, ...props }) => {
  const variant = checkoutLineItem.variant;

  return (
    <HStack px="1rem" py="0.5rem" alignItems="center" spacing="1rem" {...props}>
      <Box
        size="5rem"
        borderRadius="md"
        bg="gray.500"
        backgroundImage={
          variant?.product?.defaultImage?.thumbnailSrc &&
          `url(${checkoutLineItem.variant?.product?.defaultImage?.thumbnailSrc})`
        }
        backgroundSize="cover"
      />
      <VStack spacing="0.5rem" flex="1" minWidth="0">
        <VStack spacing="0.3rem" minWidth="0">
          <Body1 bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
            {variant?.product?.name}
          </Body1>
          <Flex alignItems="center">
            <Body1 bold color="gray.800">
              ${variant?.prices?.price}
            </Body1>
          </Flex>
        </VStack>
        {Boolean(checkoutLineItem?.customizations?.nodes?.length) && (
          <VStack spacing="0.25rem">
            <Body1>Customizations</Body1>
            {checkoutLineItem.customizations?.nodes?.map((c) => (
              <Body2 key={`${c.checkoutLineItemId}-${c.customizationOptionId}-${c.index}`}>
                {c.customizationOption.name}: {c.value}
              </Body2>
            ))}
          </VStack>
        )}
        <Flex alignItems="center">
          <Paragraph bold>{checkoutLineItem.totalQuantity} in cart</Paragraph>
          <Heading6 ml="auto" color="primary.500">
            ${(parseFloat(variant?.prices.price ?? '0') * checkoutLineItem.totalQuantity).toFixed(2)}
          </Heading6>
        </Flex>
      </VStack>
    </HStack>
  );
};

export default ShipmentLineItem;
