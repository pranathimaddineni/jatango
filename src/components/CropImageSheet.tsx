import React, { FC, useCallback, useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle
} from '@jatango/design';
import { Check, Close } from '@jatango/icons';
import Cropper from 'react-easy-crop';
import { Area, Point, Size } from 'react-easy-crop/types';
import { ImageRegion } from '@/api';

export type CropImageSheetProps = BottomSheetProps & {
  src: string;
  focusRegion?: ImageRegion | null;
  onCrop: (size: Size, focusRegion: Area) => Promise<void> | void;
};

export const CropImageSheet: FC<CropImageSheetProps> = ({ onClose, isOpen, src, focusRegion, onCrop, ...props }) => {
  const [zoom, setZoom] = useState<number>(1);
  const [mediaSize, setMediaSize] = useState<Size | null>(null);
  const [crop, setCrop] = useState<Point>({
    x: 0,
    y: 0
  });
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const onComplete = useCallback(async () => {
    setLoading(true);
    await onCrop?.(mediaSize!, croppedAreaPixels!);
    setLoading(false);
  }, [onCrop, mediaSize, croppedAreaPixels]);

  return (
    <BottomSheet onClose={onClose} isOpen={isOpen} isDismissable {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Crop Image</BottomSheetTitle>
          <BottomSheetButton isDisabled={!Boolean(croppedAreaPixels)} isLoading={loading} onPress={onComplete}>
            <Check color="primary.500" />
          </BottomSheetButton>
        </BottomSheetHeader>
        <BottomSheetBody padding="0" position="relative">
          <Cropper
            maxZoom={2}
            aspect={1}
            showGrid
            objectFit="contain"
            cropShape="rect"
            image={src}
            crop={crop}
            zoom={zoom}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            initialCroppedAreaPixels={focusRegion ?? undefined}
            onMediaLoaded={(mediaSize) => {
              setMediaSize({ height: mediaSize.naturalHeight, width: mediaSize.naturalWidth });
            }}
            onCropComplete={(_, croppedAreaPixels) => setCroppedAreaPixels(croppedAreaPixels)}
          />
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CropImageSheet;
