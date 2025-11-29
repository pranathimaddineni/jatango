import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Center,
  Flex,
  VStack,
  Paragraph,
  Overline
} from '@jatango/design';
import React, { FC } from 'react';
import { Close, Plus } from '@jatango/icons';
import { SelectedImage } from '@/components/products/ProductImagesPicker';
import SelectableImage from '@/components/SelectImageSheet/components/SelectableImage';
import { useDropzone } from 'react-dropzone';

export type SelectImageSheetProps = BottomSheetProps & {
  images: SelectedImage[];
  onSelect: (image: SelectedImage) => Promise<void> | void;
  onUpload: (file: File) => Promise<void> | void;
};

export const SelectImageSheet: FC<SelectImageSheetProps> = ({
  onClose,
  isOpen,
  images,
  onSelect,
  onUpload,
  ...props
}) => {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop: (acceptedFiles: File[]) => {
      onUpload(acceptedFiles[0]);
    },
    accept: ['image/jpeg', 'image/png'],
    multiple: false
  });

  let color;

  if (isDragReject) {
    color = 'red.500';
  } else {
    if (isDragActive) {
      color = 'primary.500';
    } else {
      color = 'gray.500';
    }
  }

  return (
    <BottomSheet onClose={onClose} isOpen={isOpen} isDismissable {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent maxHeight="calc(100vh - 5rem)" autoFocus={false}>
        <BottomSheetHeader pr="3.5rem">
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Select Image</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody>
          <VStack alignItems="center" pb="2rem" spacing="2rem">
            <VStack width="100%">
              <Overline color="gray.700" width="100%" fontSize="sm" lineHeight="2.5rem">
                Existing images
              </Overline>
              <Flex flexWrap="wrap">
                {images.map((image) => (
                  <SelectableImage
                    mr="0.5rem"
                    mb="0.5rem"
                    key={image.id}
                    image={image}
                    onClick={() => onSelect(image)}
                  />
                ))}
              </Flex>
            </VStack>
            <Flex
              size="15.5rem"
              borderRadius="1rem"
              position="relative"
              backgroundColor="gray.10"
              style={{
                cursor: 'pointer'
              }}
              {...getRootProps()}
            >
              <input {...getInputProps()} />
              <Center
                width="100%"
                height="100%"
                border="1px"
                borderRadius="1rem"
                borderStyle="dashed"
                borderColor={color}
              >
                <Flex alignItems="center">
                  <Plus size="5" color="gray.500" />
                  <Paragraph color="gray.500">Upload new image</Paragraph>
                </Flex>
              </Center>
            </Flex>
          </VStack>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default SelectImageSheet;
