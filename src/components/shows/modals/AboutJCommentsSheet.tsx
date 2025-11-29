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
  Paragraph,
  VStack
} from '@jatango/design';
import Link from 'next/link';
import React, { FC } from 'react';
import { Close } from '@jatango/icons';

export type AboutJCommentsSheetProps = BottomSheetProps;

const AboutJCommentsSheet: FC<AboutJCommentsSheetProps> = ({ isOpen, onClose, ...props }) => {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="98%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle mr="3rem">About JComments</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column">
          <VStack spacing="0.75rem" pb="2rem">
            <Paragraph bold>What is JComments?</Paragraph>
            <Body1>
              JComments is an exciting, new feature of Jatango that allows your customers to add items to their cart
              just by typing a comment!
            </Body1>
            <Paragraph bold>Setting up JComments</Paragraph>
            <Body1>
              To use JComments as a Seller, you must first link your Meta Business Manager account with Jatango and give
              us access to your Facebook pages.
            </Body1>
            <Body1>
              Jatango requires a Meta Business Manager account so we can send Facebook Messenger messages on behalf of
              your business.
            </Body1>
            <Body1>
              If you don&apos;t have a Meta Business Manager account, you can create one at{' '}
              <Link href="https://business.facebook.com/overview/">business.facebook.com</Link>.
            </Body1>

            <Paragraph bold>Enabling JComments</Paragraph>
            <Body1>
              You can enable JComments when creating a show or on any existing show by checking &quot;Enable
              JComments&quot;.
            </Body1>
            <Body1>
              If you are already live on Facebook, Jatango will automatically detect your current live. If you have
              multiple lives, you will be prompted to select one.
            </Body1>
            <Paragraph bold>Disabling JComments</Paragraph>
            <Body1>
              When you end your live on Facebook, JComments will automatically stop about 10 minutes after the live
              ends.
            </Body1>
            <Paragraph bold>How JComments Work</Paragraph>
            <Body1>Each product you add to the show will be assigned a unique number such as &quot;J12&quot;.</Body1>
            <Body1>
              When customers post a comment containing the number for a specific product, it will automatically be added
              to their cart.
            </Body1>
            <Body1>
              Customers will also receive a confirmation via Facebook Messenger with a link to the product and their
              cart to checkout.
            </Body1>
            <Paragraph bold>Working with Color and Size</Paragraph>
            <Body1>
              For products with multiple styles such as color and or size, customers can add the specific color/size
              they want after the number.
            </Body1>
            <Body1>
              For example, to reserve product &quot;J7&quot; in Large and Red, a customer would type &quot;J7 L
              Red&quot;
            </Body1>
            <Body1>
              If the color and size the customer is looking for is not available, they will receive a Facebook Messenger
              message with a link to the product so they can add a different color and size to cart.
            </Body1>
            <Paragraph bold>Logging Customers into Jatango</Paragraph>
            <Body1>
              To add items to their cart and reserve them, customers must have a Jatango account and be logged in. They
              can login by clicking the link sent to them in Facebook Messenger, or by typing the comment
              &quot;JLOGIN&quot;.
            </Body1>
            <Body1>
              We recommend having the customers type &quot;JLOGIN&quot; at the beginning of a show to make sure they are
              logged in.
            </Body1>
          </VStack>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default AboutJCommentsSheet;
