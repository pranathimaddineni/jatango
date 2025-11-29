import React, { FC, useState, useRef } from 'react';
import styled from '@emotion/styled';
import css from '@styled-system/css';
import { Flex, Input, Box, VStack, IconButton, BoxProps, Heading, HeadingProps, FlexProps } from '@jatango/design';
import { ArrowRight } from '@jatango/icons';

const BannerTitle = styled((props: HeadingProps) => <Heading level={4} {...props} />)(
  css({
    color: 'white',
    fontSize: ['2xl', '2xl', '2xl', '4xl']
  })
);
const BannerSubtitle = styled((props: HeadingProps) => <Heading level={6} {...props} />)(
  css({
    color: 'white',
    fontSize: ['md', 'md', 'md', 'xl']
  })
);

const BannerBox = styled((props: BoxProps) => <Box {...props} />)(
  css({
    background: 'linear-gradient(226.34deg, #44298d -73.2%, #795dc9 100%)',
    borderRadius: '32px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '59.5rem',
    textAlign: 'center',
    paddingX: '1.5rem',
    paddingY: ['2rem', '2rem', '2rem', '4rem']
  })
);

export type WaitlistBannerProps = Omit<FlexProps, 'onSubmit'> & {
  onSubmit?: (email: string) => Promise<any> | void;
};

const WaitlistBanner: FC<WaitlistBannerProps> = ({ onSubmit, ...props }) => {
  const [email, setEmail] = useState('');
  const emailRef = useRef<HTMLInputElement>(null);

  return (
    <Flex alignItems="center" justifyContent="center" flex="1" mx="1rem" py="3rem" {...props}>
      <BannerBox>
        <VStack spacing="1.5rem">
          <BannerTitle>Become an early Jatango tester</BannerTitle>
          <BannerSubtitle>Sign up now to join the waitlist</BannerSubtitle>
        </VStack>
        <Flex flex="1" flexDirection="row" justifyContent="center" width="100%" mt="3rem">
          <Flex
            as="form"
            onSubmit={async (e) => {
              e.preventDefault();
              const result = await onSubmit?.(email);
              if (result?.errors) {
                emailRef.current?.setCustomValidity(result.errors[0].message);
              } else {
                setEmail('');
              }
            }}
            maxWidth="20rem"
            flex="1"
            position="relative"
          >
            <Input
              ref={emailRef}
              id="join"
              colorScheme="primary"
              variant="outline"
              flex="1"
              bg="white"
              type="email"
              name="email"
              aria-label="Email address"
              placeholder="Enter your email"
              value={email}
              isRequired
              // onChange={(value) => setEmail(value)}
            />
            <IconButton
              position="absolute"
              right="1"
              top="1"
              variant="icon"
              colorScheme="primary"
              buttonSize="sm"
              type="submit"
            >
              <ArrowRight colorScheme="primary" />
            </IconButton>
          </Flex>
        </Flex>
      </BannerBox>
    </Flex>
  );
};

export default WaitlistBanner;
