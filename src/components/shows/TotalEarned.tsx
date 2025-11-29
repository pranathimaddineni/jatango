import React, { FC } from 'react';
import { Flex, FlexProps, Heading5, HStack, Overline, VStack } from '@jatango/design';

export type TotalEarnedProps = FlexProps & {
  total?: string;
};

const TotalEarned: FC<TotalEarnedProps> = ({ total, ...props }) => {
  return (
    <Flex {...props}>
      <HStack bg="white" height="3rem" borderRadius="2rem" boxShadow="xl" p="0.5rem" px="1.5rem">
        <VStack spacing="0" alignItems="flex-end" ml="0.5rem">
          <Overline variant="sm">Total</Overline>
          <Heading5>${total}</Heading5>
        </VStack>
      </HStack>
    </Flex>
  );
};

export default TotalEarned;
