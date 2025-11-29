import React, { FC } from 'react';
import { IconButton, IconButtonProps } from '@jatango/design';
import { Scan } from '@jatango/icons';

export type ScanButtonProps = Omit<IconButtonProps, 'children'>;

const ScanButton: FC<ScanButtonProps> = (props) => (
  <IconButton
    filter="drop-shadow(0px 0px 24px rgba(17, 17, 17, 0.2))"
    size="4rem"
    borderRadius="full"
    colorScheme="primary"
    aria-label="Scan"
    {...props}
  >
    <Scan color="white" />
  </IconButton>
);

export default ScanButton;
