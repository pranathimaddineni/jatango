import React, { FC, useCallback, useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Button,
  VStack,
  InputGroup,
  InputLeft,
  Input,
  FormControl,
  Flex,
  FormLabel
} from '@jatango/design';
import { Check, Close, User } from '@jatango/icons';
import { CardNumberElement, useElements } from '@stripe/react-stripe-js';
import { CustomerPaymentMethodFragment, useSetupCustomerCard } from '@/api';
import CardNumberInput from '@/components/payments/CardNumberInput';
import CardExpiryInput from '@/components/payments/CardExpiryInput';
import CardCvcInput from '@/components/payments/CardCvcInput';
import { toast } from 'react-toastify';

export type CreateCustomerCardSheetProps = BottomSheetProps & {
  customerId: string;
  onCreateCustomerCard?: (customerCard: CustomerPaymentMethodFragment) => void;
};

const CreateCustomerCardSheet: FC<CreateCustomerCardSheetProps> = ({
  customerId,
  isOpen,
  onClose,
  onCreateCustomerCard,
  ...props
}) => {
  const elements = useElements();
  const [loading, setLoading] = useState<boolean>(false);
  const [setupCustomerCard] = useSetupCustomerCard({
    onComplete: async (customerCard) => {
      setName('');
      setPostalCode('');
      await onCreateCustomerCard?.(customerCard);
      setLoading(false);
    }
  });
  const [name, setName] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');
  const [numberComplete, setNumberComplete] = useState<boolean>(false);
  const [cvcComplete, setCvcComplete] = useState<boolean>(false);
  const [expiryComplete, setExpiryComplete] = useState<boolean>(false);

  const onSubmit = useCallback(async () => {
    if (elements) {
      const cardElement = elements.getElement(CardNumberElement);
      if (cardElement) {
        try {
          setLoading(true);
          const result = await setupCustomerCard({
            customerId,
            card: cardElement,
            name,
            postalCode
          });

          if (result?.error) {
            toast.error(result?.error?.message, { autoClose: 3000, position: 'bottom-center' });
          }
        } catch (error) {
          setLoading(false);
          toast.error('Error creating card. Please try again later.', { position: 'bottom-center' });
        }
      }
    }
  }, [customerId, name, postalCode, elements, setupCustomerCard, setLoading]);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={() => {
        setLoading(false);
        onClose?.();
      }}
      {...props}
    >
      <BottomSheetOverlay />
      <BottomSheetContent height="100vh" maxHeight="100vh" autoFocus={false}>
      <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle pr="3rem">Add a payment method</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" pb="1rem">
          <VStack
            width="100%"
            flex="1"
            spacing="2rem"
            as="form"
            onSubmit={async (e) => {
              e.preventDefault();
              onSubmit();
            }}
          >
            <VStack>
              <FormControl>
                <FormLabel>Name</FormLabel>
                <InputGroup>
                  <InputLeft>
                    <User color="gray.700" />
                  </InputLeft>
                  <Input
                    placeholder="John Doe"
                    colorScheme="primary"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </InputGroup>
              </FormControl>
              <Flex>
                <FormControl flex="1" mr="0.5rem">
                  <FormLabel>Card number</FormLabel>
                  <CardNumberInput
                    colorScheme="primary"
                    onChange={(e) => {
                      setNumberComplete(e.complete);
                    }}
                  />
                </FormControl>
                <FormControl width="5rem">
                  <FormLabel>CVC</FormLabel>
                  <CardCvcInput
                    colorScheme="primary"
                    onChange={(e) => {
                      setCvcComplete(e.complete);
                    }}
                  />
                </FormControl>
              </Flex>
              <Flex>
                <FormControl flex="1" mr="0.5rem">
                  <FormLabel>Expiry</FormLabel>
                  <CardExpiryInput
                    colorScheme="primary"
                    onChange={(e) => {
                      setExpiryComplete(e.complete);
                    }}
                  />
                </FormControl>
                <FormControl width="6rem">
                  <FormLabel>ZIP</FormLabel>
                  <Input
                    placeholder="12345"
                    maxLength={5}
                    autoComplete="postal-code"
                    colorScheme="primary"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                  />
                </FormControl>
              </Flex>
            </VStack>
            <Button
              type="submit"
              buttonSize="lg"
              colorScheme="primary"
              variant="solid"
              width="100%"
              iconLeft={<Check color="white" />}
              isLoading={loading}
              isDisabled={postalCode.length !== 5 || !name || !numberComplete || !expiryComplete || !cvcComplete}
            >
              Done
            </Button>
          </VStack>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CreateCustomerCardSheet;
