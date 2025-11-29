import React, { FC, useRef } from 'react';
import {
  Alert,
  AlertOverlay,
  AlertContent,
  AlertHeader,
  AlertTitle,
  AlertBody,
  Box,
  Paragraph,
  AlertFooter,
  Button,
  AlertProps
} from '@jatango/design';
import { useTranslation } from 'next-i18next';

export type DiscardProductAlertProps = AlertProps & {
  onDiscard: () => void;
};

const DiscardProductAlert: FC<DiscardProductAlertProps> = ({ onClose, onDiscard, ...props }) => {
  const { t } = useTranslation('products');
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle color="red.500">{t('dialogs.discard.title')}</AlertTitle>
        </AlertHeader>
        <AlertBody>
          <Box>
            <Paragraph>{t('dialogs.discard.content')}</Paragraph>
          </Box>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onClose} ref={leastDestructiveRef} variant="text">
            {t('dialogs.discard.actions.cancel')}
          </Button>
          <Button colorScheme="red" onPress={onDiscard}>
            {t('dialogs.discard.actions.discard')}
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default DiscardProductAlert;
