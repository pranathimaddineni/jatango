import React, { FC } from 'react';
import { Button, ButtonProps, Center } from '@jatango/design';
import { Plus } from '@jatango/icons';

export type BottomBarAddButtonProps = Omit<ButtonProps, 'children'>;

export const BottomBarAddButton: FC<BottomBarAddButtonProps> = (props) => (
  <Button p="0" variant="text" flex="1" borderRadius="0" height="100%" {...props}>
    <Center bg="primary.500" height="28px" width="38px" borderRadius="sm">
      <Plus size="22px" color="white" />
    </Center>
  </Button>
);

export default BottomBarAddButton;
