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
  HStack
} from '@jatango/design';
import React, { FC } from 'react';
import LiveItem from '@/components/shows/LiveItem';
import { FbLiveFragment } from '@/api';

export type DisableJCommentsAlert = AlertProps & {
  live: FbLiveFragment;
  onEnable?: () => void;
  loading?: boolean;
};

export const FoundLiveAlert: FC<DisableJCommentsAlert> = ({ onClose, live, onEnable, loading, ...props }) => {
  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent>
        <AlertHeader>
          <AlertTitle>Facebook Live</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Body1>We found the following Facebook Live, you are ready to enable JComments.</Body1>
          <HStack width="100%" alignItems="center">
            <LiveItem live={live} isSelected={true} minWidth="10rem" flex={1} />
          </HStack>
        </AlertBody>
        <AlertFooter>
          <Button onPress={onEnable} isLoading={loading} colorScheme="primary" variant="solid" flex="1">
            Enable JComments
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default FoundLiveAlert;
