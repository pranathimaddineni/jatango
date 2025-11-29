import React, { FC, useState } from 'react';
import { Flex, Center, FlexProps, Paragraph, Spinner } from '@jatango/design';
import { useDropzone } from 'react-dropzone';
import ProductImageActionButtom from './ProductImageActionButton';
import { Plus } from '@jatango/icons';
import { useTranslation } from 'next-i18next';
import { ImageRegion, ProductImageFragment, VariantImageFragment } from '@/api';
import { v4 as uuid } from 'uuid';
import CropImageSheet from '@/components/CropImageSheet';
import { useSrcUrl } from '@/lib/hooks/images';
import { getCroppedImageBlob } from '@/lib';
import { SelectImageSheet } from '@/components/SelectImageSheet';

export type UploadImage = {
  __typename: 'UploadImage';
  id: string;
  imageId?: string;
  order: number;
  uploading: boolean;
  error: boolean;
  uploadUrl?: string;
  image: {
    file: File;
    croppedSrc: string;
    focusRegion: ImageRegion;
    width: number;
    height: number;
  };
};

export type RemovableImage = (ProductImageFragment | VariantImageFragment) & {
  remove?: boolean;
  updated?: boolean;
  added?: boolean;
};

export type SelectedImage = UploadImage | RemovableImage;

export type ProductImagePickerProps = FlexProps & {
  cover?: boolean;
  order: number;
  selectedImage?: SelectedImage | null;
  existingImages?: SelectedImage[];
  onSelectImage?: (image: SelectedImage) => Promise<void> | void;
  onUpdateImage?: (image: SelectedImage) => Promise<void> | void;
  onClearImage?: () => Promise<void> | void;
};

const ProductImagePicker: FC<ProductImagePickerProps> = ({
  cover,
  order,
  selectedImage,
  existingImages = [],
  onSelectImage,
  onUpdateImage,
  onClearImage,
  ...props
}) => {
  const { t } = useTranslation('products');
  const [file, setFile] = useState<File | null>(null);
  const [crop, setCrop] = useState<boolean>(false);
  const [selectImage, setSelectImage] = useState<boolean>(false);

  const { getRootProps, getInputProps, open, isDragActive, isDragReject } = useDropzone({
    onDrop: (acceptedFiles: File[]) => {
      setFile(acceptedFiles[0]);
      setCrop(true);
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

  const filled = Boolean(selectedImage);
  const croppedSrc = selectedImage?.image.croppedSrc ?? null;
  const currentFile = file ?? (selectedImage as UploadImage)?.image.file ?? null;

  const { url: src } = useSrcUrl(currentFile);
  const currentSrc = src ?? (selectedImage as ProductImageFragment)?.image.originalSrc;

  const uploading = selectedImage?.__typename === 'UploadImage' && selectedImage?.uploading;

  return (
    <>
      <Flex
        size={cover ? '15.5rem' : '4.5rem'}
        borderRadius="1rem"
        position="relative"
        boxShadow={filled ? '0px 0px 16px rgba(17, 17, 17, 0.1);' : null}
        backgroundColor="gray.10"
        style={{
          cursor: 'pointer'
        }}
        aria-label={t('fields.images.add')}
        onClick={() => {
          if (filled) setCrop(true);
          else if (existingImages?.length) setSelectImage(true);
        }}
        {...props}
        {...(!filled && !existingImages?.length ? getRootProps() : {})}
      >
        {filled ? (
          <>
            <img
              src={croppedSrc!}
              alt="Uploaded image"
              height="100%"
              width="100%"
              style={{
                outline: 'none',
                borderRadius: '1rem',
                objectFit: 'cover'
              }}
            />
            {uploading ? (
              <Center
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                bg="gray.800"
                opacity={0.4}
                borderRadius="1rem"
              >
                <Spinner color="white" size="2rem" />
              </Center>
            ) : (
              <ProductImageActionButtom
                action="remove"
                actionButtonSize={cover ? 'lg' : 'sm'}
                onPress={() => onClearImage?.()}
                aria-label={t('fields.images.remove')}
              />
            )}
          </>
        ) : (
          <>
            {!Boolean(existingImages?.length) && <input {...getInputProps()} />}
            <Center
              width="100%"
              height="100%"
              border="1px"
              borderRadius="1rem"
              borderStyle="dashed"
              borderColor={color}
            >
              {cover && (
                <Flex alignItems="center">
                  <Plus size="5" color="gray.500" />
                  <Paragraph color="gray.500">{t('fields.images.cover')}</Paragraph>
                </Flex>
              )}
            </Center>
            <ProductImageActionButtom
              action="add"
              actionButtonSize={cover ? 'lg' : 'sm'}
              onPress={() => {
                if (existingImages?.length) setSelectImage(true);
                else open();
              }}
              aria-label={t('fields.images.add')}
            />
          </>
        )}
      </Flex>
      {currentSrc && (
        <CropImageSheet
          isOpen={crop}
          onClose={() => setCrop(false)}
          src={currentSrc}
          focusRegion={selectedImage?.image?.focusRegion}
          onCrop={async (size, focusRegion) => {
            const blobUrl = await getCroppedImageBlob(currentSrc, focusRegion, { height: 512, width: 512 });
            if (filled) {
              await onUpdateImage?.({
                ...selectedImage!,
                image: {
                  ...selectedImage!.image,
                  croppedSrc: blobUrl,
                  focusRegion
                }
              } as SelectedImage);
            } else {
              await onSelectImage?.({
                __typename: 'UploadImage',
                id: uuid(),
                order,
                uploading: false,
                error: false,
                image: {
                  croppedSrc: blobUrl,
                  file: file!,
                  height: size.height,
                  width: size.width,
                  focusRegion
                }
              });
            }
            setCrop(false);
            setFile(null);
          }}
        />
      )}
      {Boolean(existingImages?.length) && (
        <SelectImageSheet
          isOpen={selectImage}
          images={existingImages!}
          onClose={() => setSelectImage(false)}
          onUpload={(file) => {
            setSelectImage(false);
            setFile(file);
            setCrop(true);
          }}
          onSelect={(image) => {
            setSelectImage(false);
            onSelectImage?.(image);
          }}
        />
      )}
    </>
  );
};

export default ProductImagePicker;
