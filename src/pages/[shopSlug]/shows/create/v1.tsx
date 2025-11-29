import React, { useCallback, useEffect, useState } from 'react';
import { Page } from '@/lib';
import { withCreateShow } from '@/ssr';
import DialogLayout from '@/layouts/DialogLayout';
import {
  Button,
  FormControl,
  FormErrorText,
  FormHelpText,
  FormLabel,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeft,
  InputRight,
  Paragraph,
  Spinner,
  VStack
} from '@jatango/design';
import { CheckCircle, Close, Link, Percent, Plus } from '@jatango/icons';
import { useRouter } from 'next/router';
import { ShopFragment, useCreateShow, useShopBySlug, useShowSlugExists } from '@/api';
import { useForm } from 'react-hook-form';
import { useDebounce } from 'react-use';
import slugify from 'slugify';
import SelectShopSheet from '@/components/shops/modals/SelectShopSheet';
import ShopItem from '@/components/shops/ShopItem';

type CreateShowData = {
  name: string;
  slug: string;
  commissionPercent?: number;
};

const AdminCreateShowPage: Page = (props) => {
  const { query, push } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [loading, setLoading] = useState<boolean>(false);
  const [debouncedSlug, setDebouncedSlug] = useState<string>('');
  const {
    loading: checkingSlug,
    slugExists,
    checkExists
  } = useShowSlugExists(shop?.slug!, debouncedSlug, !Boolean(shop));
  const { register, watch, handleSubmit, formState, setValue, getValues, setError, clearErrors, reset } =
    useForm<CreateShowData>({
      reValidateMode: 'onChange'
    });
  const [createShow] = useCreateShow();
  const [selectShop, setSelectShop] = useState<boolean>(false);
  const [affiliateShop, setAffiliateShop] = useState<null | ShopFragment>(null);
  const errors = formState.errors;
  const onSubmit = useCallback(
    async (data: CreateShowData) => {
      setLoading(true);

      if (await checkExists(shop!.slug, data.slug)) {
        setError('slug', {
          message: `A show with the URL jatango.com/${shop!.slug}/${debouncedSlug} already exists.`
        });
      } else {
        try {
          const { show } = await createShow({
            name: data.name,
            slug: data.slug,
            shopId: shop!.id,
            affiliateShopId: affiliateShop?.id,
            commission: data.commissionPercent ? data.commissionPercent / 100.0 : undefined
          });

          if (show) {
            // if (selectedLive) {
            //   await enableFbComments({
            //     pageId: selectedLive.pageId,
            //     liveId: selectedLive.id,
            //     showId: show.id
            //   });
            // }
            // if (action === 'live') {
            await push(`/${shop!.slug}/shows/${show!.slug}`);
            // } else {
            //   await push(`/${shop!.slug}/shows`);
            // }
          }
        } finally {
          setLoading(false);
          reset({
            slug: '',
            name: '',
            commissionPercent: undefined
          });
        }
      }
    },
    [affiliateShop]
  );

  useDebounce(() => setDebouncedSlug(getValues('slug')), 500, [watch('slug')]);

  useEffect(() => {
    if (slugExists) {
      setError('slug', {
        message: `A show with the URL jatango.com/${shop?.slug}/${debouncedSlug} already exists.`
      });
    } else {
      clearErrors('slug');
    }
  }, [slugExists]);

  useEffect(() => {
    if (getValues('name')) {
      setValue('slug', slugify(getValues('name') ?? '', { lower: true, strict: true }), { shouldValidate: true });
    }
  }, [watch('name')]);

  return (
    <VStack as="form" alignItems="center" p="1rem" minHeight="calc(100vh - 5.5rem)" {...props}>
      <VStack width="100%" flex={1}>
        <FormControl isDisabled={loading}>
          <FormLabel>Show name</FormLabel>
          <InputGroup>
            <InputLeft>
              <CheckCircle />
            </InputLeft>
            <Input
              colorScheme="primary"
              placeholder="My show"
              autoComplete="off"
              isInvalid={Boolean(errors.name)}
              isDisabled={loading}
              {...register('name', {
                required: { value: true, message: 'A show name is required.' },
                maxLength: { value: 200, message: 'A show name must be less than 200 characters long.' }
              })}
            />
          </InputGroup>
          {errors.name?.message && <FormErrorText>{errors.name.message}</FormErrorText>}
        </FormControl>
        <FormControl isDisabled={loading}>
          <FormLabel>Show URL slug</FormLabel>
          <InputGroup>
            <InputLeft>
              {checkingSlug ? (
                <Spinner size="4" color="gray.700" />
              ) : (
                <Link color={Boolean(errors.slug) ? 'red.500' : 'gray.700'} />
              )}
            </InputLeft>
            <Input
              colorScheme={!Boolean(errors?.slug) && watch('slug') ? 'green' : 'primary'}
              placeholder="show-name"
              autoComplete="off"
              isInvalid={Boolean(errors.slug)}
              isDisabled={loading}
              {...register('slug', {
                required: { value: true, message: 'A show URL slug is required.' },
                maxLength: { value: 20, message: 'A show URL slug must be less than 20 characters long.' }
              })}
            />
          </InputGroup>
          {errors.slug?.message ? (
            <FormErrorText>{errors.slug.message}</FormErrorText>
          ) : (
            <FormHelpText>
              jatango.com/{shop?.slug}/{watch('slug')}
            </FormHelpText>
          )}
        </FormControl>
        {affiliateShop ? (
          <VStack width="100%">
            <Paragraph>Affiliate shop</Paragraph>
            <HStack width="100%" alignItems="center">
              <ShopItem shop={affiliateShop} minWidth="10rem" flex={1} isSelected={true} />
              <IconButton variant="icon" borderRadius="full" flexShrink={0} onPress={() => setAffiliateShop(null)}>
                <Close />
              </IconButton>
            </HStack>
            <FormControl isDisabled={loading}>
              <FormLabel>Commission</FormLabel>
              <InputGroup>
                <InputRight>
                  <Percent />
                </InputRight>
                <Input
                  colorScheme={!Boolean(errors?.commissionPercent) ? 'primary' : 'red'}
                  placeholder="Commission percent"
                  autoComplete="off"
                  type="number"
                  max={99}
                  min={5}
                  maxLength={2}
                  isInvalid={Boolean(errors.commissionPercent)}
                  isDisabled={loading}
                  {...register('commissionPercent', {
                    min: { value: 0, message: 'The minimum commission is 5%.' },
                    max: { value: 99, message: 'The maximum commission is 99%.' },
                    maxLength: 2,
                    required: { value: Boolean(affiliateShop), message: 'A commission percent is required.' }
                  })}
                />
              </InputGroup>
              {errors.commissionPercent?.message && <FormErrorText>{errors.commissionPercent.message}</FormErrorText>}
            </FormControl>
          </VStack>
        ) : (
          <Button
            colorScheme="primary"
            variant="outline"
            iconLeft={<Plus color="primary.500" />}
            onPress={() => setSelectShop(true)}
          >
            Add an affiliate
          </Button>
        )}
      </VStack>
      <VStack mt="auto" mb="0.5rem" width="100%">
        <Button
          variant="outline"
          colorScheme="primary"
          isLoading={loading}
          onPress={(e) => handleSubmit((data) => onSubmit(data))(e as any)}
        >
          Create show link
        </Button>
      </VStack>
      <SelectShopSheet
        shopId={shop?.id}
        isOpen={selectShop}
        onClose={() => setSelectShop(false)}
        onSelect={(shop) => {
          setSelectShop(false);
          setAffiliateShop(shop);
        }}
      />
    </VStack>
  );
};

AdminCreateShowPage.layout = (props) => <DialogLayout title="Create show" {...props} />;

export default AdminCreateShowPage;

export const getServerSideProps = withCreateShow();
