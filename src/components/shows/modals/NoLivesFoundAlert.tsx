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
  Body2,
  Box,
  Button,
  Paragraph
} from '@jatango/design';
import React, { FC, useRef } from 'react';
import { FbPageLivesFragment } from '@/api';

export type DisableJCommentsAlert = AlertProps & {
  pages: FbPageLivesFragment[];
  onReconnect: () => void;
};

export const NoLivesFoundAlert: FC<DisableJCommentsAlert> = ({ onClose, pages, onReconnect, ...props }) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>No Lives Found</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Paragraph>We&apos;re sorry, we couldn&apos;t find any Facebook Lives on your account.</Paragraph>
          <Body1 bold>Please go live on one of the following pages:</Body1>
          <Body1>
            <Box as="ul">
              {pages.map((page) => (
                <Box key={page.id} as="li">
                  {page.name}
                </Box>
              ))}
            </Box>
          </Body1>
          <Body2 color="gray.700">
            Don&apos;t see the page you are looking for? Please reconnect your Meta Business Manager account to update
            the list of pages.
          </Body2>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onReconnect} colorScheme="primary" variant="outline" flex="1">
            Reconnect Facebook
          </Button>
          <Button onPress={onClose} colorScheme="primary" variant="solid" flex="1">
            Ok
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default NoLivesFoundAlert;
