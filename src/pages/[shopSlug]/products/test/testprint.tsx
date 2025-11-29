import { getId, toGidString, useProduct, useShopBySlug } from '@/api';
import ProductForm, { ProductData } from '@/components/products/forms/ProductForm';
import DialogLayout from '@/layouts/DialogLayout';
import { Page, getMobileOperatingSystem } from '@/lib';
import { Center, Spinner, VStack } from '@jatango/design';
import { useRouter } from 'next/router';
import { useCallback } from 'react';

const AdminEditProductPage: Page = (props) => {
  const { query, replace } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { product, refetch } = useProduct(toGidString('Product', 'w0VUpgY16UK178bmZhCOAA'));
  const onSubmit = useCallback(
    async (data: ProductData) => {
      try {
        if (data.printBarcodes) {
          const { default: print } = await import('print-js');
          const barcodeUrl = `/api/barcodes/product/${getId(product!.id)}.pdf`;
          const mobileOS = getMobileOperatingSystem();
          console.log(mobileOS);

          print({
            printable: barcodeUrl,
            type: 'pdf',
            onError: (error) => {
              console.error(error);

              window.open(barcodeUrl, '_blank');
            },
            onLoadingStart: () => console.info('Loading PDF...'),
            onLoadingEnd: async () => {
              console.info('PDF file loaded.');
              await refetch();
            }
          });
        } else {
          await replace(`/${shop!.slug}/products`);
        }
      } catch (error) {
        console.error(error);
      }
    },
    [product, shop]
  );

  return Boolean(product) ? (
    <VStack alignItems="center" p="1rem" {...props}>
      <ProductForm id="product-form" maxWidth="40rem" shop={product!.shop} product={product!} onSubmit={onSubmit} />
    </VStack>
  ) : (
    <Center height="30rem" {...props}>
      <Spinner size="4.5rem" color="primary.500" />
    </Center>
  );
};

AdminEditProductPage.layout = (props) => {
  return <DialogLayout title="test printing" {...props} />;
};

export default AdminEditProductPage;
