import React, { FC, useState } from 'react';
import { Body1, Box, Button, Flex, FlexProps, HStack, Paragraph, VStack } from '@jatango/design';
import { Messages } from '@jatango/icons';
import AboutJCommentsSheet from '@/components/shows/modals/AboutJCommentsSheet';

export type JCommentsCardProps = FlexProps & {
  onManage?: () => void;
};

const JCommentsCard: FC<JCommentsCardProps> = ({ onManage, ...props }) => {
  const [aboutCommentsOpen, setAboutCommentsOpen] = useState<boolean>(false);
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
            <Paragraph bold>JComments</Paragraph>
          </HStack>
          <Body1 color="gray.800" mb="1rem">
            JComments is enabled for your account, customers on Facebook Live can now add items to their cart with just
            a comment.{' '}
            <Box as="span" color="primary.500" onClick={() => setAboutCommentsOpen(true)}>
              Learn more
            </Box>
          </Body1>
          <Button variant="solid" colorScheme="primary" onPress={onManage}>
            JComments Settings
          </Button>
        </VStack>
      </Flex>
      <AboutJCommentsSheet isOpen={aboutCommentsOpen} onClose={() => setAboutCommentsOpen(false)} />
    </>
  );
};

export default JCommentsCard;
