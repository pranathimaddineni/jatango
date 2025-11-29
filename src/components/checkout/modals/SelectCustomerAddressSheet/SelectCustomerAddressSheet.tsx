import React, { FC, useEffect, useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Button,
  VStack
} from '@jatango/design';
import { Check, Close, Plus } from '@jatango/icons';
import { CustomerAddressFragment, useDeleteCustomerAddress } from '@/api';
import CreateCustomerAddressSheet from '@/components/checkout/modals/CreateCustomerAddressSheet';
import CustomerAddressOption from '@/components/checkout/modals/SelectCustomerAddressSheet/components/CustomerAddressOption';

export type SelectShippingAddressSheetProps = BottomSheetProps & {
  customerId: string;
  selectedCustomerAddressId?: string | null;
  customerAddresses: CustomerAddressFragment[];
  onSelectCustomerAddress?: (customerAddress: CustomerAddressFragment) => Promise<any> | void;
};

const SelectCustomerAddressSheet: FC<SelectShippingAddressSheetProps> = ({
  customerId,
  selectedCustomerAddressId,
  customerAddresses = [],
  isOpen,
  onClose,
  onSelectCustomerAddress,
  ...props
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [currentSelectedAddressId, setCurrentSelectedAddressId] = useState<string | null>(
    selectedCustomerAddressId ?? null
  );
  const [createAddressOpen, setCreateAddressOpen] = useState<boolean>(false);
  const [deleteCustomerAddress] = useDeleteCustomerAddress();

  useEffect(() => {
    setCurrentSelectedAddressId(selectedCustomerAddressId ?? null);
  }, [selectedCustomerAddressId]);

  const noAddresses = customerAddresses.length === 0;

  useEffect(() => {
    if (noAddresses) setCreateAddressOpen(true);
  }, [noAddresses]);

  return (
    <>
      <CreateCustomerAddressSheet
        customerId={customerId}
        isOpen={isOpen && createAddressOpen}
        onCreateCustomerAddress={async (customerAddress) => {
          await onSelectCustomerAddress?.(customerAddress);
          onClose?.();
          setCreateAddressOpen(false);
        }}
        onClose={() => {
          if (noAddresses) {
            onClose?.();
          } else {
            setCreateAddressOpen(false);
          }
        }}
      />
      <BottomSheet isOpen={isOpen && !createAddressOpen} onClose={onClose} {...props}>
        <BottomSheetOverlay />
        <BottomSheetContent height="100vh" maxHeight="100vh" autoFocus={false}>
        <BottomSheetHeader>
            <BottomSheetCloseButton>
              <Close />
            </BottomSheetCloseButton>
            <BottomSheetTitle>Select an address</BottomSheetTitle>
            <BottomSheetButton
              isLoading={loading}
              onPress={async () => {
                setLoading(true);
                try {
                  if (currentSelectedAddressId !== selectedCustomerAddressId) {
                    await onSelectCustomerAddress?.(customerAddresses.find((a) => a.id === currentSelectedAddressId)!);
                  }
                } finally {
                  setLoading(false);
                  onClose?.();
                }
              }}
            >
              <Check color="primary.500" />
            </BottomSheetButton>
          </BottomSheetHeader>
          <BottomSheetBody p="0">
            <VStack spacing="0">
              {customerAddresses.map((address) => (
                <CustomerAddressOption
                  key={address.id}
                  customerAddress={address}
                  isSelected={currentSelectedAddressId === address.id}
                  onSelect={() => setCurrentSelectedAddressId(address.id)}
                  onDelete={() => deleteCustomerAddress({ customerAddressId: address.id })}
                />
              ))}
            </VStack>
            <Box p="1rem">
              <Button
                buttonSize="lg"
                colorScheme="primary"
                variant="outline"
                width="100%"
                iconLeft={<Plus color="primary.500" />}
                onPress={() => setCreateAddressOpen(true)}
              >
                Add an address
              </Button>
            </Box>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
};

export default SelectCustomerAddressSheet;
