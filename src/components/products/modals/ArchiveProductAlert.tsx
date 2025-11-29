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
import { ProductFragment } from '@/api';

export type ArchiveProductAlertProps = AlertProps & {
  product: ProductFragment;
  onArchive: () => void | Promise<any>;
};

const ArchiveProductAlert: FC<ArchiveProductAlertProps> = ({ product, onClose, onArchive, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Archive Product</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              Are you sure you want to archive the product &quot;{product.name}&quot;? All inventory for this product
              will no longer be available and customers will no longer be able to purchase it. This cannot be undone.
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
                await onArchive();
              } finally {
                setLoading(false);
                onClose?.();
              }
            }}
            isLoading={loading}
          >
            Archive
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default ArchiveProductAlert;
