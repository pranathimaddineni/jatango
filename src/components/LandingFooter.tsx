import React, { FC } from 'react';
import { Flex, FlexProps, VStack } from '@jatango/design';
import LegalFooter from './LegalFooter';

export type LandingFooterProps = FlexProps;

const LandingFooter: FC<LandingFooterProps> = (props) => {
  return (
    <Flex justifyContent="center" flex="1" py="3rem" {...props}>
      <VStack maxWidth="62rem" flex="1" px={{ base: '1rem', md: '4rem' }}>
        <LegalFooter />
      </VStack>
    </Flex>
  );
};

export default LandingFooter;
