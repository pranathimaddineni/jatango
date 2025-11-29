import React, { FC } from 'react';
import { Flex, Paragraph, Body1, FlexProps, HStack, VStack, Button } from '@jatango/design';
import { Payment } from '@jatango/icons';

export type ManagePaymentsCardProps = FlexProps & {
  onManage?: () => void;
};

const ManagePaymentsCard: FC<ManagePaymentsCardProps> = ({ onManage, ...props }) => {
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
          <Payment color="primary.500" size="2rem" />
          <Paragraph bold>JatangoPay</Paragraph>
        </HStack>
        <Body1 color="gray.800" mb="1rem">
          You can manage your payment settings to change the bank account payouts are made to, or update your business
          information.
        </Body1>
        <Button variant="solid" colorScheme="primary" onPress={onManage}>
          JatangoPay Settings
        </Button>
      </VStack>
    </Flex>
  );
};

export default ManagePaymentsCard;
