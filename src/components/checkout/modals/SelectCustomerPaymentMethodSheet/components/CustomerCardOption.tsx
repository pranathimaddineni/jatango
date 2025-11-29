import React, { FC } from 'react';
import { Body1, Checkbox, Flex, FlexProps, IconButton, VStack } from '@jatango/design';
import { CustomerPaymentMethodFragment } from '@/api';
import { Close } from '@jatango/icons';

export type CustomerCardOptionProps = FlexProps & {
  isSelected?: boolean;
  onSelect?: () => void;
  onDelete?: () => void;
  customerCard: CustomerPaymentMethodFragment;
};

export const CustomerCardOption: FC<CustomerCardOptionProps> = ({
  isSelected,
  customerCard,
  onSelect,
  onDelete,
  ...props
}) => {
  return (
    <Flex
      cursor="pointer"
      bg={isSelected ? 'primary.50' : 'white'}
      px="1rem"
      height="6rem"
      alignItems="center"
      borderBottom="1px"
      borderBottomColor="gray.300"
      {...props}
    >
      <Checkbox
        isChecked={isSelected}
        colorScheme="primary"
        aria-label={`${customerCard.brand} ${customerCard.last4}`}
        onChange={onSelect}
      />
      <VStack ml="1rem" spacing="0.1rem" flex="1" onClick={onSelect}>
        <Body1 bold>
          {customerCard.brand} •••• {customerCard.last4}
        </Body1>
        <Body1>{customerCard.name}</Body1>
        <Body1>
          Expires {customerCard.expMonth}/{customerCard.expYear}
        </Body1>
      </VStack>
      <IconButton variant="icon" borderRadius="full" onPress={onDelete}>
        <Close />
      </IconButton>
    </Flex>
  );
};
