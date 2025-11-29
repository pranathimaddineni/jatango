import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Button,
  FormControl,
  FormErrorText,
  FormLabel,
  Input,
  VStack
} from '@jatango/design';
import { CustomerFragment, useUpdateCustomer } from '@/api';
import React, { FC, forwardRef, useCallback, useEffect, useState } from 'react';
import { Check, Close } from '@jatango/icons';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { isValidPhoneNumber } from 'react-phone-number-input';
import PhoneInput from 'react-phone-number-input/input';

const EMAIL_REGEX =
  /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/;

export type CustomerDetailsData = {
  name: string;
  email: string;
  phone: string;
};

export type CustomerDetailsSheetProps = BottomSheetProps & {
  customer?: CustomerFragment | null;
};

const PhoneBaseInput = forwardRef<HTMLInputElement>((props, ref) => (
  <Input colorScheme="primary" {...props} ref={ref} />
));

const CustomerDetailsSheet: FC<CustomerDetailsSheetProps> = ({ customer, onClose, ...props }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [updateCustomer] = useUpdateCustomer();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors: formErrors, dirtyFields }
  } = useForm<CustomerDetailsData>({
    reValidateMode: 'onChange',
    defaultValues: {
      name: customer?.name ?? '',
      email: customer?.email ?? '',
      phone: customer?.phone ?? ''
    }
  });

  useEffect(() => {
    if (customer?.name && !dirtyFields.name) setValue('name', customer.name);
    if (customer?.email && !dirtyFields.email) setValue('email', customer.email);
    if (customer?.phone && !dirtyFields.phone) setValue('phone', customer.phone);
  }, [customer]);

  const onSubmit = useCallback(
    async (data: CustomerDetailsData) => {
      if (customer) {
        setLoading(true);

        try {
          await updateCustomer({
            customerId: customer.id,
            name: data.name.trim(),
            email: data.email.trim().toLowerCase(),
            phone: data.phone ?? null
          });
          onClose?.();
        } catch (error) {
          console.error(error);
          toast.error('Error updating customer info, please try again later.');
        } finally {
          setLoading(false);
        }
      }
    },
    [customer, onClose]
  );

  return (
    <BottomSheet onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100vh" maxHeight="100vh" autoFocus={false}>

<BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle pr="3rem">Customer details</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" pb="5rem" as="form" onSubmit={handleSubmit(onSubmit)}>
          <VStack width="100%" spacing="1rem">
            <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.name)}>
              <FormLabel>Name</FormLabel>
              <Input
                colorScheme="primary"
                autoComplete="name"
                placeholder="Enter your name"
                {...register('name', {
                  required: true
                })}
              />
            </FormControl>
            <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.name)}>
              <FormLabel>Email</FormLabel>
              <Input
                colorScheme="primary"
                autoComplete="email"
                placeholder="Enter your email address"
                {...register('email', {
                  required: true,
                  pattern: EMAIL_REGEX
                })}
              />
            </FormControl>
            <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.phone)}>
              <FormLabel>Phone</FormLabel>
              <Box>
                <Controller
                  control={control}
                  name="phone"
                  rules={{
                    validate: (value) => (!isValidPhoneNumber(value) ? 'Invalid phone number' : true)
                  }}
                  render={({ field }) => (
                    <PhoneInput
                      country="US"
                      type="phone"
                      autoComplete="tel"
                      placeholder="Enter your phone number"
                      inputComponent={PhoneBaseInput as any}
                      {...field}
                    />
                  )}
                />
              </Box>
              {formErrors.phone?.message && <FormErrorText>{formErrors.phone.message}</FormErrorText>}
            </FormControl>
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

export default CustomerDetailsSheet;
