import React, { FC, useRef } from 'react';
import {
  Alert,
  AlertBody,
  AlertContent,
  AlertFooter,
  AlertHeader,
  AlertOverlay,
  AlertProps,
  AlertTitle,
  Button,
  Paragraph
} from '@jatango/design';

export type DisableJCommentsAlert = AlertProps & {
  onDisable: () => void;
  loading?: boolean;
};

export const DisableJCommentsAlert: FC<DisableJCommentsAlert> = ({ onClose, onDisable, loading, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>Disable JComments</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Paragraph>
            Are you sure you want to disable JComments? Customers will no longer be able to add products to their cart
            using comments.
          </Paragraph>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onClose} ref={leastDestructiveRef} colorScheme="primary" variant="outline" flex="1">
            Cancel
          </Button>
          <Button onPress={onDisable} isLoading={loading} colorScheme="primary" variant="solid" flex="1">
            Disable
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default DisableJCommentsAlert;
