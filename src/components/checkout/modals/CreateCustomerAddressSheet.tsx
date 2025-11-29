import React, { FC, useEffect, useState } from 'react';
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
  FormControl,
  FormErrorText,
  FormLabel,
  Input,
  NativeSelect,
  VStack
} from '@jatango/design';
import { Check, Close } from '@jatango/icons';
import { useForm } from 'react-hook-form';
import { usaStates } from 'typed-usa-states';
import {
  AddressInput,
  AddressValidationErrorCode,
  AddressValidationStatus,
  CountryCode,
  CustomerAddressFragment,
  StateProvinceCode,
  useCreateCustomerAddress,
  useValidateAddress
} from '@/api';
import { toast } from 'react-toastify';

export type CreateCustomerAddressData = {
  name: string;
  companyName: string | null;
  phone: string | null;
  line1: string;
  line2: string | null;
  line3: string | null;
  cityLocality: string;
  stateProvince: string;
  postalCode: string;
};

export type CreateCustomerAddressSheetProps = BottomSheetProps & {
  customerId: string;
  onCreateCustomerAddress?: (customerAddress: CustomerAddressFragment) => void;
};

const CreateCustomerAddressSheet: FC<CreateCustomerAddressSheetProps> = ({
  customerId,
  isOpen,
  onCreateCustomerAddress,
  onClose,
  ...props
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const validate = useValidateAddress();
  const [createCustomerAddress] = useCreateCustomerAddress();
  const { register, handleSubmit, formState, setError, reset } = useForm<CreateCustomerAddressData>({
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      companyName: null,
      phone: '',
      line1: '',
      line2: null,
      line3: null,
      cityLocality: '',
      stateProvince: '',
      postalCode: ''
    }
  });

  useEffect(() => {
    reset();
  }, [isOpen]);

  const formErrors = formState.errors;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100vh" maxHeight="100vh" autoFocus={false}>

<BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle pr="3rem">Add an address</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody
          display="flex"
          flexDirection="column"
          pb="1rem"
          as="form"
          onSubmit={handleSubmit(async (data) => {
            setLoading(true);
            try {
              const address: AddressInput = {
                line1: data.line1.trim(),
                line2: data.line2?.trim() || null,
                line3: data.line3?.trim() || null,
                name: data.name.trim(),
                companyName: data.companyName?.trim() || null,
                phone: data.phone || null,
                cityLocality: data.cityLocality.trim(),
                stateProvince: data.stateProvince as StateProvinceCode,
                postalCode: data.postalCode.trim(),
                countryCode: CountryCode.US
              };

              const result = await validate(address);

              if (result.errors || result.status !== AddressValidationStatus.VERIFIED) {
                for (const error of result.errors ?? []) {
                  switch (error.code) {
                    case AddressValidationErrorCode.ADDRESS_NOT_FOUND:
                      setError('line1', { message: 'Address not found' });
                      break;
                    case (AddressValidationErrorCode as any).ADDRESS_HAS_NO_SUITES:
                      setError('line2', { message: 'Address has not suites or units' });
                      break;
                    case AddressValidationErrorCode.SUITE_NOT_VALID:
                    case AddressValidationErrorCode.SUITE_NOT_FOUND_OR_INVALID:
                      setError('line2', { message: 'The entered suite / apt is invalid' });
                      break;
                    case AddressValidationErrorCode.SUITE_MISSING:
                      setError('line2', { message: 'This address requires a suite or unit' });
                      break;
                    case (AddressValidationErrorCode as any).UNABLE_TO_GEOCODE:
                      setError('line1', { message: 'Unable to geocode address' });
                      break;
                    case AddressValidationErrorCode.INVALID_HOUSE_NUMBER:
                      setError('line1', { message: 'Invalid house number' });
                      break;
                    case AddressValidationErrorCode.INVALID_POSTAL_CODE:
                      setError('postalCode', { message: 'Invalid postal code' });
                      break;
                    case AddressValidationErrorCode.CITY_LOCALITY_MAX_LENGTH_EXCEEDED:
                      setError('cityLocality', { message: 'Max length exceeded' });
                      break;
                    case AddressValidationErrorCode.INVALID_BOX_NUMBER:
                      setError('line1', { message: 'Invalid PO box number' });
                      break;
                    case AddressValidationErrorCode.MISSING_HOUSE_NUMBER:
                      setError('line1', { message: 'Missing house number' });
                      break;
                    case AddressValidationErrorCode.LINE1_MIN_MAX_LENGTH:
                      setError('line1', { message: 'Minimum or maximum length exceeded' });
                      break;
                    case AddressValidationErrorCode.LINE2_MAX_LENGTH_EXCEEDED:
                      setError('line2', { message: 'Maximum length exceeded' });
                      break;
                    case AddressValidationErrorCode.MULTIPLE_DIRECTIONALS:
                      setError('line1', { message: 'Multiple directionals' });
                      break;
                    case AddressValidationErrorCode.NAME_MAX_LENGTH_EXCEEDED:
                      setError('name', { message: 'Maximum length exceeded' });
                      break;
                    default:
                      setError('line1', { message: 'Invalid address' });
                      break;
                  }
                }
              } else {
                try {
                  const { errors, customerAddress } = await createCustomerAddress({
                    customerId,
                    address
                  });

                  if (errors) {
                    for (const error of errors) {
                      switch (error.__typename) {
                        case 'InvalidAddressError':
                          setError('line1', { message: 'Invalid address' });
                          break;
                      }
                    }
                  } else if (customerAddress) {
                    await onCreateCustomerAddress?.(customerAddress);
                  }
                } catch (error) {
                  console.error(error);
                  toast.error('Error creating address');
                }
              }
            } catch (error) {
              console.error(error);
              toast.error('Error validating address.');
            } finally {
              setLoading(false);
            }
          })}
        >
          <VStack width="100%" spacing="2rem">
            <VStack>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.name)}>
                <FormLabel>Name</FormLabel>
                <Input
                  colorScheme="primary"
                  placeholder="John Doe"
                  autoComplete="name"
                  {...register('name', {
                    required: true
                  })}
                />
              </FormControl>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.line1)}>
                <FormLabel>Address</FormLabel>
                <Input
                  colorScheme="primary"
                  placeholder="1234 Jatango Way"
                  autoComplete="address-line1"
                  {...register('line1', {
                    required: { value: true, message: 'You must provide an address.' }
                  })}
                />
                {formErrors.line1?.message && <FormErrorText>{formErrors.line1.message}</FormErrorText>}
              </FormControl>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.line2)}>
                <FormLabel>Apt, suite, etc.</FormLabel>
                <Input autoComplete="address-line2" colorScheme="primary" {...register('line2')} />
                {formErrors.line2?.message && <FormErrorText>{formErrors.line2.message}</FormErrorText>}
              </FormControl>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.cityLocality)}>
                <FormLabel>City</FormLabel>
                <Input
                  colorScheme="primary"
                  placeholder="Somewhere"
                  autoComplete="address-level2"
                  {...register('cityLocality', { required: { value: true, message: 'You must enter a city.' } })}
                />
                {formErrors.cityLocality?.message && <FormErrorText>{formErrors.cityLocality.message}</FormErrorText>}
              </FormControl>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors?.stateProvince)}>
                <FormLabel>State</FormLabel>
                <NativeSelect
                  colorScheme="primary"
                  bg="transparent"
                  autoComplete="address-level1"
                  {...register('stateProvince', {
                    required: { value: true, message: 'You must select a state.' }
                  })}
                >
                  <option value="" disabled>
                    Select a state
                  </option>
                  {usaStates.map((state) => (
                    <option key={`state-${state.abbreviation}`} value={state.abbreviation}>
                      {state.name}
                    </option>
                  ))}
                </NativeSelect>
                {formErrors.stateProvince?.message && <FormErrorText>{formErrors.stateProvince.message}</FormErrorText>}
              </FormControl>
              <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.postalCode)}>
                <FormLabel>ZIP Code</FormLabel>
                <Input
                  colorScheme="primary"
                  placeholder="12345"
                  maxLength={5}
                  autoComplete="postal-code"
                  {...register('postalCode', {
                    maxLength: 5,
                    minLength: 5,
                    required: { value: true, message: 'You must enter a ZIP code.' }
                  })}
                />
                {formErrors.postalCode?.message && <FormErrorText>{formErrors.postalCode.message}</FormErrorText>}
              </FormControl>
            </VStack>
            <Button
              type="submit"
              buttonSize="lg"
              colorScheme="primary"
              variant="solid"
              width="100%"
              iconLeft={<Check color="white" />}
              isLoading={loading}
            >
              Done
            </Button>
          </VStack>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CreateCustomerAddressSheet;
