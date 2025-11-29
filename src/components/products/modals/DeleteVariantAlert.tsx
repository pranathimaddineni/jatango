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

export type DeleteProductAlertProps = AlertProps & {
  onDelete: () => void | Promise<any>;
};

const DeleteVariantAlert: FC<DeleteProductAlertProps> = ({ onClose, onDelete, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Delete Variant</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              Are you sure you want to delete this variant? All inventory for this variant will no longer be available
              and customers will no longer be able to purchase it. This cannot be undone.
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

export default DeleteVariantAlert;
