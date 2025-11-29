import React, { FC } from 'react';
import { Box, Flex, FlexProps, Paragraph } from '@jatango/design';

export type SuggestedValueItemProps = FlexProps & {
  color?: string;
};

export const SuggestedValueItem: FC<SuggestedValueItemProps> = ({ color, children, ...props }) => (
  <Flex
    cursor="pointer"
    height="3.5rem"
    px="1.5rem"
    alignItems="center"
    borderBottom="1px"
    borderColor="gray.200"
    {...props}
  >
    {Boolean(color) && (
      <Box
        height="1.5rem"
        width="1.5rem"
        borderRadius="full"
        bg={color}
        mr="1rem"
        border="1px"
        borderColor="gray.100"
      />
    )}
    <Paragraph>{children}</Paragraph>
  </Flex>
);
