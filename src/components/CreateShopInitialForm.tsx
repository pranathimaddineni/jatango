import React, { FC, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useShopSlugExists } from '@/api';
import { useDebounce } from 'react-use';
import slugify from 'slugify';
import {
  Button,
  Center,
  FormControl,
  FormErrorText,
  FormLabel,
  Heading4,
  HStack,
  Input,
  InputGroup,
  InputLeft,
  Paragraph,
  Spinner,
  Text,
  VStack
} from '@jatango/design';
import { ArrowRight, CheckCircle, Link } from '@jatango/icons';
import { useTranslation } from 'next-i18next';

export type CreateShopInitialData = {
  name: string;
  slug: string;
};

export type CreateShopInitialFormProps = {
  data?: CreateShopInitialData | null;
  onSubmit: (data: CreateShopInitialData) => void;
};

const CreateShopInitialForm: FC<CreateShopInitialFormProps> = ({ data, onSubmit }) => {
  const { t } = useTranslation('create-shop');
  const [loading, setLoading] = useState<boolean>(false);
  const { register, watch, setValue, getValues, setError, clearErrors, handleSubmit, formState } =
    useForm<CreateShopInitialData>({
      reValidateMode: 'onChange',
      defaultValues: data ?? undefined
    });
  const { errors } = formState;
  const [debouncedSlug, setDebouncedSlug] = useState('');
  const { slugExists, loading: checkingSlug, checkExists } = useShopSlugExists(debouncedSlug);

  useEffect(() => {
    if (data) {
      setValue('name', data.name);
      setValue('slug', data.slug);
    }
  }, [data]);

  useDebounce(() => setDebouncedSlug(getValues('slug')), 500, [watch('slug')]);

  useEffect(() => {
    if (slugExists) {
      setError('slug', {
        message: `A shop with the URL jatango.com/${debouncedSlug} already exists.`
      });
    } else {
      clearErrors('slug');
    }
  }, [slugExists]);

  useEffect(() => {
    setValue('slug', slugify(getValues('name') ?? '', { lower: true, strict: true }));
  }, [watch('name')]);

  const onSubmitForm = useCallback(async (data: CreateShopInitialData) => {
    setLoading(true);
    try {
      if (await checkExists(data.slug)) {
        setError('slug', {
          message: `A shop with the URL jatango.com/${debouncedSlug} already exists.`
        });
      } else {
        onSubmit(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <Center as="form" onSubmit={handleSubmit(onSubmitForm)} flexDirection="column" padding="6">
      <Heading4 color="primary.500" textAlign="center">
        {t('headings.initialTitle')}
      </Heading4>
      <Paragraph color="gray.700" textAlign="center" mt="4">
        {t('headings.initialDescription')}
      </Paragraph>
      <VStack pt="8">
        <FormControl isDisabled={loading}>
          <FormLabel>{t('fields.name.label')}</FormLabel>
          <InputGroup>
            <InputLeft>
              <CheckCircle />
            </InputLeft>
            <Input
              colorScheme="primary"
              placeholder={t('fields.name.placeholder')}
              autoComplete="off"
              isInvalid={Boolean(errors.name)}
              {...register('name', {
                required: { value: true, message: t('fields.name.errors.required') },
                maxLength: { value: 200, message: t('fields.name.errors.maxLength') }
              })}
            />
          </InputGroup>
          {errors.name?.message && <FormErrorText>{errors.name.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading}>
          <FormLabel>{t('fields.slug.label')}</FormLabel>
          <InputGroup>
            <InputLeft>
              <HStack alignItems="center" spacing="0.5rem">
                {checkingSlug ? (
                  <Spinner size="4" color="gray.700" />
                ) : (
                  <Link color={Boolean(errors.slug) ? 'red.500' : 'gray.700'} />
                )}
                <Text fontSize="1rem">{t('fields.slug.prefix')}</Text>
              </HStack>
            </InputLeft>
            <Input
              colorScheme={!Boolean(errors?.slug) && watch('slug') ? 'green' : 'primary'}
              placeholder={t('fields.slug.placeholder')}
              autoComplete="off"
              isInvalid={Boolean(errors.slug)}
              style={{ paddingLeft: '8.7rem' }}
              {...register('slug', {
                required: { value: true, message: t('fields.slug.errors.required') },
                maxLength: { value: 20, message: t('fields.slug.errors.maxLength') }
              })}
            />
          </InputGroup>
          {errors.slug?.message && <FormErrorText>{errors.slug.message}</FormErrorText>}
        </FormControl>
        <Button
          type="submit"
          colorScheme="primary"
          isLoading={loading}
          isDisabled={!(watch('name') || watch('slug'))}
          iconRight={<ArrowRight color="white" />}
        >
          {t('actions.submitInitial')}
        </Button>
      </VStack>
    </Center>
  );
};

export default CreateShopInitialForm;
