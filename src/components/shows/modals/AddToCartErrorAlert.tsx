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
import { AddVariantToCartError } from '@/api';

export type AddToCartErrorModalProps = AlertProps & {
  error?: AddVariantToCartError | null;
};

function getErrorMessage(error: AddVariantToCartError): string {
  switch (error.__typename) {
    case 'ItemAlreadyInCartError':
      return 'Item already in cart.';
    case 'OutOfStockError':
      return 'Looks like someone else got this item first! Better luck next time.';
    default:
      return 'Error adding to cart, please try again later.';
  }
}

export const AddToCartErrorAlert: FC<AddToCartErrorModalProps> = ({ onClose, error, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  let message = 'Error adding to cart.';
  if (error) message = getErrorMessage(error);

  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>Unable to add to cart</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Paragraph>{message}</Paragraph>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onClose} ref={leastDestructiveRef} colorScheme="primary" variant="solid" width="9rem">
            Ok
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default AddToCartErrorAlert;
