import { Body, Checkbox, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';

import React, { FC } from 'react';

export type LiveItemProps = FlexProps & {
  live: any;
  isSelected: boolean;
};

const LiveItem: FC<LiveItemProps> = ({ live, isSelected, ...props }) => (
  <HStack
    spacing="1rem"
    py="0.5rem"
    px="1rem"
    minWidth="20rem"
    height="5rem"
    borderRadius="md"
    bg="white"
    alignItems="center"
    cursor="nter"
    boxShadow="sm"
    {...props}
  >
    <VStack spacing="0.5rem" flex="1" minWidth="0">
      <Paragraph bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
        {live?.description}
      </Paragraph>
      <Body>{live?.status}</Body>
    </VStack>
  </HStack>
);

export default LiveItem;
