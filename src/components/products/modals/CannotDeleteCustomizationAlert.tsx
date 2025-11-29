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

export type CannotDeleteCustomizationAlertProps = AlertProps;

const CannotDeleteCustomizationAlert: FC<CannotDeleteCustomizationAlertProps> = ({ onClose, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">Cannot Delete Customization</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>
              This customization cannot be deleted because customers have already purchased a customized version of the
              product.
            </Paragraph>
          </Box>
        </AlertBody>
        <AlertFooter>
          <Button flex="1" onPress={onClose} ref={leastDestructiveRef} variant="outline" colorScheme="red">
            Ok
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default CannotDeleteCustomizationAlert;
