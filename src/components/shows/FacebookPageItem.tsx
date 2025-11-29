import { Body, Checkbox, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import React, { FC } from 'react';

export type FacebookPageItemProps = FlexProps & {
  page: any;
  isSelected: boolean;
};

const FacebookPageItem: FC<FacebookPageItemProps> = ({ page, isSelected, ...props }) => (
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
    <Checkbox colorScheme="primary" aria-label={page.name} isChecked={isSelected} />
    <VStack spacing="0.5rem" flex="1" minWidth="0">
      <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
        {page.name}
      </Paragraph>
    </VStack>
  </HStack>
);

export default FacebookPageItem;
