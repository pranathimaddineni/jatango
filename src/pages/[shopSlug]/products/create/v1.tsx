import React, { useCallback, useState } from 'react';
import { Page } from '@/lib';
import { withCreateProduct } from '@/ssr';
import DialogLayout from '@/layouts/DialogLayout';
import ProductForm, { convertProductData, ProductData } from '@/components/products/forms/ProductForm';
import { useRouter } from 'next/router';
import { getId, useCreateProduct, useShopBySlug, useUploadImages } from '@/api';
import { VStack } from '@jatango/design';
import { toast } from 'react-toastify';
import { SelectedImage, UploadImage } from '@/components/products/ProductImagesPicker';
import { FieldNamesMarkedBoolean } from 'react-hook-form';
import _ from 'lodash';
import { getMobileOperatingSystem } from '@/lib/utils/userAgent';

const AdminCreateProductPage: Page = (props) => {
  const { query, push, reload, replace } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [createProduct, { errors }] = useCreateProduct();
  const [uploadImages] = useUploadImages();
  const [loading, setLoading] = useState<boolean>(false);

  const redirect = useCallback(
    async (addAnother: boolean, printBarcodes: boolean) => {
      if (addAnother) {
        if (printBarcodes) await replace(`/${query.shopSlug}/products/create?printBarcodes=true`);
        reload();
        window.scrollTo(0, 0);
      } else {
        await push(`/${query.shopSlug}/products`);
      }
    },
    [query]
  );

  const onSubmit = useCallback(
    async (data: ProductData, _updatedFields: FieldNamesMarkedBoolean<ProductData>, addAnother: boolean) => {
      setLoading(true);
      try {
        const images = [
          ...data.images,
          ...data.variants.reduce((prev, variant) => [...prev, ...variant.images], [] as SelectedImage[])
        ];
        const createImages = _.uniqBy(
          images.filter((i) => i.__typename === 'UploadImage') as UploadImage[],
          (i) => i.id
        );
        const uploadedImages = await uploadImages({ shopId: shop!.id, images: createImages });

        // Create the product input from the product data
        const createProductInput = convertProductData(
          data,
          shop!.id,
          data.shippingProfileId ?? shop!.defaultShippingProfileId!,
          shop!.defaultShopLocationId!,
          data.taxCategoryId,
          uploadedImages
        );

        const basePrice = Number(createProductInput.variants?.[0]?.prices?.basePrice);
        const retailPrice = Number(createProductInput.variants?.[0]?.prices?.retailPrice);
        try {
          if (!retailPrice || (basePrice && retailPrice && retailPrice > basePrice)) {
            const { product, errors } = await createProduct(createProductInput);

            if (!errors) {
              if (data.printBarcodes) {
                const { default: print } = await import('print-js');
                const barcodeUrl = `/api/barcodes/product/${getId(product!.id)}.pdf`;
                const mobileOS = getMobileOperatingSystem();
                if (mobileOS === 'iOS' || mobileOS === 'Android') {
                  window.open(barcodeUrl, '_blank');
                  await redirect(addAnother, true);
                } else {
                  print({
                    printable: barcodeUrl,
                    onError: (error) => {
                      console.error(error);
                      redirect(addAnother, true);
                      window.open(barcodeUrl, '_blank');
                    },
                    onLoadingStart: () => console.info('Loading PDF...'),
                    onLoadingEnd: () => console.info('PDF file loaded.'),
                    onPrintDialogClose: () => redirect(addAnother, true)
                  });
                }
              } else {
                await redirect(addAnother, false);
              }
            } else {
              toast.error('Error creating product.');
              setLoading(false);
            }
          } else {
            setLoading(false);
            toast.error('MSRP should be greater than selling price');
          }
        } catch (error) {
          setLoading(false);
          console.error(error);
          toast.error('Error creating product, please try again later.');
        }
      } catch (error) {
        console.error(error);
        toast.error('Error uploading product images, please try again later.');
      }
    },
    [shop]
  );

  return shop ? (
    <VStack alignItems="center" p="1rem" {...props}>
      <ProductForm
        maxWidth="40rem"
        shop={shop}
        errors={errors}
        onSubmit={onSubmit}
        loading={loading}
        printBarcodes={Boolean(query.printBarcodes)}
      />
    </VStack>
  ) : null;
};

AdminCreateProductPage.layout = (props) => {
  const { query, push } = useRouter();
  return <DialogLayout title="Create product" onClose={() => push(`/${query.shopSlug}/products`)} {...props} />;
};

export default AdminCreateProductPage;

export const getServerSideProps = withCreateProduct();