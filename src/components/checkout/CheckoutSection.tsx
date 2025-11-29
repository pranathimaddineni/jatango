import React, { FC } from 'react';
import { Flex, FlexProps, Overline, VStack } from '@jatango/design';

export type CheckoutSectionProps = FlexProps & {
  title: string;
};

const CheckoutSection: FC<CheckoutSectionProps> = ({ title, children, ...props }) => (
  <VStack spacing="0.5rem" {...props}>
    <Flex pl="1rem">
      <Overline color="gray.700" variant="lg">
        {title}
      </Overline>
    </Flex>
    {children}
  </VStack>
);

export default CheckoutSection;
