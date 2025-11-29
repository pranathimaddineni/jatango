import React, { FC } from 'react';
import { Flex, FlexProps } from '@jatango/design';
import { SelectedImage } from '@/components/products/ProductImagesPicker';

export type SelectableImage = FlexProps & {
  image: SelectedImage;
};

export const SelectableImage: FC<SelectableImage> = ({ image, ...props }) => {
  return (
    <Flex
      size="4.5rem"
      borderRadius="1rem"
      position="relative"
      boxShadow="0px 0px 16px rgba(17, 17, 17, 0.1);"
      backgroundColor="gray.10"
      style={{
        cursor: 'pointer'
      }}
      {...props}
    >
      <img
        src={image.image.croppedSrc!}
        alt="Uploaded image"
        height="100%"
        width="100%"
        style={{
          outline: 'none',
          borderRadius: '1rem',
          objectFit: 'cover'
        }}
      />
    </Flex>
  );
};

export default SelectableImage;
