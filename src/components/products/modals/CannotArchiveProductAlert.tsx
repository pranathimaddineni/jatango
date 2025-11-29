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
import { ProductFragment } from '@/api';
import React, { FC, useRef } from 'react';

export type CannotArchiveProductAlertProps = AlertProps & {
  product: ProductFragment;
};

const CannotArchiveProductAlert: FC<CannotArchiveProductAlertProps> = ({ product, onClose, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Cannot Archive Product</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              We&apos;re sorry, the product &quot;{product.name}&quot; cannot be archived because{' '}
              {product.quantity.reserved} are either reserved in a cart or part of an unfulfilled order. Please cancel
              or fulfill all orders and/or wait until the carts expire to archive this product.
            </Paragraph>
          </Box>
        </AlertBody>
        <AlertFooter>
          <Button flex="1" onPress={onClose} ref={leastDestructiveRef} colorScheme="red" variant="outline">
            Ok
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default CannotArchiveProductAlert;
