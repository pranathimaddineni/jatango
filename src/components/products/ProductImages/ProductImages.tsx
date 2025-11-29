import React, { FC } from 'react';
import { FlexProps, HStack, VStack } from '@jatango/design';
import { ProductImageFragment, VariantImageFragment } from '@/api';
import ProductImagePreview from './components/ProductImagePreview';

export type ProductImagesProps = FlexProps & {
  productImages: (ProductImageFragment | VariantImageFragment)[];
};

const ProductImages: FC<ProductImagesProps> = ({ productImages, ...props }) => {
  return (
    <HStack {...props}>
      <ProductImagePreview cover src={productImages[0]?.image.croppedSrc} />
      <VStack>
        {productImages.length > 1 && <ProductImagePreview src={productImages[1].image.croppedSrc} />}
        {productImages.length > 2 && <ProductImagePreview src={productImages[2].image.croppedSrc} />}
        {productImages.length > 3 && <ProductImagePreview src={productImages[3].image.croppedSrc} />}
      </VStack>
    </HStack>
  );
};

export default ProductImages;
