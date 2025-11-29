import {
  Alert,
  AlertBody,
  AlertContent,
  AlertFooter,
  AlertHeader,
  AlertOverlay,
  AlertProps,
  AlertTitle,
  Body1,
  Button,
  Paragraph
} from '@jatango/design';
import React, { FC, useRef } from 'react';

export type DisableJCommentsAlert = AlertProps & {
  message?: string | null;
};

export const JCommentsErrorAlert: FC<DisableJCommentsAlert> = ({ onClose, message, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>JComments Error</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Paragraph>
            It looks like there is a problem connecting to Facebook Live right now, JComments may temporarily not work.
          </Paragraph>
          {message && <Body1>{message}</Body1>}
        </AlertBody>
        <AlertFooter>
          <Button onPress={onClose} colorScheme="primary" variant="solid" flex="1">
            Ok
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default JCommentsErrorAlert;
