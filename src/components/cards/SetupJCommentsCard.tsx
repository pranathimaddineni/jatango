import { Body1, Box, Button, Flex, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import React, { FC, useState } from 'react';
import { Messages } from '@jatango/icons';
import AboutJCommentsSheet from '@/components/shows/modals/AboutJCommentsSheet';
import FbBusinessPopup from '@/components/shows/modals/FbBusinessPopup';

export type SetupPaymentsCardProps = FlexProps & {
  onSetup: () => void;
};

const SetupJCommentsCard: FC<SetupPaymentsCardProps> = ({ onSetup, ...props }) => {
  const [aboutCommentsOpen, setAboutCommentsOpen] = useState<boolean>(false);
  const [fbBusinessPopup, setFbBusinessPopup] = useState<boolean>(false);
  return (
    <>
      <Flex
        bg="white"
        maxWidth="21rem"
        flexDirection="column"
        alignItems="left"
        padding="1rem"
        border="1px"
        borderColor="gray.300"
        borderRadius="md"
        id="features"
        {...props}
      >
        <VStack>
          <HStack alignItems="center">
            <Messages color="primary.500" size="2rem" />
            <Paragraph bold>Setup JComments</Paragraph>
          </HStack>
          <Body1 color="gray.800" mb="1rem">
            To enable customers to add items to their cart using the comments on Facebook Live, connect Jatango with
            your Meta Business Manager account.{' '}
            <Box as="span" color="primary.500" onClick={() => setAboutCommentsOpen(true)}>
              Learn more
            </Box>
          </Body1>
          <Button variant="solid" colorScheme="primary" onPress={() => setFbBusinessPopup(true)}>
            Connect with Facebook
          </Button>
        </VStack>
      </Flex>
      <AboutJCommentsSheet isOpen={aboutCommentsOpen} onClose={() => setAboutCommentsOpen(false)} />
      <FbBusinessPopup isOpen={fbBusinessPopup} onClose={() => setFbBusinessPopup(false)} onConnect={onSetup} />
    </>
  );
};

export default SetupJCommentsCard;
