import React, { createContext, useCallback, useContext, useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import {
  AddVariantImagesInput,
  getId,
  OptionFragment,
  ProductImageFragment,
  toGidString,
  useAddOptionValue,
  useAddProductImages,
  useAddVariantImages,
  useAddVariantOptionValue,
  useArchiveProduct,
  useCreateOption,
  useCreateVariant,
  useDeleteOption,
  useDeleteProductImage,
  useDeleteVariant,
  useDeleteVariantImage,
  useProduct,
  useRemoveOptionValue,
  useRemoveVariantOptionValue,
  useShopBySlug,
  useUpdateImage,
  useUpdateInventoryItem,
  useUpdateLocationInventory,
  useUpdateOption,
  useUpdateProduct,
  useUpdateVariant,
  useUploadImages
} from '@/api';
import { Center, IconButton, Spinner, VStack } from '@jatango/design';
import ProductForm, {
  convertInventoryItemData,
  convertVariantData,
  CustomizationOptionData,
  OptionValueData,
  ProductData,
  VariantData
} from '@/components/products/forms/ProductForm';
import DialogLayout from '@/layouts/DialogLayout';
import { useRouter } from 'next/router';
import { Check } from '@jatango/icons';
import { FieldNamesMarkedBoolean } from 'react-hook-form';
import { UploadImage } from '@/components/products/ProductImagesPicker';
import { toast } from 'react-toastify';
import _ from 'lodash';
import { getMobileOperatingSystem } from '@/lib/utils/userAgent';

type EditProductContextType = {
  updating: boolean;
  setUpdating: (value: boolean) => void;
};

const EditProductContext = createContext<EditProductContextType>({ updating: false, setUpdating: () => {} });

const AdminEditProductPage: Page = (props) => {
  const { query, replace } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { product, refetch } = useProduct(toGidString('Product', query.productId as string));
  const [updateProduct] = useUpdateProduct();
  const [archiveProduct] = useArchiveProduct();
  const [updateVariant] = useUpdateVariant();
  const [deleteVariant] = useDeleteVariant();
  const [uploadImages] = useUploadImages();
  const [addProductImages] = useAddProductImages();
  const [addVariantImages] = useAddVariantImages();
  const [createVariant] = useCreateVariant();
  const [addOptionValue] = useAddOptionValue();
  const [removeOptionValue] = useRemoveOptionValue();
  const [updateImage] = useUpdateImage();
  const [updateInventoryItem] = useUpdateInventoryItem();
  const [updateLocationInventory] = useUpdateLocationInventory();
  const [deleteProductImage] = useDeleteProductImage();
  const [deleteVariantImage] = useDeleteVariantImage();
  const [createOption] = useCreateOption();
  const [updateOption] = useUpdateOption();
  const [deleteOption] = useDeleteOption();
  const [addVariantOptionValue] = useAddVariantOptionValue();
  const [removeVariantOptionValue] = useRemoveVariantOptionValue();
  const { setUpdating, updating } = useContext(EditProductContext);

  const onSubmit = useCallback(
    async (data: ProductData, dirtyFields: FieldNamesMarkedBoolean<ProductData>) => {
      setUpdating(true);
      const promises: Promise<any>[] = [];

      if (Object.keys(dirtyFields).some((key) => ['name', 'slug', 'categoryId', 'description'].includes(key))) {
        promises.push(
          updateProduct({
            productId: product!.id,
            name: data.name,
            slug: data.slug,
            description: data.description,
            categoryId: data.categoryId
          })
        );
      }

      // The options available
      let options = product?.options?.nodes ?? [];

      // Determine the new options to create
      const newOptions = data.options.filter(
        (o) => o.type === 'CustomizationOption' && !o.optionId
      ) as CustomizationOptionData[];

      if (newOptions.length) {
        // Create the new options
        const createdOptions = await Promise.all(
          newOptions.map((o) =>
            createOption({
              productId: product!.id,
              createOption: {
                customizationOption: {
                  name: o.name,
                  required: o.required,
                  maxLength: o.maxLength,
                  minLength: o.minLength,
                  enableEmojis: o.enableEmojis,
                  enableLetters: o.enableLetters,
                  enableNumbers: o.enableNumbers,
                  uppercaseOnly: o.uppercaseOnly
                }
              }
            })
          )
        );

        // Update the list of options
        options = [...options, ...createdOptions.map((o) => o.option as OptionFragment)];
      }

      const newOptionValues = data.options
        .filter((o) => o.type === 'SelectOption')
        .reduce((values, option) => [...values, ...option.values], [] as OptionValueData[])
        .filter((v) => !v.id);

      if (newOptionValues.length) {
        const results = await Promise.all(
          newOptionValues.map((v) =>
            addOptionValue({
              optionId: data.options.find((o) => o.values.find((ov) => ov.label === v.label))?.optionId!,
              addOptionValue: v.color
                ? {
                    colorOptionValue: {
                      id: v.label,
                      color: v.color,
                      label: v.label
                    }
                  }
                : {
                    textOptionValue: {
                      id: v.label,
                      label: v.label
                    }
                  }
            })
          )
        );

        // Update option values with their respective IDs
        for (const result of results) {
          const optionValue = data.options
            .find((o) => o.optionId === result.optionValue?.optionId)
            ?.values.find((v) => v.label === result.optionValue?.label);

          if (optionValue) optionValue.id = result.optionValue?.id;
        }
      }

      const removedOptionValues = [];
      for (const option of product?.options?.nodes ?? []) {
        removedOptionValues.push(
          ...(option?.optionValues?.nodes?.filter(
            (ov) => !data.options.find((o) => o.optionId === option!.id)?.values?.find((dv) => dv.id === ov?.id)
          ) ?? [])
        );
      }

      if (removedOptionValues.length) {
        promises.push(
          ...removedOptionValues.map((ov) =>
            removeOptionValue({
              optionId: ov!.optionId,
              optionValueId: ov!.id
            })
          )
        );
      }

      let updatedVariants: VariantData[] = [];
      const newVariants = data.variants.filter((v) => !Boolean(v.variantId) && !v.removed);
      if (dirtyFields['shippingProfileId'] || dirtyFields['taxCategoryId']) {
        updatedVariants = data.variants.filter((v) => Boolean(v.variantId) && !v.removed);
      } else if (dirtyFields['variants']) {
        updatedVariants = data.variants.filter(
          (v, i) =>
            v.variantId &&
            !v.removed &&
            Object.keys(dirtyFields['variants']?.[i] ?? {}).some((key) => ['price', 'retailPrice'].includes(key))
        );
      }

      if (newVariants.length) {
        promises.push(
          ...newVariants.map((v) =>
            createVariant({
              productId: product!.id,
              ...convertVariantData(
                v,
                data.options,
                data.shippingProfileId ?? shop!.defaultShippingProfileId!,
                shop?.defaultShopLocationId!,
                data.taxCategoryId
              )
            })
          )
        );
      }

      if (updatedVariants.length) {
        if (
          !updatedVariants?.[0]?.retailPrice ||
          (updatedVariants?.[0]?.price &&
            updatedVariants?.[0]?.retailPrice &&
            Number(updatedVariants?.[0]?.retailPrice) > Number(updatedVariants?.[0]?.price))
        ) {
          promises.push(
            ...updatedVariants.map((v) =>
              updateVariant({
                variantId: v.variantId!,
                prices: {
                  basePrice: v.price ? parseFloat(v.price).toFixed(2) : '0.00',
                  retailPrice: v.retailPrice ? parseFloat(v.retailPrice).toFixed(2) : '0.00'
                },
                shippingProfileId: data.shippingProfileId,
                taxCategoryId: data.taxCategoryId
              })
            )
          );
        } else {
          toast.error('MSRP should be greater than selling price');
        }
      }

      const updatedInventoryItems = data.variants.filter((v, i) => {
        return (
          v.variantId &&
          !v.removed &&
          Object.keys(dirtyFields['variants']?.[i] ?? {}).some((key) =>
            ['sku', 'cost', 'barcode', 'maxReservable', 'weight', 'weightUnit', 'aisle', 'bin'].includes(key)
          )
        );
      });

      if (updatedInventoryItems.length) {
        promises.push(
          ...updatedInventoryItems.map((v) =>
            updateInventoryItem({
              inventoryItemId: product!.variants!.nodes!.find((variant) => variant!.id === v.variantId)!.inventoryItem!
                .id,
              ...convertInventoryItemData(v, shop?.defaultShopLocationId!)
            })
          )
        );
      }

      const updatedLocationInventories = data.variants.filter(
        (v, i) =>
          v.variantId &&
          !v.removed &&
          (dirtyFields['variants']?.[i]?.['quantity'] ||
            dirtyFields['variants']?.[i]?.['aisle'] ||
            dirtyFields['variants']?.[i]?.['bin'])
      );

      if (updatedLocationInventories.length) {
        promises.push(
          ...updatedLocationInventories.map((v) =>
            updateLocationInventory({
              locationInventoryId: product!.variants!.nodes!.find((variant) => variant!.id === v.variantId)!
                .inventoryItem!.locationInventories!.nodes![0]!.id,
              quantity: v.quantity ?? 0,
              stockLocation: {
                //aisle: v.aisle ?? null,
                //bin: v.bin ?? null
              },
              incoming: 0
            })
          )
        );
      }

      const newUploads = _.uniqBy(
        [
          ...(data.images.filter((i) => i.__typename === 'UploadImage') as UploadImage[]),
          ...data.variants.reduce(
            (prev, variant) => [
              ...prev,
              ...(variant.images.filter((i) => i.__typename === 'UploadImage') as UploadImage[])
            ],
            [] as UploadImage[]
          )
        ],
        (i) => i.id
      );

      try {
        let uploadedImages: UploadImage[] = [];
        if (newUploads.length) {
          uploadedImages = await uploadImages({ shopId: shop!.id, images: newUploads });
        }

        const updateImages = _.uniqBy(
          data.images.filter(
            (i) => (i.__typename === 'ProductImage' || i.__typename === 'VariantImage') && i.updated
          ) as ProductImageFragment[],
          (i) => i.id
        );

        const removeProductImages = data.images.filter(
          (i) => i.__typename === 'ProductImage' && i.remove
        ) as ProductImageFragment[];

        const removeVariantImages = data.variants
          .map((v) =>
            v.images
              .filter((i) => i.__typename === 'VariantImage' && i.remove)
              .map((i) => ({ variantId: v.variantId!, imageId: i.imageId! }))
          )
          .reduce((prev, inputs) => [...prev, ...inputs], []);

        const addProductImagesInputs = data.images
          .filter((i) => i.__typename === 'UploadImage')
          .map((i) => ({ imageId: i.imageId! }));

        const addVariantImagesInputs = data.variants
          .map(
            (v) =>
              ({
                variantId: v.variantId,
                images: v.images
                  .filter((i) => i.__typename === 'UploadImage' || (i as any)?.added)
                  .map((i) => ({ imageId: i.imageId }))
              } as AddVariantImagesInput)
          )
          .filter((i) => i.images.length !== 0);

        if (updateImages.length) {
          await Promise.all(
            updateImages.map((i) =>
              updateImage({
                imageId: i.imageId,
                focusRegion: i.image.focusRegion
              })
            )
          );
        }

        if (addProductImagesInputs.length) {
          await addProductImages({
            productId: product!.id,
            images: addProductImagesInputs
          });
        }

        if (addVariantImagesInputs.length) {
          await Promise.all(addVariantImagesInputs.map((i) => addVariantImages(i)));
        }

        if (removeProductImages.length) {
          await Promise.all(
            removeProductImages.map((i) =>
              deleteProductImage({
                productId: product!.id,
                imageId: i.imageId
              })
            )
          );
        }

        if (removeVariantImages.length) {
          await Promise.all(removeVariantImages.map((i) => deleteVariantImage(i)));
        }

        const removeVariantOptionValues = product?.variants?.nodes
          ?.map((v) => {
            const variantData = data.variants.find((vd) => vd.variantId === v?.id);
            return v?.optionValues?.nodes
              ?.filter((ov) => ov!.__typename === 'CustomizationOptionValue')
              .map((ov) => {
                const customization = variantData?.customizations.find((c) => c === ov!.option.name);
                if (!customization) {
                  const optionValueId = options.find((o) => o!.id === ov?.optionId)?.optionValues?.nodes?.[0]?.id;
                  if (optionValueId) {
                    return {
                      variantId: v!.id,
                      optionValueId
                    };
                  }
                }
              });
          })
          .flat()
          .filter((v) => Boolean(v));

        if (removeVariantOptionValues?.length) {
          promises.push(...removeVariantOptionValues?.map((input) => removeVariantOptionValue(input!)));
        }

        const addVariantOptionValues = data.variants
          .map((v) =>
            v.customizations?.map((c) => {
              // Attempt to find the existing option value for the variant
              const optionValue = product?.variants?.nodes
                ?.find((pv) => v!.variantId === pv!.id)
                ?.optionValues?.nodes?.filter((ov) => ov!.__typename === 'CustomizationOptionValue')
                .find((ov) => ov!.option.name === c);

              if (!optionValue) {
                return {
                  variantId: v.variantId!,
                  optionValueId: options.find((o) => o!.name === c)?.optionValues?.nodes?.[0]!.id!
                };
              }

              return null;
            })
          )
          .flat()
          .filter((v) => Boolean(v));

        if (addVariantOptionValues.length) {
          promises.push(...addVariantOptionValues.map((input) => addVariantOptionValue(input!)));
        }

        await Promise.all(promises);

        if (data.printBarcodes) {
          const { default: print } = await import('print-js');
          const barcodeUrl = `/api/barcodes/product/${getId(product!.id)}.pdf`;
          const mobileOS = getMobileOperatingSystem();
          if (mobileOS === 'iOS' || mobileOS === 'Android') {
            window.open(barcodeUrl, '_blank');
            await refetch();
            setUpdating(false);
          } else {
            print({
              printable: barcodeUrl,
              type: 'pdf',
              onError: (error) => {
                setUpdating(false);
                console.error(error);
                // Redirect to barcode in new tab
                window.open(barcodeUrl, '_blank');
              },
              onLoadingStart: () => console.info('Loading PDF...'),
              onLoadingEnd: async () => {
                console.info('PDF file loaded.');
                await refetch();
                setUpdating(false);
              }
            });
          }
        } else {
          await replace(`/${shop!.slug}/products`);
        }
      } catch (error) {
        console.error(error);
        toast.error('Error updating product.');
        setUpdating(false);
      }
    },
    [product, shop, setUpdating]
  );

  const onArchive = useCallback(async (productId: string) => {
    await toast.promise(archiveProduct({ productId }), {
      success: 'Product archived',
      error: 'Error archiving product'
    });
    await replace(`/${shop!.slug}/products`);
  }, []);

  const onDeleteVariant = useCallback(async (variantId: string) => {
    await toast.promise(deleteVariant({ variantId }), {
      success: 'Variant deleted',
      error: 'Error deleting product'
    });
  }, []);

  const onUpdateOption = useCallback(
    async (data: CustomizationOptionData) =>
      toast.promise(
        updateOption({
          optionId: data.optionId!,
          productId: product?.id!,
          name: data.name,
          required: data.required,
          minLength: data.minLength,
          maxLength: data.maxLength,
          enableEmojis: data.enableEmojis,
          enableLetters: data.enableLetters,
          enableNumbers: data.enableNumbers,
          uppercaseOnly: data.uppercaseOnly
        }),
        {
          success: 'Option updated',
          error: 'Error updating option'
        }
      ),
    [product]
  );

  const onDeleteOption = useCallback(
    async (optionId: string) =>
      toast.promise(deleteOption({ optionId, productId: product!.id }), {
        success: 'Option deleted',
        error: 'Error deleting option'
      }),
    [product]
  );

  return Boolean(product) ? (
    <VStack alignItems="center" p="1rem" {...props}>
      <ProductForm
        id="product-form"
        maxWidth="40rem"
        shop={product!.shop}
        product={product!}
        onSubmit={onSubmit}
        loading={updating}
        onArchive={onArchive}
        onDeleteVariant={onDeleteVariant}
        onUpdateOption={onUpdateOption}
        onDeleteOption={onDeleteOption}
      />
    </VStack>
  ) : (
    <Center height="30rem" {...props}>
      <Spinner size="4.5rem" color="primary.500" />
    </Center>
  );
};


AdminEditProductPage.layout = (props) => {
  const [updating, setUpdating] = useState<boolean>(false);

  return (
    <EditProductContext.Provider value={{ updating, setUpdating }}>
      <DialogLayout
        title="Edit product"
        buttonRight={
          <IconButton
            colorScheme="primary"
            variant="solid"
            buttonSize="md"
            type="submit"
            borderRadius="full"
            style={{ flexShrink: 0 }}
            isLoading={updating}
            {...({ form: 'product-form' } as any)}
          >
            <Check color="white" />
          </IconButton>
        }
        {...props}
      />
    </EditProductContext.Provider>
  );
};

export default AdminEditProductPage;

export const getServerSideProps = withShopAdminLayout({
  translations: ['categories', 'products']
});
