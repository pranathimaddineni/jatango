import React, { FC, forwardRef, useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import PhoneInput from 'react-phone-number-input/input';
import {
  NativeSelect,
  Button,
  Center,
  FormControl,
  FormErrorText,
  FormLabel,
  Heading4,
  Input,
  Paragraph,
  VStack,
  Checkbox,
  Box,
  FormHelpText
} from '@jatango/design';
import { ArrowRight } from '@jatango/icons';
import { usaStates } from 'typed-usa-states';
import { CreateShopError, useViewer } from '@/api';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { useTranslation } from 'next-i18next';

const EMAIL_REGEX =
  /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/;

const PhoneBaseInput = forwardRef<HTMLInputElement>((props, ref) => (
  <Input colorScheme="primary" {...props} ref={ref} />
));

export type CreateShopDetailsData = {
  line1: string;
  line2: string | null;
  cityLocality: string;
  stateProvince: string;
  postalCode: string;
  phone: string;
  contactEmail: string;
  legalBusinessName: string | null;
};

export type CreateShopFormDetailsProps = {
  data?: CreateShopDetailsData | null;
  errors?: CreateShopError[] | null;
  onSubmit: (data: CreateShopDetailsData) => void;
  loading?: boolean;
};

const CreateShopDetailsForm: FC<CreateShopFormDetailsProps> = ({ data, errors, onSubmit, loading }) => {
  const { t } = useTranslation('create-shop');
  const { viewer } = useViewer();
  const [registeredBusiness, setRegisteredBusiness] = useState<boolean>(false);
  const {
    control,
    watch,
    register,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors: formErrors }
  } = useForm<CreateShopDetailsData>({
    reValidateMode: 'onChange',
    defaultValues: data ?? {
      line1: '',
      line2: null,
      stateProvince: '',
      cityLocality: '',
      postalCode: '',
      phone: '',
      contactEmail: '',
      legalBusinessName: null
    }
  });

  useEffect(() => {
    if (data) {
      setValue('line1', data.line1);
      setValue('line2', data.line2);
      setValue('stateProvince', data.stateProvince);
      setValue('cityLocality', data.cityLocality);
      setValue('postalCode', data.postalCode);
      setValue('phone', data.phone);
      setValue('contactEmail', data.contactEmail);
      setValue('legalBusinessName', data.legalBusinessName);
      setRegisteredBusiness(Boolean(data.legalBusinessName));
    }
  }, [data]);

  useEffect(() => {
    if (!getValues('contactEmail') && viewer?.email) {
      setValue('contactEmail', viewer.email);
    }
  }, [viewer]);

  useEffect(() => {
    if (errors) {
      for (const error of errors) {
        switch (error.__typename) {
          case 'InvalidAddressError':
            setError('line1', { message: t('fields.line1.errors.invalid') });
            break;
        }
      }
    }
  }, [errors]);

  useEffect(() => {
    if (!registeredBusiness) {
      setValue('legalBusinessName', null);
    }
  }, [registeredBusiness]);

  return (
    <Center as="form" onSubmit={handleSubmit(onSubmit)} flexDirection="column" padding="8">
      <Heading4 color="primary.500" textAlign="center">
        {t('headings.detailsTitle')}
      </Heading4>
      <Paragraph color="gray.700" textAlign="center" mt="4">
        {t('headings.detailsDescription')}
      </Paragraph>
      <VStack pt="8" minWidth="10rem" width="100%" maxWidth="30rem">
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.contactEmail)}>
          <FormLabel>{t('fields.contactEmail.label')}</FormLabel>
          <Input
            colorScheme="primary"
            placeholder={t('fields.contactEmail.placeholder')}
            type="email"
            autoComplete="email"
            {...register('contactEmail', {
              required: {
                value: true,
                message: t('fields.contactEmail.errors.required')
              },
              pattern: {
                value: EMAIL_REGEX,
                message: t('fields.contactEmail.errors.invalid')
              }
            })}
          />
          {formErrors.contactEmail?.message && <FormErrorText>{formErrors.contactEmail.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.phone)}>
          <FormLabel>{t('fields.phone.label')}</FormLabel>
          <Box>
            <Controller
              control={control}
              name="phone"
              rules={{
                required: {
                  value: true,
                  message: t('fields.phone.errors.required')
                },
                validate: (value) => (!isValidPhoneNumber(value) ? t('fields.phone.errors.invalid') : true)
              }}
              render={({ field }) => (
                <PhoneInput
                  country="US"
                  placeholder={t('fields.phone.placeholder')}
                  type="phone"
                  autoComplete="tel"
                  inputComponent={PhoneBaseInput as any}
                  {...field}
                />
              )}
            />
          </Box>
          {formErrors.phone?.message && <FormErrorText>{formErrors.phone.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.line1)}>
          <FormLabel>{t('fields.line1.label')}</FormLabel>
          <Input
            colorScheme="primary"
            placeholder={t('fields.line1.placeholder')}
            autoComplete="address-line1"
            {...register('line1', {
              required: { value: true, message: t('fields.line1.errors.required') }
            })}
          />
          {formErrors.line1?.message && <FormErrorText>{formErrors.line1.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.line2)}>
          <FormLabel>{t('fields.line2.label')}</FormLabel>
          <Input autoComplete="address-line2" colorScheme="primary" {...register('line2')} />
          {formErrors.line2?.message && <FormErrorText>{formErrors.line2.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.cityLocality)}>
          <FormLabel>{t('fields.locality.label')}</FormLabel>
          <Input
            colorScheme="primary"
            placeholder={t('fields.locality.placeholder')}
            autoComplete="address-level2"
            {...register('cityLocality', { required: { value: true, message: t('fields.locality.errors.required') } })}
          />
          {formErrors.cityLocality?.message && <FormErrorText>{formErrors.cityLocality.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading} isInvalid={Boolean(formErrors?.stateProvince)}>
          <FormLabel>{t('fields.subdivision.label')}</FormLabel>
          <NativeSelect
            colorScheme="primary"
            bg="transparent"
            autoComplete="address-level1"
            {...register('stateProvince', {
              required: { value: true, message: t('fields.subdivision.errors.required') }
            })}
          >
            <option value="" disabled>
              {t('fields.subdivision.placeholder')}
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
          <FormLabel>{t('fields.postalCode.label')}</FormLabel>
          <Input
            colorScheme="primary"
            placeholder={t('fields.postalCode.placeholder')}
            maxLength={5}
            autoComplete="postal-code"
            {...register('postalCode', {
              required: { value: true, message: t('fields.postalCode.errors.required') }
            })}
          />
          {formErrors.postalCode?.message && <FormErrorText>{formErrors.postalCode.message}</FormErrorText>}
        </FormControl>
        <Checkbox
          isDisabled={loading}
          colorScheme="primary"
          isChecked={registeredBusiness}
          onChange={setRegisteredBusiness}
        >
          {t('fields.registeredBusiness.label')}
        </Checkbox>
        {registeredBusiness && (
          <FormControl isDisabled={loading} isInvalid={Boolean(formErrors.legalBusinessName)}>
            <FormLabel>{t('fields.legalBusinessName.label')}</FormLabel>
            <Input
              colorScheme="primary"
              placeholder={t('fields.legalBusinessName.placeholder')}
              {...register('legalBusinessName', {
                required: { value: registeredBusiness, message: t('fields.legalBusinessName.errors.required') }
              })}
            />
            <FormHelpText>{t('fields.legalBusinessName.hint')}</FormHelpText>
            {formErrors.legalBusinessName?.message && (
              <FormErrorText>{formErrors.legalBusinessName.message}</FormErrorText>
            )}
          </FormControl>
        )}
        <Button
          type="submit"
          colorScheme="primary"
          isLoading={loading}
          isDisabled={
            !watch('contactEmail') ||
            !watch('phone') ||
            !watch('line1') ||
            !watch('cityLocality') ||
            !watch('stateProvince') ||
            !watch('postalCode') ||
            (registeredBusiness && !watch('legalBusinessName'))
          }
          iconRight={<ArrowRight color="white" />}
        >
          {t('actions.submitDetails')}
        </Button>
      </VStack>
    </Center>
  );
};

export default CreateShopDetailsForm;
