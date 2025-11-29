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
import { CustomerPaymentMethodFragment, useDeleteCustomerPaymentMethod } from '@/api';
import CreateCustomerCardSheet from '@/components/checkout/modals/CreateCustomerCardSheet';
import { CustomerCardOption } from '@/components/checkout/modals/SelectCustomerPaymentMethodSheet/components/CustomerCardOption';

export type SelectPaymentMethodSheetProps = BottomSheetProps & {
  customerId: string;
  selectedCustomerPaymentMethodId?: string | null;
  customerPaymentMethods: CustomerPaymentMethodFragment[];
  onSelectCustomerPaymentMethod?: (customerPaymentMethod: CustomerPaymentMethodFragment) => Promise<any> | void;
};

const SelectCustomerPaymentMethodSheet: FC<SelectPaymentMethodSheetProps> = ({
  customerId,
  selectedCustomerPaymentMethodId,
  customerPaymentMethods = [],
  isOpen,
  onClose,
  onSelectCustomerPaymentMethod,
  ...props
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [createPaymentMethodOpen, setCreatePaymentMethodOpen] = useState<boolean>(false);
  const [currentSelectedCustomerPaymentMethodId, setCurrentSelectedCustomerPaymentMethodId] = useState<string | null>(
    selectedCustomerPaymentMethodId ?? null
  );
  const [deleteCustomerPaymentMethod] = useDeleteCustomerPaymentMethod();

  useEffect(() => {
    setCurrentSelectedCustomerPaymentMethodId(selectedCustomerPaymentMethodId ?? null);
  }, [selectedCustomerPaymentMethodId]);

  const noPaymentMethods = customerPaymentMethods.length === 0;

  useEffect(() => {
    if (noPaymentMethods) setCreatePaymentMethodOpen(true);
  }, [noPaymentMethods]);

  return (
    <>
      <CreateCustomerCardSheet
        customerId={customerId}
        isOpen={isOpen && createPaymentMethodOpen}
        onCreateCustomerCard={async (customerCard) => {
          await onSelectCustomerPaymentMethod?.(customerCard);
          onClose?.();
          setCreatePaymentMethodOpen(false);
        }}
        onClose={() => {
          if (noPaymentMethods) {
            onClose?.();
          } else {
            setCreatePaymentMethodOpen(false);
          }
        }}
      />
      <BottomSheet isOpen={isOpen && !createPaymentMethodOpen} onClose={onClose} {...props}>
        <BottomSheetOverlay />
        <BottomSheetContent height="100vh" maxHeight="100vh" autoFocus={false}>
        <BottomSheetHeader>
            <BottomSheetCloseButton>
              <Close />
            </BottomSheetCloseButton>
            <BottomSheetTitle>Select a payment method</BottomSheetTitle>
            <BottomSheetButton
              isLoading={loading}
              onPress={async () => {
                setLoading(true);
                try {
                  if (currentSelectedCustomerPaymentMethodId !== selectedCustomerPaymentMethodId) {
                    await onSelectCustomerPaymentMethod?.(
                      customerPaymentMethods.find((a) => a.id === currentSelectedCustomerPaymentMethodId)!
                    );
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
              {customerPaymentMethods.map((paymentMethod) => (
                <CustomerCardOption
                  key={paymentMethod.id}
                  isSelected={currentSelectedCustomerPaymentMethodId === paymentMethod.id}
                  customerCard={paymentMethod}
                  onSelect={() => setCurrentSelectedCustomerPaymentMethodId(paymentMethod.id)}
                  onDelete={() => deleteCustomerPaymentMethod({ customerPaymentMethodId: paymentMethod.id })}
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
                onPress={() => setCreatePaymentMethodOpen(true)}
              >
                Add a payment method
              </Button>
            </Box>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
};

export default SelectCustomerPaymentMethodSheet;
