import React, { FC, forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import {
  ColorOptionValue,
  CreateProductError,
  CreateProductInput,
  CreateProductVariantInput,
  CreateVariantInventoryItemInput,
  CurrencyCode,
  CustomizationOption,
  OptionInput,
  ProductDetailsFragment,
  ProductStatus,
  ShopFragment,
  UpdateProductError,
  useCategory,
  useShopShippingProfiles,
  useTaxCategoriesByCategory,
  useTaxCategory,
  VariantDetailsFragment,
  WeightUnit
} from '@/api';
import {
  Box,
  Button,
  Caption1,
  Checkbox,
  ChipsInput,
  ChipValue,
  Flex,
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
  NativeSelect,
  Overline,
  Paragraph,
  Textarea,
  VStack,
  VStackProps
} from '@jatango/design';
import { Controller, FieldNamesMarkedBoolean, useFieldArray, useForm } from 'react-hook-form';
import CategorySelectSheet from '@/components/CategorySelectSheet';
import ProductImagesPicker, { SelectedImage, UploadImage } from '@/components/products/ProductImagesPicker';
import { Barcode, ChevronDown, Coin, Minus, Money, Package, Pencil, Plus, Print, Tag, Trash } from '@jatango/icons';
import slugify from 'slugify';
import NumberFormat from 'react-number-format';
import OptionValuesSheet from '@/components/products/modals/OptionValuesSheet';
import TaxCategorySelectSheet from '@/components/TaxCategorySelectSheet/TaxCategorySelectSheet';
import ProductImagePicker from '@/components/products/ProductImagesPicker/components/ProductImagePicker';
import _ from 'lodash';
import { JATANGO_BARCODE_LENGTH, validateBarcode } from '@/lib';
import onScan from 'onscan.js';
import ArchiveProductAlert from '@/components/products/modals/ArchiveProductAlert';
import CannotArchiveProductAlert from '@/components/products/modals/CannotArchiveProductAlert';
import DeleteVariantAlert from '@/components/products/modals/DeleteVariantAlert';
import CannotDeleteVariantAlert from '@/components/products/modals/CannotDeleteVariantAlert';
import CustomizationSheet from '@/components/products/modals/CustomizationSheet';
import DeleteCustomizationAlert from '@/components/products/modals/DeleteCustomizationAlert';
import CannotDeleteCustomizationAlert from '@/components/products/modals/CannotDeleteCustomizationAlert';
import { COLOR_SUGGESTIONS, SIZE_SUGGESTIONS, DEFAULT_VARIANT_VALUE } from '../../Constants/ProductFormData';

export type VariantData = {
  variantId?: string | null;
  removed: boolean;
  optionValues: OptionValueData[];
  price: string | null;
  retailPrice: string | null;
  weight: string;
  weightUnit: WeightUnit;
  cost: string | null;
  aisle: string | null;
  bin: string | null;
  quantity: number;
  maxReservable: number | null;
  barcode: string | null;
  sku: string | null;
  images: SelectedImage[];
  customizations: string[];
};

export type OptionValueData = ChipValue & { id?: string };

export type SelectOptionData = {
  type: 'SelectOption';
  optionId?: string;
  name: string;
  values: OptionValueData[];
};

export type CustomizationOptionData = {
  type: 'CustomizationOption';
  optionId?: string;
  name: string;
  required: boolean;
  maxLength: number;
  minLength: number;
  enableEmojis: boolean;
  enableLetters: boolean;
  enableNumbers: boolean;
  uppercaseOnly: boolean;
  values: OptionValueData[];
};

export type OptionData = SelectOptionData | CustomizationOptionData;

export type ProductData = {
  name: string;
  slug: string;
  categoryId: string;
  description: string | null;
  taxCategoryId: string | null;
  shippingProfileId: string | null;
  options: OptionData[];
  variants: VariantData[];
  images: SelectedImage[];
  printBarcodes: boolean;
};

const DEFAULT_OPTIONS: OptionData[] = [
  {
    name: 'Color',
    type: 'SelectOption',
    values: []
  },
  {
    name: 'Size',
    type: 'SelectOption',
    values: []
  }
];

const PriceBaseInput = forwardRef<HTMLInputElement>((props, ref) => (
  <Input
    pl="3rem"
    colorScheme="primary"
    placeholder="0.00"
    inputMode="decimal"
    autoComplete="off"
    {...props}
    ref={ref}
  />
));

const WeightBaseInput = forwardRef<HTMLInputElement>((props, ref) => (
  <Input
    pl="3rem"
    pr="3rem"
    colorScheme="primary"
    placeholder="0"
    inputMode="decimal"
    autoComplete="off"
    {...props}
    ref={ref}
  />
));

/**
 * Generate possible chip value combinations.
 * @param arrays The chip values.
 */
function combinations(arrays: ChipValue[][]): ChipValue[][] {
  // If there is only one option with values, just return the values
  if (arrays.filter((a) => a.length > 0).length === 1) {
    return arrays.find((a) => a.length)?.map((v) => [v]) ?? [];
  } else {
    // Calculate the number of possible combinations
    const numberOfCombinations = arrays.reduce((res, array) => res * array.length, 1);

    // Create a new array of the correct length
    const result: ChipValue[][] = Array(numberOfCombinations)
      .fill(0)
      .map(() => []);

    // The number of times to repeat each element
    let repeatEachElement;

    // Loop through the arrays repeating
    for (let i = 0; i < arrays.length; i++) {
      const array = arrays[i];

      // Calculate the number of elements to repeat
      repeatEachElement = repeatEachElement ? repeatEachElement / array.length : numberOfCombinations / array.length;

      // Calculate the repeated elements length
      const everyElementRepeatedLength = repeatEachElement * array.length;

      // Create the combinations
      for (let j = 0; j < numberOfCombinations; j++) {
        const index = Math.floor((j % everyElementRepeatedLength) / repeatEachElement);
        result[j][i] = array[index];
      }
    }

    return result;
  }
}

export function convertInventoryItemData(v: VariantData, shopLocationId: string): CreateVariantInventoryItemInput {
  return {
    sku: Boolean(v.sku) ? v.sku : null,
    barcode: Boolean(v.barcode) ? v.barcode : null,
    maxReservable: Boolean(v.maxReservable) ? v.maxReservable : null,
    weight: {
      value: parseFloat(v.weight),
      unit: v.weightUnit
    },
    cost: Boolean(v.cost)
      ? {
        amount: parseFloat(v.cost!).toFixed(2),
        currency: CurrencyCode.USD
      }
      : null,
    locationInventories: [
      {
        shopLocationId,
        quantity: v.quantity ?? 0,
        incoming: 0,
        stockLocation: Boolean(v.bin)
          ? {
            //aisle: v.aisle,
            //bin: v.bin!
          }
          : null
      }
    ]
  };
}

export function convertVariantData(
  v: VariantData,
  options: OptionData[],
  shippingProfileId: string | null,
  shopLocationId: string,
  taxCategoryId: string | null,
  images?: UploadImage[]
): CreateProductVariantInput {
  return {
    optionValueIds: [...v.optionValues.map((v) => v.id ?? v.label), ...(v.customizations ?? [])],
    prices: {
      basePrice: v.price ? parseFloat(v.price).toFixed(2) : '0.00',
      retailPrice: v.retailPrice ? parseFloat(v.retailPrice).toFixed(2) : '0.00',
      currency: CurrencyCode.USD
    },
    shippingProfileId,
    taxCategoryId,
    images: images ? v.images.map((i) => images.find((u) => u.id === i.id)!).map(convertImageData) : undefined,
    inventoryItem: convertInventoryItemData(v, shopLocationId)
  };
}

export function convertOptionData(o: OptionData): OptionInput {
  if (o.type === 'SelectOption') {
    return {
      selectOption: {
        name: o.name,
        required: o.name === 'Size',
        values: o.values.map((v) =>
          v.color
            ? {
              colorOptionValue: {
                id: v.label,
                label: v.label,
                color: v.color
              }
            }
            : {
              textOptionValue: {
                id: v.label,
                label: v.label
              }
            }
        )
      }
    };
  }
  return {
    customizationOption: {
      id: o.name,
      name: o.name,
      required: o.required,
      maxLength: o.maxLength,
      minLength: o.minLength,
      enableEmojis: o.enableEmojis,
      enableLetters: o.enableLetters,
      enableNumbers: o.enableNumbers,
      uppercaseOnly: o.uppercaseOnly
    }
  };
}

export function convertImageData(i: SelectedImage) {
  return { imageId: i.imageId! };
}

export function convertProductData(
  p: ProductData,
  shopId: string,
  shippingProfileId: string,
  shopLocationId: string,
  taxCategoryId: string | null,
  uploadedImages: UploadImage[]
): CreateProductInput {
  return {
    name: p.name,
    description: Boolean(p.description) ? p.description : null,
    categoryId: p.categoryId,
    slug: p.slug,
    shopId: shopId,
    status: ProductStatus.PUBLISHED,
    images: p.images.map((i) => uploadedImages.find((o) => o.id === i.id)!).map(convertImageData),
    options: p.options.map((o) => convertOptionData(o)),
    variants: p.variants
      .filter((v) => !v.removed)
      .map((v) => convertVariantData(v, p.options, shippingProfileId, shopLocationId, taxCategoryId, uploadedImages))
  };
}

export function getOptions(product?: ProductDetailsFragment) {
  return (
    product?.options?.nodes?.map((o) => {
      if (o?.__typename === 'CustomizationOption') {
        return {
          optionId: o!.id,
          name: o!.name,
          type: o!.__typename,
          enableEmojis: o!.enableEmojis,
          enableLetters: o!.enableLetters,
          enableNumbers: o!.enableNumbers,
          maxLength: o!.maxLength,
          minLength: o!.minLength,
          required: o!.required,
          uppercaseOnly: o!.uppercaseOnly,
          values:
            o!.optionValues?.nodes?.map((ov) => {
              return {
                id: ov!.id,
                label: ov!.label
              };
            }) ?? []
        } as CustomizationOptionData;
      }
      return {
        optionId: o!.id,
        name: o!.name,
        type: o!.__typename,
        values:
          o!.optionValues?.nodes?.map((ov) => {
            if (ov!.__typename === 'ColorOptionValue') {
              return {
                id: ov!.id,
                label: ov!.label,
                color: (ov as ColorOptionValue)!.color,
                removable: false
              };
            }
            return { id: ov!.id, label: ov!.label, removable: false };
          }) ?? []
      } as SelectOptionData;
    }) ?? DEFAULT_OPTIONS
  );
}

export function getVariants(product?: ProductDetailsFragment) {
  return (
    product?.variants?.nodes?.map((v) => ({
      variantId: v!.id,
      removed: false,
      price: v!.prices.basePrice,
      retailPrice: v!.prices.retailPrice ?? '',
      weight: v!.inventoryItem?.weight?.value?.toString() ?? '',
      weightUnit: v!.inventoryItem?.weight?.unit ?? WeightUnit.POUNDS,
      aisle: v!.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation.storageLocationType2 ?? null,
      bin: v!.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation.storageLocationType1 ?? null,
      cost: v!.inventoryItem?.cost?.amount ?? null,
      quantity: v!.inventoryItem?.quantity?.total ?? 0,
      maxReservable: v!.inventoryItem?.maxReservable ?? 5,
      barcode: v!.inventoryItem?.barcode ?? null,
      sku: v!.inventoryItem?.sku ?? null,
      optionValues:
        v!.optionValues?.nodes
          ?.filter((ov) => ov!.__typename !== 'CustomizationOptionValue')
          .map((ov) =>
            ov!.__typename === 'ColorOptionValue'
              ? { id: ov!.id, label: ov!.label, color: (ov as ColorOptionValue)!.color }
              : { id: ov!.id, label: ov!.label }
          ) ?? [],
      images: v?.variantImages?.nodes ?? [],
      customizations:
        v!.optionValues?.nodes
          ?.filter((ov) => ov!.__typename === 'CustomizationOptionValue')
          .map((ov) => product?.options?.nodes?.find((o) => o!.id === ov!.optionId)?.name!) ?? []
    })) ?? [DEFAULT_VARIANT_VALUE]
  );
}

export type ProductFormProps = Omit<VStackProps, 'onSubmit'> & {
  product?: ProductDetailsFragment;
  shop: ShopFragment;
  loading?: boolean;
  errors?: (CreateProductError | UpdateProductError)[] | null;
  printBarcodes?: boolean;
  onDeleteVariant?: (variantId: string) => void | Promise<any>;
  onDeleteOption?: (optionId: string) => void | Promise<any>;
  onUpdateOption?: (data: CustomizationOptionData) => void | Promise<any>;
  onArchive?: (productId: string) => void | Promise<any>;
  onSubmit?: (
    data: ProductData,
    dirtyFields: FieldNamesMarkedBoolean<ProductData>,
    addAnother: boolean
  ) => void | Promise<void>;
};

const ProductForm: FC<ProductFormProps> = ({
  product,
  shop,
  errors = [],
  loading = false,
  onSubmit,
  onDeleteVariant,
  onDeleteOption,
  onUpdateOption,
  printBarcodes,
  onArchive,
  ...props
}) => {
  const { t } = useTranslation('products');
  const { t: tCommon } = useTranslation('common');
  const categoryRef = useRef<HTMLInputElement>(null);
  const [selectTaxCategoryOpen, setSelectTaxCategoryOpen] = useState<boolean>(false);
  const [initialTaxCategorySet, setInitialTaxCategorySet] = useState<boolean>(false);
  const [customPrices, setCustomPrices] = useState<{ [key: number]: boolean }>({});
  const [customWeights, setCustomWeights] = useState<{ [key: number]: boolean }>({});
  const [customRetailPrices, setCustomRetailPrices] = useState<{ [key: number]: boolean }>({});
  const [customCosts, setCustomCosts] = useState<{ [key: number]: boolean }>({});
  const [customMaxReservable, setCustomMaxReservable] = useState<{ [key: number]: boolean }>({});
  const [initialShippingProfileSet, setInitialShippingProfileSet] = useState<boolean>(false);
  const [oldSlug, setOldSlug] = useState<string | null>(null);
  const [optionValueSelectOpen, setOptionValueSelectOpen] = useState<number | null>(null);
  const [categoriesOpen, setCategoriesOpen] = useState<boolean>(false);
  const [confirmArchiveProduct, setConfirmArchiveProduct] = useState<boolean>(false);
  const [confirmDeleteVariant, setConfirmDeleteVariant] = useState<string | null>(null);
  const [cannotDeleteCustomization, setCannotDeleteCustomization] = useState<boolean>(false);
  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    setFocus,
    formState: { errors: formErrors, isValid, dirtyFields }
  } = useForm<ProductData>({
    mode: 'onChange',
    defaultValues: {
      name: product?.name ?? '',
      slug: product?.slug ?? '',
      description: product?.description ?? null,
      categoryId: product?.categoryId ?? '',
      taxCategoryId: product?.defaultVariant?.taxCategoryId ?? null,
      shippingProfileId: product?.defaultVariant?.shippingProfileId ?? null,
      options: getOptions(product),
      variants: getVariants(product),
      images: product?.productImages?.nodes ?? [],
      printBarcodes
    }
  });
  const [createCustomization, setCreateCustomization] = useState<boolean>(false);
  const [deleteCustomization, setDeleteCustomization] = useState<string | null>(null);
  const [editCustomization, setEditCustomization] = useState<(CustomizationOptionData & { id: string }) | null>(null);

  const {
    fields: variants,
    insert: insertVariant,
    remove: removeVariants
  } = useFieldArray({
    name: 'variants',
    control
  });

  const {
    fields: options,
    insert: insertOption,
    remove: removeOption,
    update: updateOption
  } = useFieldArray({
    name: 'options',
    control
  });

  useEffect(() => {
    setValue('options', getOptions(product));
  }, [product]);

  const { shippingProfiles, loading: loadingShippingProfiles } = useShopShippingProfiles(shop.id);
  const { taxCategories: recommendedTaxCategories } = useTaxCategoriesByCategory(
    watch('categoryId')!,
    !Boolean(watch('categoryId'))
  );
  const { category } = useCategory(watch('categoryId')!, !Boolean(watch('categoryId')));
  const { taxCategory } = useTaxCategory(watch('taxCategoryId')!, !Boolean(watch('taxCategoryId')));

  const slugifyName = (name: string) => slugify(name, { lower: true, strict: true });

  const slugAlreadyExists = watch('slug') === oldSlug;
  const slugAlreadyExistsError = errors?.find((error) => error.__typename === 'ProductSlugAlreadyExistsError');

  useEffect(() => {
    setValue('slug', slugifyName(getValues().name), { shouldDirty: true });
  }, [watch('name')]);

  useEffect(() => {
    if (slugAlreadyExistsError) {
      setOldSlug(getValues().slug || null);
      setFocus('slug');
    }
  }, [slugAlreadyExistsError]);

  useEffect(() => {
    if (!getValues('taxCategoryId')) {
      if (!initialTaxCategorySet && recommendedTaxCategories.length === 1) {
        setInitialTaxCategorySet(true);
        setValue('taxCategoryId', recommendedTaxCategories[0].id, { shouldDirty: true });
      }
    }
  }, [recommendedTaxCategories]);

  useEffect(() => {
    if (!getValues('shippingProfileId')) {
      if (!initialShippingProfileSet && shippingProfiles?.length) {
        setInitialShippingProfileSet(true);
        setValue(
          'shippingProfileId',
          shippingProfiles?.find((p) => p.id === shop.defaultShippingProfileId)?.id ?? null,
          { shouldDirty: true }
        );
      }
    }
  }, [shop, shippingProfiles]);

  useEffect(() => {
    const optionValuesArray = getValues('options')
      .filter((o) => o.type === 'SelectOption')
      .map((o) => (o as any).values);
    const combos = combinations(optionValuesArray);

    if (combos.length > 0) {
      // Remove variants we no longer need
      const removeIndexes: number[] = [];
      for (let i = 0; i < variants.length; i++) {
        // Skip if the variant has already been saved
        if (variants[i].variantId) continue;
        // Get the option values for the variant
        const optionValues = variants[i].optionValues;
        // Remove if we can't find a combo that matches
        if (!combos.find((c) => c.every((cv) => optionValues.find((ov) => ov.label === cv.label)))) {
          removeIndexes.push(i);
        }
      }
      if (removeIndexes.length) removeVariants(removeIndexes);

      // Add variants that we do not have yet
      for (let i = 0; i < combos.length; i++) {
        // Add if we don't find a hash that matches
        if (!variants.find((v) => combos[i].every((cv) => v.optionValues.find((ov) => ov.label === cv.label)))) {
          insertVariant(i, {
            ...DEFAULT_VARIANT_VALUE,
            optionValues: combos[i]
          });
        }
      }
    }
  }, [watch()]);

  useEffect(() => {
    // should edit this.
    // Mark all removed variant combos as removed if the product has been saved
    if (product) {
      for (let i = 0; i < variants.length; i++) {
        if (!variants[i].variantId) {
          setValue(`variants.${i}.removed`, true, { shouldDirty: false, shouldTouch: false });
        }
      }
    } else {
      const fromNav = localStorage.getItem('fromNav');
      if (fromNav) {
        localStorage.removeItem('fromNav');
        window.location.reload();
      }
    }
  }, [variants, product]);

  useEffect(() => {
    if (product) {
      // Mark option values as removable
      for (let i = 0; i < options.length; i++) {
        if (options[i].type === 'SelectOption') {
          for (let j = 0; j < (options[i] as any).values.length; j++) {
            // Option values are only removable if no existing variants are using them
            const removable = product?.variants?.nodes?.every((v) =>
              v?.optionValues?.nodes?.every((vov) => vov?.id !== (options[i] as any).values[j].id)
            );
            setValue(`options.${i}.values.${j}.removable`, removable, { shouldDirty: false, shouldTouch: false });
          }
        }
      }
    }
  }, [options, product]);

  useEffect(() => {
    const defaultPrice = getValues('variants.0.price');
    if (defaultPrice !== null && !product) {
      for (let i = 1; i < variants.length; i++) {
        if (!customPrices[i]) {
          setValue(`variants.${i}.price` as const, defaultPrice, { shouldDirty: true });
        }
      }
    }
  }, [product, watch('variants.0.price')]);

  useEffect(() => {
    const defaultRetailPrice = getValues('variants.0.retailPrice');
    if (defaultRetailPrice !== null && !product) {
      for (let i = 1; i < variants.length; i++) {
        if (!customRetailPrices[i]) {
          setValue(`variants.${i}.retailPrice` as const, defaultRetailPrice, { shouldDirty: true });
        }
      }
    }
  }, [product, watch('variants.0.retailPrice')]);

  useEffect(() => {
    const defaultWeight = getValues('variants.0.weight');
    if (defaultWeight !== null && !product) {
      for (let i = 1; i < variants.length; i++) {
        if (!customWeights[i]) {
          setValue(`variants.${i}.weight` as const, defaultWeight, { shouldDirty: true });
          setValue(`variants.${i}.weightUnit` as const, getValues('variants.0.weightUnit'), { shouldDirty: true });
        }
      }
    }
  }, [product, watch('variants.0.weight'), watch('variants.0.weightUnit')]);

  useEffect(() => {
    const defaultCost = getValues('variants.0.cost');
    if (defaultCost !== null && !product) {
      for (let i = 1; i < variants.length; i++) {
        if (!customCosts[i]) {
          setValue(`variants.${i}.cost` as const, defaultCost, { shouldDirty: true });
        }
      }
    }
  }, [product, watch('variants.0.cost')]);

  useEffect(() => {
    const defaultMaxReservable = getValues('variants.0.maxReservable');
    if (defaultMaxReservable !== null && !product) {
      for (let i = 1; i < variants.length; i++) {
        if (!customMaxReservable[i]) {
          setValue(`variants.${i}.maxReservable` as const, defaultMaxReservable, { shouldDirty: true });
        }
      }
    }
  }, [product, watch('variants.0.maxReservable')]);

  // Hacky way to restore scroll position after closing options dialog
  const [previousScrollPos, setPreviousScrollPos] = useState<number | null>(null);

  // Scroll position restoration for modals and sheets
  useEffect(() => {
    if (optionValueSelectOpen !== null || createCustomization || editCustomization !== null) {
      setPreviousScrollPos(window.scrollY);
    }
    if (
      (optionValueSelectOpen === null || !createCustomization || editCustomization === null) &&
      previousScrollPos !== null
    ) {
      window.scroll({ top: previousScrollPos });
      setPreviousScrollPos(null);
    }
  }, [optionValueSelectOpen, createCustomization, editCustomization]);

  // Filter out selected customizations that no longer exist
  useEffect(() => {
    for (let i = 0; i < variants.length; i++) {
      const customizations = getValues(`variants.${i}.customizations`);
      if (customizations) {
        setValue(
          `variants.${i}.customizations`,
          getValues(`variants.${i}.customizations`).filter((c) => options.find((o) => o.name === c))
        );
      }
    }
  }, [options, variants]);

  const openOption = watch(`options.${optionValueSelectOpen as number}`);
  let optionSuggestions: ChipValue[];

  switch (openOption?.name) {
    case 'Color':
      optionSuggestions = COLOR_SUGGESTIONS;
      break;
    case 'Size':
      optionSuggestions = SIZE_SUGGESTIONS;
      break;
    default:
      optionSuggestions = [];
  }

  const categoryName = category?.path.map((category) => category.name).join(' / ') ?? '';
  const existingImages = _.uniqBy(
    [
      ...watch('images'),
      ...watch('variants').reduce((prev, variant) => [...prev, ...variant.images], [] as SelectedImage[])
    ].filter((i) => !(i as any).remove && !(i as any).added),
    (i) => i.id + i.imageId
  );

  const submitForm = useCallback(
    (type?: 'add-another' | 'print-barcodes') =>
      handleSubmit((data) => {
        onSubmit?.(
          {
            ...data,
            printBarcodes: data.printBarcodes || type === 'print-barcodes'
          },
          dirtyFields,
          type === 'add-another'
        );
      }),
    [handleSubmit, onSubmit, dirtyFields]
  );

  useEffect(() => {
    // Attach onScan
    if (typeof window !== 'undefined') {
      console.info('Barcode scanner attached.');
      onScan.attachTo(document, {
        async onScan(scanned: string, _: number) {
          console.info(`Scanned: ${scanned}`);
          if (getValues('variants').length === 1 && validateBarcode(scanned)) {
            setValue('variants.0.barcode', scanned);
          }
        },
        avgTimeByChar: 80,
        reactToKeyDown: true,
        reactToPaste: false,
        ignoreIfFocusOn: true
      });
      return () => {
        console.info('Barcode scanner detached.');
        onScan.detachFrom(document);
      };
    }
  }, []);

  return (
    <>
      <CategorySelectSheet
        isOpen={categoriesOpen}
        onClose={() => setCategoriesOpen(false)}
        onSelectCategory={(category) => {
          setValue('categoryId', category.id, { shouldDirty: true });
        }}
      />
      <TaxCategorySelectSheet
        isOpen={selectTaxCategoryOpen}
        onClose={() => setSelectTaxCategoryOpen(false)}
        selectedTaxCategoryId={watch('taxCategoryId')}
        categoryId={watch('categoryId')}
        onSelectTaxCategory={(taxCategory) => {
          setValue('taxCategoryId', taxCategory.id, { shouldDirty: true });
        }}
      />
      <OptionValuesSheet
        placeholder={`+ ${openOption?.name}`}
        title={`Add ${openOption?.name}s`}
        customValuePrompt={`Custom ${openOption?.name}`}
        isOpen={Boolean(openOption)}
        onClose={() => setOptionValueSelectOpen(null)}
        type={openOption?.name === 'Color' ? 'color' : 'text'}
        suggestions={optionSuggestions}
        values={watch(`options.${optionValueSelectOpen as number}.values`) ?? []}
        onChangeValues={(values) => {
          setValue(`options.${optionValueSelectOpen as number}.values`, values, { shouldDirty: true });
        }}
      />
      <CannotDeleteCustomizationAlert
        isOpen={cannotDeleteCustomization}
        onClose={() => setCannotDeleteCustomization(false)}
      />
      <DeleteCustomizationAlert
        isOpen={Boolean(deleteCustomization)}
        onClose={() => setDeleteCustomization(null)}
        onDelete={() => onDeleteOption?.(deleteCustomization!)}
      />
      <CustomizationSheet
        isOpen={createCustomization}
        onClose={() => setCreateCustomization(false)}
        onSave={(data) => {
          // Insert the customization option
          insertOption(options.length, data);
          // Enable the customization for all variants
          for (let i = 0; i < variants.length; i++) {
            setValue(`variants.${i}.customizations`, [...(getValues(`variants.${i}.customizations`) ?? []), data.name]);
          }
        }}
      />
      <CustomizationSheet
        isOpen={Boolean(editCustomization)}
        customizationOption={editCustomization!}
        onClose={() => setEditCustomization(null)}
        onSave={async (data) => {
          const existingName = options.find((o) => o.id === (data as any).id)!.name;
          if (editCustomization!.optionId) {
            // Update the existing option
            await onUpdateOption?.(data);
          }
          // Update the new option
          updateOption(
            options.findIndex((o) => o.id === editCustomization!.id),
            data
          );
          // Update option name in customizations
          for (let i = 0; i < variants.length; i++) {
            const customizations = variants[i].customizations;
            setValue(
              `variants.${i}.customizations`,
              customizations.map((c) => (c === existingName ? data.name : c))
            );
          }
        }}
      />
      <VStack
        as="form"
        alignItems="center"
        mb="4"
        width="100%"
        flex="1"
        spacing="2rem"
        onSubmit={submitForm()}
        {...props}
      >
        <ProductImagesPicker
          selectedImages={watch('images')?.filter((i) => (i as any).remove !== true)}
          onAddImage={(image) => setValue('images', [...getValues('images'), image], { shouldDirty: true })}
          onUpdateImage={(image) => {
            setValue(
              'images',
              getValues('images').map((i) => (i.id === image.id ? { ...image, updated: true } : i)),
              { shouldDirty: true }
            );
            // Update all referenced images in all variants
            const variants = getValues('variants');
            for (let i = 0; i < variants.length; i++) {
              for (let j = 0; j < variants[i].images.length; j++) {
                if (variants[i].images[j].id === image.id) {
                  setValue(`variants.${i}.images.${j}`, { ...image, updated: true } as SelectedImage, {
                    shouldDirty: true
                  });
                }
              }
            }
          }}
          onRemoveImage={(image) => {
            if (image.__typename === 'ProductImage') {
              setValue(
                'images',
                getValues('images').map((i) => (i.id === image.id ? { ...image, remove: true } : i)),
                { shouldDirty: true }
              );
            } else {
              setValue(
                'images',
                getValues('images').filter((i) => i.id !== image.id),
                { shouldDirty: true }
              );
            }
          }}
        />
        <VStack width="100%" flex="1">
          <FormControl width="100%">
            <FormLabel>
              {t('fields.name.label')}{' '}
              <Box as="span" color="gray.600">
                required
              </Box>
            </FormLabel>
            <Input
              placeholder={t('fields.name.placeholder')}
              colorScheme="primary"
              autoComplete="off"
              {...register('name', {
                required: true
              })}
            />
          </FormControl>
          {slugAlreadyExistsError && (
            <FormControl width="100%">
              <FormLabel>{t('fields.slug.label')}</FormLabel>
              <InputGroup>
                <Input
                  placeholder={t('fields.slug.placeholder')}
                  colorScheme="primary"
                  autoComplete="off"
                  inputMode="text"
                  isInvalid={Boolean(slugAlreadyExists || formErrors.slug)}
                  {...register('slug', {
                    required: true,
                    pattern: /^[a-z\d]+(?:-[a-z\d]+)*$/
                  })}
                />
              </InputGroup>
              {formErrors.slug && (
                <FormErrorText>{t('fields.slug.errors.invalid', { shopSlug: shop.slug, slug: oldSlug })}</FormErrorText>
              )}
              {slugAlreadyExists && (
                <FormErrorText>{t('fields.slug.errors.exists', { shopSlug: shop.slug, slug: oldSlug })}</FormErrorText>
              )}
            </FormControl>
          )}
          <FormControl width="100%">
            <FormLabel>
              {t('fields.category.label')}{' '}
              <Box as="span" color="gray.600">
                required
              </Box>
            </FormLabel>
            <InputGroup>
              <Input
                placeholder={t('fields.category.placeholder')}
                ref={categoryRef}
                isReadOnly
                cursor="pointer"
                value={categoryName}
                onFocus={() => setCategoriesOpen(true)}
              />
              <InputRight>
                <ChevronDown color="gray.500" />
              </InputRight>
            </InputGroup>
          </FormControl>
          <FormControl width="100%">
            <FormLabel>
              {t('fields.description.label')}{' '}
              <Box as="span" color="gray.600">
                optional
              </Box>
            </FormLabel>
            <Textarea
              placeholder={t('fields.description.placeholder')}
              colorScheme="primary"
              userResize="none"
              rows={1}
              autoResize
              {...register('description')}
            />
          </FormControl>
        </VStack>
        <Overline
          color="gray.700"
          width="100%"
          fontSize="sm"
          lineHeight="2.5rem"
          borderTopStyle="solid"
          borderTopWidth="1px"
          borderTopColor="gray.200"
          pt="1rem"
        >
          Options
        </Overline>
        <VStack flex="1" width="100%">
          {options.map((option, index) => {
            if (option.type === 'SelectOption') {
              return (
                <FormControl key={option.id}>
                  <FormLabel>
                    {option.name}{' '}
                    <Box as="span" color="gray.600">
                      optional
                    </Box>
                  </FormLabel>
                  <ChipsInput
                    isReadOnly
                    colorScheme="primary"
                    placeholder={`+ ${option.name}`}
                    values={watch(`options.${index}.values` as const)}
                    onEdit={() => setOptionValueSelectOpen(index)}
                  />
                </FormControl>
              );
            }
            return (
              <Flex key={option.id} alignItems="center" width="100%">
                <Paragraph>Customization: {option.name}</Paragraph>
                <HStack ml="auto" spacing="0.5rem">
                  <IconButton
                    variant="icon"
                    onPress={() => setEditCustomization(option as CustomizationOptionData & { id: string })}
                  >
                    <Pencil color="gray.600" />
                  </IconButton>
                  <IconButton
                    variant="icon"
                    onPress={() => {
                      if (option.optionId) {
                        const actualOption = product?.options?.nodes?.find(
                          (o) => o!.id === option.optionId
                        ) as CustomizationOption;
                        if (
                          actualOption?.orderLineItemCustomizations?.nodes?.length ||
                          actualOption?.cartItemCustomizations?.nodes?.length ||
                          actualOption?.checkoutLineItemCustomizations?.nodes?.length
                        ) {
                          setCannotDeleteCustomization(true);
                        } else {
                          setDeleteCustomization(option?.optionId);
                        }
                      } else {
                        removeOption(options.findIndex((o) => o.id === option.id));
                      }
                    }}
                  >
                    {option.optionId ? <Trash color="red.500" /> : <Minus />}
                  </IconButton>
                </HStack>
              </Flex>
            );
          })}
          <Button
            variant="ghost"
            colorScheme="primary"
            iconLeft={<Plus colorScheme="primary" />}
            onPress={() => setCreateCustomization(true)}
          >
            Add customization
          </Button>
          <Caption1 color="gray.600">
            Customizations allow customers to personalize or add details to their order. You will see this text when
            fulfilling their order.
          </Caption1>
          {Boolean(variants.length > 1) ? (
            <Overline color="gray.700" width="100%" fontSize="sm" lineHeight="2.5rem" pt="1rem">
              {variants.length} Variants
            </Overline>
          ) : (
            <Overline color="gray.700" width="100%" fontSize="sm" lineHeight="2.5rem" pt="1rem">
              Inventory
            </Overline>
          )}
          <VStack spacing="0">
            {variants.map((variant, index) => {
              // Get the minimum quantity for the variant
              const v: VariantDetailsFragment = product?.variants?.nodes?.find((v) => v!.id === variant.variantId)!;
              const minQuantity = v?.inventoryItem?.quantity?.reserved ?? 0;
              const images = watch(`variants.${index}.images` as const).filter((i) => (i as any).remove !== true);
              const removed = watch(`variants.${index}.removed`);
              const toggleRemoved = () =>
                setValue(`variants.${index}.removed`, !getValues(`variants.${index}.removed`));

              return (
                <VStack key={variant.id}>
                  {v &&
                    (v?.quantity.reserved === 0 ? (
                      <DeleteVariantAlert
                        onDelete={async () => {
                          // Delete the variant
                          await onDeleteVariant?.(variant.variantId!);
                          // Mark the variant as removed
                          setValue(`variants.${index}.variantId`, null, { shouldDirty: false, shouldTouch: false });
                          setValue(`variants.${index}.removed`, true, { shouldDirty: false, shouldTouch: false });
                        }}
                        onClose={() => setConfirmDeleteVariant(null)}
                        isOpen={confirmDeleteVariant === variant.variantId}
                      />
                    ) : (
                      <CannotDeleteVariantAlert
                        variant={v}
                        onClose={() => setConfirmDeleteVariant(null)}
                        isOpen={confirmDeleteVariant === variant.variantId}
                      />
                    ))}
                  {Boolean(variant.optionValues.length) && (
                    <HStack height="3rem" onClick={() => !v && variants.length > 1 && toggleRemoved()}>
                      <HStack width="100%" alignItems="center" spacing="0.5rem">
                        {variant.optionValues.map((v, i) =>
                          v.color ? (
                            <HStack alignItems="center" spacing="0.5rem" key={`variant-${index}-${i}`}>
                              <Box height="1.5rem" width="1.5rem" borderRadius="full" bg={v.color} />
                              <Paragraph>{v.label}</Paragraph>
                            </HStack>
                          ) : (
                            <Paragraph key={`variant-${index}-${i}`}>{v.label}</Paragraph>
                          )
                        )}
                      </HStack>

                      {variants.length > 1 &&
                        (v ? (
                          (product?.variants?.nodes?.length ?? 0) > 1 && (
                            <IconButton
                              colorScheme="red"
                              variant="icon"
                              onPress={() => setConfirmDeleteVariant(variant.variantId!)}
                            >
                              <Trash color="red.500" />
                            </IconButton>
                          )
                        ) : (
                          <IconButton colorScheme="gray" variant="icon" onPress={toggleRemoved}>
                            {removed ? <Plus /> : <Minus />}
                          </IconButton>
                        ))}
                    </HStack>
                  )}
                  {!removed && (
                    <VStack>
                      {variants.length > 1 && (
                        <HStack>
                          {images.map((image, i) => (
                            <ProductImagePicker
                              key={`variant-${index}-image-${i}`}
                              order={i}
                              selectedImage={image}
                              onClearImage={() => {
                                if (image.__typename === 'VariantImage') {
                                  setValue(
                                    `variants.${index}.images` as const,
                                    getValues(`variants.${index}.images` as const).map((i) =>
                                      i.id === image.id ? { ...image, remove: true } : i
                                    ),
                                    { shouldDirty: true }
                                  );
                                } else {
                                  setValue(
                                    `variants.${index}.images` as const,
                                    getValues(`variants.${index}.images` as const).filter((i) => i.id !== image.id),
                                    { shouldDirty: true }
                                  );
                                }
                              }}
                              onUpdateImage={(image) => {
                                setValue(
                                  `variants.${index}.images` as const,
                                  getValues(`variants.${index}.images` as const).map((i) =>
                                    i.id === image.id ? { ...image, updated: true } : i
                                  ),
                                  { shouldDirty: true }
                                );
                                // Update product image as well
                                const images = getValues('images');
                                for (let j = 0; j < images.length; j++) {
                                  if (images[j].id === image.id) {
                                    setValue(`images.${index}` as const, { ...image, updated: true } as SelectedImage, {
                                      shouldDirty: true
                                    });
                                  }
                                }
                              }}
                            />
                          ))}
                          {Boolean(watch(`variants.${index}.images` as const).length < 4) && (
                            <ProductImagePicker
                              order={images.length}
                              onUpdateImage={() => { }}
                              onClearImage={() => { }}
                              existingImages={existingImages.filter((i) => !images.find((o) => o.id === i.id))}
                              onSelectImage={(image) => {
                                let img = image;
                                if (image.__typename === 'ProductImage') {
                                  img = { ...image, added: true };
                                }

                                setValue(
                                  `variants.${index}.images` as const,
                                  [...getValues(`variants.${index}.images` as const), img],
                                  { shouldDirty: true }
                                );
                                // Only add images to other variants if the product hasn't been created yet
                                if (!product) {
                                  const variants = getValues('variants');
                                  for (let i = 0; i < variants.length; i++) {
                                    // Find variants with matching color values
                                    if (
                                      i !== index &&
                                      variants[i].optionValues[0]?.label === variants[index].optionValues[0]?.label
                                    ) {
                                      // Add image to all the variants with the matching color
                                      setValue(
                                        `variants.${i}.images` as const,
                                        [...getValues(`variants.${i}.images` as const), img],
                                        { shouldDirty: true }
                                      );
                                    }
                                  }
                                }
                              }}
                            />
                          )}
                        </HStack>
                      )}
                      {Boolean(options.filter((o) => o.type === 'CustomizationOption').length) && (
                        <VStack py="0.75rem">
                          {options
                            .filter((o) => o.type === 'CustomizationOption')
                            .map((o) => (
                              <Checkbox
                                key={o.id}
                                isChecked={watch(`variants.${index}.customizations`)?.includes(o.name) ?? false}
                                colorScheme="primary"
                                onChange={(checked) => {
                                  if (checked) {
                                    setValue(`variants.${index}.customizations`, [
                                      ...(getValues(`variants.${index}.customizations`) ?? []),
                                      o.name
                                    ]);
                                  } else {
                                    setValue(
                                      `variants.${index}.customizations`,
                                      getValues(`variants.${index}.customizations`)?.filter((id) => id !== o.name) ?? []
                                    );
                                  }
                                }}
                              >
                                Enable {o.name} Customization
                              </Checkbox>
                            ))}
                        </VStack>
                      )}
                      <HStack>
                        <FormControl flex="1">
                          <FormLabel>
                            {t('fields.price.label')}{' '}
                            <Box as="span" color="gray.600">
                              required
                            </Box>
                          </FormLabel>
                          <InputGroup>
                            <InputLeft>
                              <Money />
                            </InputLeft>
                            <Controller
                              control={control}
                              name={`variants.${index}.price` as const}
                              rules={{
                                required: true
                              }}
                              render={({ field: { ref, value, name, onBlur, onChange } }) => (
                                <NumberFormat
                                  getInputRef={ref}
                                  customInput={PriceBaseInput}
                                  fixedDecimalScale
                                  allowLeadingZeros
                                  decimalSeparator="."
                                  decimalScale={2}
                                  allowNegative={false}
                                  value={value}
                                  onChange={(e) => {
                                    setCustomPrices({ ...customPrices, [index]: true });
                                    onChange(e);
                                  }}
                                  name={name}
                                  onBlur={onBlur}
                                  autoFocus={false}
                                />
                              )}
                            />
                          </InputGroup>
                        </FormControl>
                        <FormControl flex="1">
                          <FormLabel>
                            MSRP (Retail Price){' '}
                            <Box as="span" color="gray.600">
                              opt.
                            </Box>
                          </FormLabel>
                          <InputGroup>
                            <InputLeft>
                              <Money />
                            </InputLeft>
                            <Controller
                              control={control}
                              name={`variants.${index}.retailPrice` as const}
                              rules={{}}
                              render={({ field: { ref, value, name, onBlur, onChange } }) => (
                                <NumberFormat
                                  getInputRef={ref}
                                  customInput={PriceBaseInput}
                                  fixedDecimalScale
                                  allowLeadingZeros
                                  decimalSeparator="."
                                  decimalScale={2}
                                  allowNegative={false}
                                  value={value}
                                  onChange={(e) => {
                                    setCustomRetailPrices({ ...customRetailPrices, [index]: true });
                                    onChange(e);
                                  }}
                                  name={name}
                                  onBlur={onBlur}
                                  autoFocus={false}
                                />
                              )}
                            />
                          </InputGroup>
                        </FormControl>
                      </HStack>
                      <HStack width="100%">
                        <FormControl flex="1">
                          <FormLabel>
                            Weight{' *'}{' '}
                            <Box as="span" color="gray.600">
                              required
                            </Box>
                          </FormLabel>
                          <InputGroup flex="1">
                            <InputLeft>
                              <Package />
                            </InputLeft>
                            <Box flex="1">
                              <Controller
                                control={control}
                                name={`variants.${index}.weight` as const}
                                rules={{
                                  required: true
                                }}
                                render={({ field: { ref, value, name, onBlur, onChange } }) => (
                                  <NumberFormat
                                    getInputRef={ref}
                                    customInput={WeightBaseInput}
                                    allowLeadingZeros
                                    decimalSeparator="."
                                    decimalScale={2}
                                    allowNegative={false}
                                    value={value}
                                    onChange={(e) => {
                                      setCustomWeights({ ...customWeights, [index]: true });
                                      onChange(e);
                                    }}
                                    name={name}
                                    onBlur={onBlur}
                                    autoFocus={false}
                                  />
                                )}
                              />
                            </Box>
                            <Box right="1px" position="absolute">
                              <NativeSelect
                                border="none"
                                bg="transparent"
                                height="calc(3rem - 2px)"
                                width="3.5rem"
                                px="0.5rem"
                                backgroundPosition="right 0.5rem top 50%"
                                autoFocus={false}
                                {...register(`variants.${index}.weightUnit` as const, {
                                  required: true
                                })}
                              >
                                <option value={WeightUnit.OUNCES}>{tCommon('units.weight.ounces.short')}</option>
                                <option value={WeightUnit.POUNDS}>{tCommon('units.weight.pounds.short')}</option>
                                <option value={WeightUnit.GRAMS}>{tCommon('units.weight.grams.short')}</option>
                                <option value={WeightUnit.KILOGRAMS}>{tCommon('units.weight.kilograms.short')}</option>
                              </NativeSelect>
                            </Box>
                          </InputGroup>
                        </FormControl>
                        <FormControl flex="1">
                          <FormLabel>
                            Cost{' '}
                            <Box as="span" color="gray.600">
                              opt.
                            </Box>
                          </FormLabel>
                          <InputGroup flex="1">
                            <InputLeft>
                              <Coin />
                            </InputLeft>
                            <Controller
                              control={control}
                              name={`variants.${index}.cost` as const}
                              render={({ field: { ref, value, name, onBlur, onChange } }) => (
                                <NumberFormat
                                  getInputRef={ref}
                                  customInput={PriceBaseInput}
                                  fixedDecimalScale
                                  allowLeadingZeros
                                  decimalSeparator="."
                                  decimalScale={2}
                                  allowNegative={false}
                                  value={value}
                                  onChange={(e) => {
                                    setCustomCosts({ ...customCosts, [index]: true });
                                    onChange(e);
                                  }}
                                  name={name}
                                  onBlur={onBlur}
                                  autoFocus={false}
                                />
                              )}
                            />
                          </InputGroup>
                        </FormControl>
                      </HStack>
                      <HStack>
                        <FormControl flex="1">
                          <FormLabel>
                            Aisle{' '}
                            <Box as="span" color="gray.600">
                              opt.
                            </Box>
                          </FormLabel>
                          <Input
                            placeholder="0A"
                            colorScheme="primary"
                            {...register(`variants.${index}.aisle` as const)}
                          />
                        </FormControl>
                        <FormControl flex="1">
                          <FormLabel>
                            Bin{' '}
                            <Box as="span" color="gray.600">
                              opt.
                            </Box>
                          </FormLabel>
                          <Input
                            placeholder="1234"
                            colorScheme="primary"
                            {...register(`variants.${index}.bin` as const)}
                          />
                        </FormControl>
                      </HStack>
                      <FormControl direction="row" alignItems="center" width="100%">
                        <FormLabel>{t('fields.quantity.label')}</FormLabel>
                        <HStack spacing="0.5rem" flex="1">
                          <IconButton
                            variant="icon"
                            mr="2"
                            ml="auto"
                            isDisabled={watch(`variants.${index}.quantity` as const) === minQuantity}
                            autoFocus={false}
                            onPress={() => {
                              if (getValues(`variants.${index}.quantity` as const) !== minQuantity) {
                                setValue(
                                  `variants.${index}.quantity` as const,
                                  getValues().variants[index].quantity - 1,
                                  {
                                    shouldDirty: true
                                  }
                                );
                              }
                            }}
                          >
                            <Minus />
                          </IconButton>
                          <Input
                            maxWidth="4.5rem"
                            textAlign="center"
                            placeholder={t('fields.quantity.placeholder')}
                            colorScheme="primary"
                            autoComplete="off"
                            inputMode="numeric"
                            autoFocus={false}
                            onKeyDown={(e) => {
                              if (
                                !/^\d$/.test(e.key) &&
                                e.key !== 'Backspace' &&
                                e.key !== 'Delete' &&
                                e.key !== 'ArrowLeft' &&
                                e.key !== 'ArrowRight'
                              ) {
                                e.preventDefault();
                              }
                            }}
                            {...register(`variants.${index}.quantity` as const, {
                              valueAsNumber: true, // Convert input value to number
                              min: minQuantity,
                              required: true
                            })}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value); // Parse the input value as a float
                              if (Number.isNaN(value) || typeof value !== 'number') {
                                setValue(`variants.${index}.quantity` as const, 0, { shouldDirty: true });
                              }
                            }}
                          />
                          <IconButton
                            variant="icon"
                            ml="2"
                            autoFocus={false}
                            onPress={() => {
                              setValue(
                                `variants.${index}.quantity` as const,
                                getValues().variants[index].quantity + 1,
                                {
                                  shouldDirty: true
                                }
                              );
                            }}
                          >
                            <Plus />
                          </IconButton>
                        </HStack>
                      </FormControl>
                      <FormControl direction="row" alignItems="center" width="100%">
                        <FormLabel>{t('fields.maxReservable.label')}</FormLabel>
                        <HStack spacing="0.5rem" flex="1">
                          <IconButton
                            variant="icon"
                            mr="2"
                            ml="auto"
                            autoFocus={false}
                            isDisabled={
                              watch(`variants.${index}.maxReservable` as const) === 1 ||
                              watch(`variants.${index}.maxReservable` as const) === null
                            }
                            onPress={() => {
                              if (
                                getValues(`variants.${index}.maxReservable` as const) !== 1 &&
                                getValues(`variants.${index}.maxReservable` as const) !== null
                              ) {
                                setValue(
                                  `variants.${index}.maxReservable` as const,
                                  (getValues().variants[index].maxReservable ?? 0) - 1,
                                  { shouldDirty: true }
                                );
                                setCustomMaxReservable({ ...customMaxReservable, [index]: true });
                              }
                            }}
                          >
                            <Minus />
                          </IconButton>
                          <Input
                            maxWidth="4.5rem"
                            textAlign="center"
                            placeholder={t('fields.maxReservable.placeholder')}
                            colorScheme="primary"
                            autoComplete="off"
                            inputMode="numeric"
                            autoFocus={false}
                            onKeyDown={(e) => {
                              if (!/^\d$/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
                                e.preventDefault();
                              }
                            }}
                            {...register(`variants.${index}.maxReservable`, {
                              valueAsNumber: true,
                              onChange: () => setCustomMaxReservable({ ...customMaxReservable, [index]: true })
                            })}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value); // Parse the input value as a float
                              if (Number.isNaN(value) || typeof value !== 'number') {
                                setValue(`variants.${index}.maxReservable` as const, 0, { shouldDirty: true });
                              }
                            }}
                          />
                          <IconButton
                            variant="icon"
                            ml="2"
                            autoFocus={false}
                            onPress={() => {
                              setValue(
                                `variants.${index}.maxReservable`,
                                (getValues().variants[index].maxReservable ?? 0) + 1,
                                { shouldDirty: true }
                              );
                              setCustomMaxReservable({ ...customMaxReservable, [index]: true });
                            }}
                          >
                            <Plus />
                          </IconButton>
                        </HStack>
                      </FormControl>
                      <FormControl>
                        <FormLabel>
                          {t('fields.barcode.label')}{' '}
                          <Box as="span" color="gray.600">
                            optional
                          </Box>
                        </FormLabel>
                        <InputGroup flex="1">
                          <InputLeft>
                            <Barcode />
                          </InputLeft>
                          <Input
                            placeholder={t('fields.barcode.placeholder')}
                            colorScheme="primary"
                            autoComplete="off"
                            isInvalid={Boolean(formErrors.variants?.[index]?.barcode)}
                            inputMode="numeric"
                            autoFocus={false}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === 'Tab') e.preventDefault();
                            }}
                            {...register(`variants.${index}.barcode`, {
                              maxLength: JATANGO_BARCODE_LENGTH,
                              required: false,
                              validate: (value) => (value ? validateBarcode(value) : true)
                            })}
                          />
                        </InputGroup>
                        {formErrors.variants?.[index]?.barcode && (
                          <FormErrorText>{t('fields.barcode.errors.invalid')}</FormErrorText>
                        )}
                      </FormControl>
                      <FormControl>
                        <FormLabel>
                          {t('fields.sku.label')}{' '}
                          <Box as="span" color="gray.600">
                            optional
                          </Box>
                        </FormLabel>
                        <InputGroup>
                          <InputLeft>
                            <Tag />
                          </InputLeft>
                          <Input
                            placeholder={t('fields.sku.placeholder')}
                            colorScheme="primary"
                            autoComplete="off"
                            autoFocus={false}
                            isInvalid={Boolean(formErrors?.variants?.[index]?.sku)}
                            {...register(`variants.${index}.sku` as const, {
                              required: false
                            })}
                          />
                        </InputGroup>
                      </FormControl>
                    </VStack>
                  )}
                </VStack>
              );
            })}
          </VStack>
        </VStack>
        <VStack width="100%" flex="1">
          <Overline
            color="gray.700"
            width="100%"
            fontSize="sm"
            lineHeight="2.5rem"
            borderTopStyle="solid"
            borderTopWidth="1px"
            borderTopColor="gray.200"
            pt="1rem"
          >
            Shipping
          </Overline>
          <FormControl isDisabled={loadingShippingProfiles}>
            <FormLabel>Shipping profile</FormLabel>
            <NativeSelect
              value={watch('shippingProfileId') ?? ''}
              onChange={(e) => {
                const shippingProfileId = e.target.value as string;
                setValue('shippingProfileId', shippingProfileId ?? null, { shouldDirty: true });
              }}
              colorScheme="primary"
              bg="transparent"
            >
              <option value="" disabled>
                Select a shipping profile
              </option>
              {shippingProfiles.map((shippingProfile) => (
                <option key={shippingProfile.id} value={shippingProfile.id}>
                  {shippingProfile.name}
                </option>
              ))}
            </NativeSelect>
            <FormHelpText>
              Select a shipping profile to automatically estimate shipping prices for your customers.
            </FormHelpText>
          </FormControl>
        </VStack>
        <VStack width="100%" flex="1">
          <Overline
            color="gray.700"
            width="100%"
            fontSize="sm"
            lineHeight="2.5rem"
            borderTopStyle="solid"
            borderTopWidth="1px"
            borderTopColor="gray.200"
            pt="1rem"
          >
            Tax
          </Overline>
          <FormControl width="100%">
            <FormLabel>Tax category</FormLabel>
            <InputGroup>
              <Input
                isReadOnly
                colorScheme="primary"
                placeholder="Select a tax category"
                value={taxCategory?.name}
                onFocus={() => setSelectTaxCategoryOpen(true)}
              />
              <InputRight>
                <ChevronDown color="gray.500" />
              </InputRight>
            </InputGroup>
            <FormHelpText>
              We use tax categories to determine if your product is taxable during checkout. If the tax category we
              select is incorrect, you may select another above.
            </FormHelpText>
          </FormControl>
        </VStack>
        {!Boolean(product) ? (
          <VStack width="100%" flex="1">
            <Checkbox
              isChecked={watch('printBarcodes')}
              colorScheme="primary"
              aria-label="Generate and print barcodes"
              onChange={(value) => setValue('printBarcodes', value)}
            >
              Generate and print barcodes
            </Checkbox>
            <Button
              colorScheme="primary"
              variant="outline"
              buttonSize="lg"
              isDisabled={!isValid || loadingShippingProfiles || !watch('categoryId')}
              isLoading={loading}
              onPress={() => submitForm('add-another')()}
            >
              Publish and add another
            </Button>
            <Button
              colorScheme="primary"
              buttonSize="lg"
              type="submit"
              isDisabled={!isValid || loadingShippingProfiles || !watch('categoryId')}
              isLoading={loading}
            >
              Publish product
            </Button>
          </VStack>
        ) : (
          <VStack width="100%" flex="1">
            <Button
              colorScheme="primary"
              variant="outline"
              buttonSize="lg"
              isLoading={loading}
              iconLeft={<Print colorScheme="primary" />}
              onPress={() => submitForm('print-barcodes')()}
            >
              Print barcodes
            </Button>
            <Button
              colorScheme="red"
              variant="outline"
              buttonSize="lg"
              isLoading={loading}
              iconLeft={<Trash colorScheme="red" />}
              onPress={() => setConfirmArchiveProduct(true)}
            >
              Archive product
            </Button>
            {product &&
              (product?.quantity.reserved === 0 ? (
                <ArchiveProductAlert
                  isOpen={confirmArchiveProduct}
                  product={product}
                  onClose={() => setConfirmArchiveProduct(false)}
                  onArchive={() => onArchive?.(product.id)}
                />
              ) : (
                <CannotArchiveProductAlert
                  isOpen={confirmArchiveProduct}
                  product={product}
                  onClose={() => setConfirmArchiveProduct(false)}
                />
              ))}
          </VStack>
        )}
      </VStack>
    </>
  );
};

export default ProductForm;