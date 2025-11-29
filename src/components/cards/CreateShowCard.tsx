import React, { FC } from 'react';
import { Flex, Body1, FlexProps, HStack, VStack, Button, Paragraph } from '@jatango/design';
import { Video } from '@jatango/icons';

export type CreateShowCardProps = FlexProps & {
  onCreateShow?: () => void;
};

const CreateShowCard: FC<CreateShowCardProps> = ({ onCreateShow, ...props }) => {
  return (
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
          <Video color="primary.500" size="2rem" />
          <Paragraph bold padding="0">
            Create a show
          </Paragraph>
        </HStack>
        <Body1 color="gray.800" mb="1rem">
          Create your first show to start selling your products across social media.
        </Body1>
        <Button variant="solid" colorScheme="primary" onPress={onCreateShow}>
          Create a show
        </Button>
      </VStack>
    </Flex>
  );
};

export default CreateShowCard;
