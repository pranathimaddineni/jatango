import {
  Alert,
  AlertBody,
  AlertContent,
  AlertFooter,
  AlertHeader,
  AlertOverlay,
  AlertProps,
  AlertTitle,
  Box,
  Button,
  Paragraph
} from '@jatango/design';
import React, { FC, useRef, useState } from 'react';

export type DeleteCustomizationAlertProps = AlertProps & {
  onDelete: () => void | Promise<any>;
};

const DeleteCustomizationAlert: FC<DeleteCustomizationAlertProps> = ({ onClose, onDelete, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Delete Customization</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              Are you sure you want to delete this customization option? If deleted, customers will no longer be able to
              customize this product.
            </Paragraph>
          </Box>
        </AlertBody>
        <AlertFooter>
          <Button flex="1" onPress={onClose} ref={leastDestructiveRef} variant="text">
            Cancel
          </Button>
          <Button
            flex="1"
            colorScheme="red"
            onPress={async () => {
              try {
                setLoading(true);
                await onDelete();
              } finally {
                setLoading(false);
                onClose?.();
              }
            }}
            isLoading={loading}
          >
            Delete
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default DeleteCustomizationAlert;
