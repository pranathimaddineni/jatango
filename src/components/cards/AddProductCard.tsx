import React, { FC } from 'react';
import { Flex, Body1, FlexProps, HStack, VStack, Button, Paragraph } from '@jatango/design';
import { Tag } from '@jatango/icons';

export type AddProductCardProps = FlexProps & {
  onAddProduct?: () => void;
};

const AddProductCard: FC<AddProductCardProps> = ({ onAddProduct, ...props }) => {
  return (
    <Flex
      bg="white"
      maxWidth="21rem"
      flexDirection="column"
      alignItems="left"
      padding="1rem"
      border="1px"
      borderColor="gray.300"
      borderRadius="md"
      id="features"
      {...props}
    >
      <VStack>
        <HStack alignItems="center">
          <Tag color="primary.500" size="2rem" />
          <Paragraph bold padding="0">
            Add a product
          </Paragraph>
        </HStack>
        <Body1 color="gray.800" mb="1rem">
          Add the first product to your shop so you can start selling live.
        </Body1>
        <Button variant="solid" colorScheme="primary" onPress={onAddProduct}>
          Add a product
        </Button>
      </VStack>
    </Flex>
  );
};

export default AddProductCard;
