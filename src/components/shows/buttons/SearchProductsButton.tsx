import React, { FC } from 'react';
import { IconButton, IconButtonProps } from '@jatango/design';
import { Plus } from '@jatango/icons';

export type SearchProductsButtonProps = Omit<IconButtonProps, 'children'>;

const SearchProductsButton: FC<SearchProductsButtonProps> = (props) => (
  <IconButton
    filter="drop-shadow(0px 0px 24px rgba(17, 17, 17, 0.2))"
    size="4rem"
    borderRadius="full"
    colorScheme="primary"
    aria-label="Scan"
    {...props}
  >
    <Plus color="white" />
  </IconButton>
);

export default SearchProductsButton;
