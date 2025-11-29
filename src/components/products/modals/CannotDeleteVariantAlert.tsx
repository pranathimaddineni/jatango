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
import React, { FC, useRef } from 'react';
import { VariantFragment } from '@/api';

export type CannotDeleteProductAlertProps = AlertProps & {
  variant: VariantFragment;
};

const CannotDeleteVariantAlert: FC<CannotDeleteProductAlertProps> = ({ onClose, variant, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Cannot Delete Variant</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              We&apos;re sorry, this variant cannot be deleted because {variant.quantity.reserved} are either reserved
              in a cart or part of an unfulfilled order. Please cancel or fulfill all orders and/or wait until the carts
              expire to delete this variant.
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

export default CannotDeleteVariantAlert;
