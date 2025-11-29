import React, { FC, useRef, useState } from 'react';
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

export type CancelOrderAlertProps = AlertProps & {
  onCancelOrder?: () => Promise<void> | void;
};

const CancelOrderAlert: FC<CancelOrderAlertProps> = ({ onClose, onCancelOrder, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Cancel order</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Paragraph>
            Are you sure you want to cancel this order? The customer will be automatically refunded.
          </Paragraph>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onClose} ref={leastDestructiveRef} variant="text">
            Cancel
          </Button>
          <Button
            colorScheme="red"
            isLoading={loading}
            width="9.5rem"
            onPress={async () => {
              setLoading(true);
              try {
                await onCancelOrder?.();
              } finally {
                setLoading(false);
              }
            }}
          >
            Cancel Order
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default CancelOrderAlert;
