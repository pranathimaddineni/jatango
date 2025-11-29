import React, { FC, useCallback, useRef, useState } from 'react';
import {
  Button,
  FormControl,
  FormHelpText,
  FormLabel,
  Input,
  Paragraph,
  VStack,
  Body,
  FormErrorText,
  NativeSelect,
  FlexProps,
  HStack,
  IconButton,
  Flex,
  AlertOverlay,
  AlertContent,
  AlertHeader,
  AlertTitle,
  AlertBody,
  Box,
  AlertFooter,
  Alert
} from '@jatango/design';
import { useForm } from 'react-hook-form';
import { useStripe } from '@stripe/react-stripe-js';
import { Maybe } from 'graphql/jsutils/Maybe';
import { Close } from '@jatango/icons';
import { ExternalAccountFragment, useDeleteExternalAccount } from '@/api';
import { toast } from 'react-toastify';

type PayoutsFormData = {
  accountHolderType: 'individual' | 'company';
  routingNumber: string;
  accountNumber: string;
  confirmAccountNumber: string;
};

export type PayoutsFormProps = FlexProps & {
  externalAccounts?: Maybe<ExternalAccountFragment>[];
  loadingExternalAccounts?: boolean;
  onAddBankAccount?: (token: string) => Promise<void> | void;
};

