import React, { FC, ReactElement } from 'react';
import { HStack, FlexProps, Paragraph } from '@jatango/design';

export type ActionMenuItemProps = FlexProps & {
  icon?: ReactElement;
};

const ActionMenuItem: FC<ActionMenuItemProps> = ({ children, icon, color, ...props }) => (
  <HStack cursor="pointer" height="3.5rem" px="1.5rem" alignItems="center" spacing="1.5rem" {...props}>
    {icon && React.cloneElement(icon, { size: '1.5rem', color })}
    <Paragraph color={color}>{children}</Paragraph>
  </HStack>
);

export default ActionMenuItem;
