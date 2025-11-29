import React, { FC } from 'react';
import { Flex } from '@jatango/design';

export type ProductImagePreviewProps = {
  cover?: boolean;
  src?: string | null;
};

const ProductImagePreview: FC<ProductImagePreviewProps> = ({ cover, src, ...props }) => {
  return (
    <Flex
      size={cover ? '15.5rem' : '4.5rem'}
      borderRadius="1rem"
      position="relative"
      boxShadow={src ? '0px 0px 16px rgba(17, 17, 17, 0.1)' : undefined}
      backgroundImage={src ? `url(${src})` : undefined}
      backgroundSize="cover"
      backgroundColor="gray.10"
      {...props}
    />
  );
};

export default ProductImagePreview;