const PayoutsForm: FC<PayoutsFormProps> = ({
  externalAccounts,
  loadingExternalAccounts,
  onAddBankAccount,
  ...props
}) => {
  const { register, formState, getValues, setError, handleSubmit } = useForm<PayoutsFormData>();
  const stripe = useStripe();
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [deleteExternalAccountId, setDeleteExternalAccountId] = useState<string | null>(null);
  const [deleteExternalAccount, { loading: deletingExternalAccount }] = useDeleteExternalAccount();
  const [loading, setLoading] = useState<boolean>(false);

  const errors = formState.errors;

  const onSubmitBankAccount = useCallback(
    async (data: PayoutsFormData) => {
      if (stripe) {
        setLoading(true);
        try {
          const { token: result, error } = await stripe.createToken('bank_account', {
            account_number: data.accountNumber,
            routing_number: data.routingNumber,
            account_holder_type: data.accountHolderType,
            country: 'US',
            currency: 'usd'
          });

          const token = result?.id;

          if (error) {
            switch (error.code) {
              case 'routing_number_invalid':
                setError('routingNumber', {
                  message: error.message ?? 'Invalid routing number.'
                });
                break;
              case 'account_number_invalid':
                setError('accountNumber', {
                  message: error.message ?? 'Invalid account number.'
                });
                break;
              default:
                setError('accountNumber', {
                  message: error.message ?? 'Account error.'
                });
                break;
            }
            return;
          } else {
            if (token) await onAddBankAccount?.(token);
          }
        } catch (error) {
          console.error(error);
          toast.error('Error adding bank account.');
        } finally {
          setLoading(false);
        }
      }
    },
    [stripe]
  );

  const onDeleteExternalAccount = useCallback(
    async (id: string) => {
      await deleteExternalAccount({
        externalAccountId: id
      });
      setDeleteExternalAccountId(null);
    },
    [deleteExternalAccount]
  );

  return (
    <>
      <Alert isOpen={Boolean(deleteExternalAccountId)} onClose={() => setDeleteExternalAccountId(null)} {...props}>
        <AlertOverlay />
        <AlertContent initialFocusRef={leastDestructiveRef}>
          <AlertHeader>
            <AlertTitle color="red.500">Are you sure you want to delete this bank account?</AlertTitle>
          </AlertHeader>
          <AlertBody>
            <Box>
              <Paragraph>
                You will no longer be able to receive payments from customers or payouts from Jatango.
              </Paragraph>
            </Box>
          </AlertBody>
          <AlertFooter>
            <Button onPress={() => setDeleteExternalAccountId(null)} ref={leastDestructiveRef} variant="text">
              Cancel
            </Button>
            <Button
              colorScheme="red"
              isLoading={deletingExternalAccount}
              onPress={() => onDeleteExternalAccount(deleteExternalAccountId!)}
            >
              Delete
            </Button>
          </AlertFooter>
        </AlertContent>
      </Alert>
      <VStack padding="1rem" maxWidth="32rem" {...props}>
        <Paragraph bold>Payouts</Paragraph>
        <Body variant={2}>
          A payout is a transfer of funds from JatangoPay to your bank account. Please enter your bank account info
          below to enable payouts.
        </Body>
        {/*<HStack spacing="0.5rem">*/}
        {/*  <Button*/}
        {/*    flex="1"*/}
        {/*    colorScheme="primary"*/}
        {/*    variant={accountType === 'bank' ? 'outline' : 'ghost'}*/}
        {/*    onPress={() => setAccountType('bank')}*/}
        {/*    iconLeft={<Bank colorScheme="primary" />}*/}
        {/*  >*/}
        {/*    Bank account*/}
        {/*  </Button>*/}
        {/*  <Button*/}
        {/*    flex="1"*/}
        {/*    colorScheme="primary"*/}
        {/*    variant={accountType === 'debit' ? 'outline' : 'ghost'}*/}
        {/*    onPress={() => setAccountType('debit')}*/}
        {/*    iconLeft={<Payment colorScheme="primary" />}*/}
        {/*  >*/}
        {/*    Debit card*/}
        {/*  </Button>*/}
        {/*</HStack>*/}
        {externalAccounts?.length ? (
          <VStack width="100%">
            {externalAccounts?.map(
              (account) =>
                account &&
                account.__typename === 'BankAccountExternalAccount' && (
                  <Flex key={account.id} p="2">
                    <VStack spacing="0.25rem">
                      <HStack spacing="0.5rem">
                        <Paragraph>
                          {account.bankName} - {account.last4}
                        </Paragraph>
                        {account.defaultForCurrency && <Body>Default</Body>}
                      </HStack>
                      <Body color="gray.800">
                        {account.routingNumber} •••• {account.last4}
                      </Body>
                    </VStack>
                    {externalAccounts?.length > 1 && (
                      <IconButton
                        ml="auto"
                        variant="icon"
                        colorScheme="red"
                        onPress={() => setDeleteExternalAccountId(account.id)}
                      >
                        <Close colorScheme="red" />
                      </IconButton>
                    )}
                  </Flex>
                )
            )}
          </VStack>
        ) : (
          <VStack as="form" onSubmit={handleSubmit(onSubmitBankAccount)}>
            <FormControl isInvalid={Boolean(errors?.accountHolderType)} isDisabled={loading}>
              <FormLabel>Account holder type</FormLabel>
              <NativeSelect
                colorScheme="primary"
                autoComplete="off"
                bg="white"
                {...register('accountHolderType', {
                  required: { value: true, message: 'You must select the account holder type.' }
                })}
              >
                <option value="individual">Individual</option>
                <option value="company">Company</option>
              </NativeSelect>
              {errors.accountHolderType?.message && <FormErrorText>{errors.accountHolderType.message}</FormErrorText>}
            </FormControl>
            <FormControl isInvalid={Boolean(errors.routingNumber)} isDisabled={loading}>
              <FormLabel>Routing number</FormLabel>
              <Input
                colorScheme="primary"
                placeholder="110000000"
                autoComplete="off"
                maxLength={9}
                inputMode="numeric"
                spellCheck={false}
                {...register('routingNumber', {
                  required: { value: true, message: 'You must provide a routing number' },
                  maxLength: { value: 9, message: 'A routing number must be less than 9 digits long.' },
                  minLength: { value: 9, message: 'A routing number must be at least 9 digits long.' }
                })}
              />
              {errors.routingNumber?.message && <FormErrorText>{errors.routingNumber.message}</FormErrorText>}
            </FormControl>
            <FormControl isInvalid={Boolean(errors.accountNumber)} isDisabled={loading}>
              <FormLabel>Account number</FormLabel>
              <Input
                colorScheme="primary"
                placeholder="000123456789"
                autoComplete="off"
                maxLength={17}
                inputMode="numeric"
                spellCheck={false}
                {...register('accountNumber', {
                  required: { value: true, message: 'You must provide a checking account number.' },
                  maxLength: { value: 17, message: 'An account number must be less than 17 digits long.' },
                  minLength: { value: 6, message: 'An account number must be at least 6 digits long.' }
                })}
              />
              <FormHelpText>Your bank account must be a checking account.</FormHelpText>
              {errors.accountNumber?.message && <FormErrorText>{errors.accountNumber.message}</FormErrorText>}
            </FormControl>
            <FormControl isInvalid={Boolean(errors.confirmAccountNumber)} isDisabled={loading}>
              <FormLabel>Confirm account number</FormLabel>
              <Input
                colorScheme="primary"
                placeholder="000123456789"
                autoComplete="off"
                maxLength={17}
                inputMode="numeric"
                spellCheck={false}
                {...register('confirmAccountNumber', {
                  required: { value: true, message: 'You must confirm the account number.' },
                  maxLength: { value: 17, message: 'An account number must be less than 17 digits long.' },
                  minLength: { value: 6, message: 'An account number must be at least 6 digits long.' },
                  validate: (value) =>
                    value !== getValues('accountNumber') ? 'The account numbers must match.' : undefined
                })}
              />
              {errors.confirmAccountNumber?.message && (
                <FormErrorText>{errors.confirmAccountNumber.message}</FormErrorText>
              )}
            </FormControl>
            <Button colorScheme="primary" type="submit" isLoading={loading || loadingExternalAccounts}>
              Attach bank account
            </Button>
          </VStack>
        )}
      </VStack>
    </>
  );
};

export default PayoutsForm;
