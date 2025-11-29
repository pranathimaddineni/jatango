import { Body, Checkbox, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import { ShopFragment } from '@/api';
import React, { FC } from 'react';

export type ShopItemProps = FlexProps & {
  shop: ShopFragment;
  isSelected: boolean;
};

const ShopItem: FC<ShopItemProps> = ({ shop, isSelected, ...props }) => (
  <HStack
    spacing="1rem"
    py="0.5rem"
    px="1rem"
    minWidth="20rem"
    height="5rem"
    borderRadius="md"
    bg="white"
    alignItems="center"
    cursor="pointer"
    boxShadow="sm"
    {...props}
  >
    <Checkbox colorScheme="primary" aria-label={shop.name ?? 'affiliate page'} isChecked={isSelected} />
    <VStack spacing="0.5rem" flex="1" minWidth="0">
      <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
        {shop.name}
      </Paragraph>
      <Body>{shop.slug}</Body>
    </VStack>
  </HStack>
);

export default ShopItem;
