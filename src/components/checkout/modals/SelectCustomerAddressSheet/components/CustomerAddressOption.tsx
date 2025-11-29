import React, { FC } from 'react';
import { Body1, Checkbox, Flex, FlexProps, IconButton, VStack } from '@jatango/design';
import { CustomerAddressFragment } from '@/api';
import { Close } from '@jatango/icons';

export type CustomerAddressOptionProps = FlexProps & {
  customerAddress: CustomerAddressFragment;
  isSelected?: boolean;
  onSelect?: () => void;
  onDelete?: () => void;
};

const CustomerAddressOption: FC<CustomerAddressOptionProps> = ({
  customerAddress,
  isSelected,
  onDelete,
  onSelect,
  ...props
}) => (
  <Flex
    cursor="pointer"
    bg={isSelected ? 'primary.50' : 'white'}
    px="1rem"
    height="7.5rem"
    alignItems="center"
    borderBottom="1px"
    borderBottomColor="gray.300"
    {...props}
  >
    <Checkbox
      isChecked={isSelected}
      colorScheme="primary"
      aria-label={customerAddress.address.formatted ?? 'Customer Address'}
      onChange={onSelect}
    />
    <VStack ml="1rem" spacing="0.1rem" flex="1" onClick={onSelect}>
      <Body1 bold>{customerAddress.address.name}</Body1>
      <Body1>
        {customerAddress.address.line1} {customerAddress.address.line2} {customerAddress.address.line3}
      </Body1>
      <Body1>
        {customerAddress.address.cityLocality}, {customerAddress.address.stateProvince}{' '}
        {customerAddress.address.postalCode}
      </Body1>
      <Body1>United States</Body1>
    </VStack>
    <IconButton variant="icon" borderRadius="full" onPress={onDelete}>
      <Close />
    </IconButton>
  </Flex>
);

export default CustomerAddressOption;
