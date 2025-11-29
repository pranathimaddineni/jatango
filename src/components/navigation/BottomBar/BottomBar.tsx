import { HStack, HStackProps } from '@jatango/design';
import React, { FC } from 'react';

export type BottomBarProps = HStackProps;

const BottomBar: FC<BottomBarProps> = ({ children, ...props }) => {
  return (
    <HStack
      position="fixed"
      bottom="0"
      left="0"
      right="0"
      width="100%"
      height="3.5rem"
      bg="white"
      spacing="0"
      boxShadow="0px 0px 16px rgba(17, 17, 17, 0.1)"
      paddingBottom="4px"
      zIndex={100}
      {...props}
    >
      {children}
    </HStack>
  );
};

export default BottomBar;
