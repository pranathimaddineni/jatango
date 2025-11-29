import React, { FC } from 'react';
import { Flex, FlexProps, Paragraph } from '@jatango/design';
import { ChevronRight } from '@jatango/icons';

export type CategoryMenuProps = FlexProps & {
  hasChildren?: boolean;
};

export const CategoryMenuItem: FC<CategoryMenuProps> = ({ children, hasChildren, ...props }) => {
  return (
    <Flex cursor="pointer" height="3.5rem" px="5" alignItems="center" {...props}>
      <Paragraph>{children}</Paragraph>
      {hasChildren && <ChevronRight size="1.5rem" ml="auto" color="gray.500" />}
    </Flex>
  );
};

export default CategoryMenuItem;
