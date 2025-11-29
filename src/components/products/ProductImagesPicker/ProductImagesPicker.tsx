import React, { FC } from 'react';
import { FlexProps, HStack, VStack } from '@jatango/design';
import ProductImagePicker, { SelectedImage } from './components/ProductImagePicker';

export type ProductImagesPickerProps = FlexProps & {
  selectedImages: SelectedImage[];
  onAddImage: (image: SelectedImage) => Promise<void> | void;
  onUpdateImage: (image: SelectedImage) => Promise<void> | void;
  onRemoveImage: (image: SelectedImage) => Promise<void> | void;
};

const ProductImagesPicker: FC<ProductImagesPickerProps> = ({
  selectedImages,
  onAddImage,
  onUpdateImage,
  onRemoveImage,
  ...props
}) => {
  return (
    <HStack {...props}>
      <ProductImagePicker
        cover
        order={0}
        selectedImage={selectedImages[0]}
        onClearImage={() => onRemoveImage(selectedImages[0])}
        onUpdateImage={onUpdateImage}
        onSelectImage={onAddImage}
      />
      <VStack>
        {selectedImages.length > 0 && (
          <ProductImagePicker
            order={1}
            selectedImage={selectedImages[1]}
            onClearImage={() => onRemoveImage(selectedImages[1])}
            onUpdateImage={onUpdateImage}
            onSelectImage={onAddImage}
          />
        )}
        {selectedImages.length > 1 && (
          <ProductImagePicker
            order={2}
            selectedImage={selectedImages[2]}
            onClearImage={() => onRemoveImage(selectedImages[2])}
            onUpdateImage={onUpdateImage}
            onSelectImage={onAddImage}
          />
        )}
        {selectedImages.length > 2 && (
          <ProductImagePicker
            order={3}
            selectedImage={selectedImages[3]}
            onClearImage={() => onRemoveImage(selectedImages[3])}
            onUpdateImage={onUpdateImage}
            onSelectImage={onAddImage}
          />
        )}
      </VStack>
    </HStack>
  );
};

export default ProductImagesPicker;
