import React, { FC } from 'react';
import { Flex, HStack, VStack, Box, Button, HeadingProps, Heading, styled, css, FlexProps } from '@jatango/design';
import SuccessfulPurchase from '../img/successful-purchase.svg';
import { ChevronRight } from '@jatango/icons';
import { useAuth } from '@/lib';
import { useRouter } from 'next/router';

const Title = styled((props: HeadingProps) => <Heading level={2} {...props} />)(
  css({
    background: 'linear-gradient(0deg, rgba(252, 93, 105, 1) 0%, rgba(255, 131, 74, 1) 100%)',
    backgroundClip: 'text',
    color: 'red.500',
    WebkitTextFillColor: 'transparent',
    lineHeight: ['3rem', '3rem', '5rem', '5rem'],
    fontSize: ['4xl', '4xl', '6xl', '6xl'],
    textAlign: ['center', 'center', 'center', 'left']
  })
);

const Subtitle = styled((props: HeadingProps) => <Heading level={6} {...props} />)(
  css({
    color: 'purple.900',
    textAlign: ['center', 'center', 'center', 'left'],
    paddingBottom: '1.5rem'
  })
);

export type LandingHeaderProps = Omit<FlexProps, 'onSubmit'>;

const LandingHeader: FC<LandingHeaderProps> = ({ ...props }) => {
  const { signup } = useAuth();
  const { push } = useRouter();

  return (
    <Flex alignItems="flex-start" justifyContent="center" flex="1" mx="3rem" py="3rem" {...props}>
      <HStack
        alignItems="center"
        justifyContent="center"
        spacing="4.5rem"
        flex="1"
        maxWidth={{ base: '30rem', md: '50rem' }}
      >
        <VStack maxWidth="40rem">
          <Title>The easiest way to sell live.</Title>
          <Subtitle>Sell live on social media with powerful ecommerce tools for everyone.</Subtitle>
          <Flex justifyContent={{ base: 'center', sm: 'flex-start' }}>
            <Button
              colorScheme="purple"
              buttonSize="md"
              flexShrink={0}
              iconRight={<ChevronRight color="white" />}
              onPress={async () => {
                // await signup(null, '/create-shop');
                push('/signup?user=s')
              }}
            >
              Sell with Jatango
            </Button>
          </Flex>
        </VStack>
        <Box display={{ base: 'none', md: 'block' }}>
          <SuccessfulPurchase width="250px" height="403px" />
        </Box>
      </HStack>
    </Flex>
  );
};

export default LandingHeader;