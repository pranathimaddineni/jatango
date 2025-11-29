import React from 'react';
import { css, IconButton, IconButtonProps, styled } from '@jatango/design';

export const TopBarButton = styled((props: IconButtonProps) => (
  <IconButton variant="icon" buttonSize="md" {...props} />
))(
  css({
    borderRadius: 'full'
  })
);

export default TopBarButton;
