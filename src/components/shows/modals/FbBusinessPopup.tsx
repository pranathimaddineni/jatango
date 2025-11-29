import React, { FC, useState } from 'react';
import {
  Body1,
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Button,
  Paragraph,
  VStack
} from '@jatango/design';
import { Close } from '@jatango/icons';
import Link from 'next/link';

export type FbBusinessPopupProps = BottomSheetProps & {
  onConnect: () => void;
};

const FbBusinessPopup: FC<FbBusinessPopupProps> = ({ isOpen, onConnect, onClose, ...props }) => {
  const [connecting, setConnecting] = useState<boolean>(false);
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent minHeight="10rem" maxHeight="calc(100vh - 5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle pr="3rem">Setup JComments</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" pb="1rem">
          <VStack width="100%" flex="1" spacing="1rem">
            <Paragraph color="purple.800" bold>
              Connect a Meta Business Manager account to get started.
            </Paragraph>
            <Body1 color="gray.800" mb="0.5rem">
              Jatango uses Facebook&apos;s business tools to enable the JComments integration.
            </Body1>
            <Body1 color="gray.800" mb="0.5rem">
              You must link your Meta Business Manager account with Jatango. If you do not have a Business Manager
              account, you can create one at{' '}
              <Link href="https://business.facebook.com/overview/">business.facebook.com</Link>
            </Body1>
            <Body1 color="gray.800" mb="0.5rem">
              To read user comments, Jatango requests access to user content (comments) on your Facebook page.
            </Body1>
            <Body1 color="gray.800" mb="0.5rem">
              Jatango may also send Facebook Messenger messages on behalf of your page to remind users to checkout or
              signup for Jatango.
            </Body1>
            <Body1 color="gray.800" mb="0.5rem">
              Jatango does not store or retain any content from your page or users. For more information, please refer
              to our <Link href="https://business.facebook.com/overview/">privacy policy</Link> and{' '}
              <Link href="https://business.facebook.com/overview/">terms of service</Link>.
            </Body1>
            <Button
              type="submit"
              buttonSize="lg"
              variant="solid"
              width="100%"
              bg="#1877F2"
              isLoading={connecting}
              onPress={() => {
                setConnecting(true);
                onConnect();
              }}
            >
              Continue with Facebook
            </Button>
          </VStack>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default FbBusinessPopup;
