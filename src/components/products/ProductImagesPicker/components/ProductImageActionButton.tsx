import React, { FC } from 'react';
import { IconButton, IconButtonProps } from '@jatango/design';
import { Close, Plus } from '@jatango/icons';

export type ProductImageActionButtonProps = Omit<IconButtonProps, 'children'> & {
  action: 'add' | 'remove';
  actionButtonSize: 'lg' | 'sm';
};

const ProductImageActionButton: FC<ProductImageActionButtonProps> = ({ action, actionButtonSize, ...props }) => (
  <IconButton
    colorScheme={action === 'add' ? 'primary' : 'gray'}
    size={actionButtonSize === 'lg' ? '6' : '5'}
    p="0.125rem"
    borderRadius="full"
    boxShadow="0px 0px 8px rgba(17, 17, 17, 0.15);"
    position="absolute"
    bottom={actionButtonSize === 'lg' ? -10 : -8}
    right={actionButtonSize === 'lg' ? -10 : -8}
    {...props}
  >
    {action === 'add' ? <Plus color="white" /> : <Close color="white" />}
  </IconButton>
);

export default ProductImageActionButton;
