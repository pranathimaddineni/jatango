import React, { FC } from 'react';
import { Body, Box, BoxProps, Paragraph } from '@jatango/design';
import { ShopFragment } from '@/api';

export type ShopItemProps = BoxProps & {
  shop: ShopFragment;
};

const ShopItem: FC<ShopItemProps> = ({ shop, ...props }) => (
  <Box height="4rem" py="2" bg="white" boxShadow="md" borderRadius="md" padding="1rem" marginBottom='8px' cursor="pointer" {...props}>
    <Paragraph bold mb="1rem">
      {shop.name}
    </Paragraph>
    <Body>{shop.description || shop.slug}</Body>
  </Box>
);

export default ShopItem;
