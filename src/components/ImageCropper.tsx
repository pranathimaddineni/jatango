import React, { FC, useState, useCallback } from 'react';
import Cropper, { CropperProps } from 'react-easy-crop';
import BottomSheet from './Dialogs/BottomSheet';
import CheckIcon from '@mui/icons-material/Check';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { colors } from '../theme/colors';

interface ImageCropperProps extends Partial<Omit<CropperProps, "onCropComplete" | "cropShape">> {
  cropShape?: 'rect' | 'round';
  image: string;
  onCropComplete: (croppedImage: Blob, croppedAreaPixels?: any) => void;
  setImage?: React.Dispatch<React.SetStateAction<string | null>>;
  handleOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  cropSize?: {
    width: number;
    height: number;
  }
}

const ImageCropper: FC<ImageCropperProps> = ({ image, onCropComplete, cropShape = 'rect', handleOpen, cropSize }) => {
  const [isOpen, setIsOpen] = useState<boolean>(true); // Initially open
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [croppedImage, setCroppedImage] = useState<Blob | null>(null);
  const [isDragging, setIsDragging] = useState(false);  // Track dragging state

  const handleClose = () => {
    if (handleOpen) {
      handleOpen?.(false);
    } else {
      setIsOpen(false);
    }
  };

  const handleCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCrop = async () => {
    try {
      if (image && croppedAreaPixels) {
        const croppedImageBlob = await getCroppedImage(image, croppedAreaPixels);
        setCroppedImage(croppedImageBlob);
        if (onCropComplete) {
          onCropComplete(croppedImageBlob, croppedAreaPixels);
        }
        setIsOpen(false);
      }
    } catch (e) {
      console.error('Error cropping image:', e);
    }
  };

  const getCroppedImage = (imageSrc: string, crop: any) => {
    return new Promise<Blob>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scaleX = img.naturalWidth / img.width;
        const scaleY = img.naturalHeight / img.height;
        canvas.width = crop.width;
        canvas.height = crop.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to Crop image'));
          return;
        }
        ctx.drawImage(
          img,
          crop.x * scaleX,
          crop.y * scaleY,
          crop.width * scaleX,
          crop.height * scaleY,
          0,
          0,
          crop.width,
          crop.height
        );
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Failed to Crop Image'));
            return;
          }
          resolve(blob);
        }, 'image/jpeg');
      };
      img.src = imageSrc;
    });
  };

  return (
    <>
      <BottomSheet
        contentPadding="0px"
        fullScreen
        title="Crop Image"
        open={isOpen}
        onClose={handleClose}
        leftButton={
          <IconButton onClick={handleClose}>
            <StyledCloseIcon />
          </IconButton>
        }
        rightButton={
          <IconButton onClick={handleCrop}>
            <CheckIcon />
          </IconButton>
        }
      >
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={handleCropComplete}
          showGrid={true}
          cropShape={cropShape}
          cropSize={cropSize}
          restrictPosition={true}
          zoomSpeed={0.1}
          zoomWithScroll={true}
          onInteractionStart={() => setIsDragging(true)}
          onInteractionEnd={() => setIsDragging(false)}
        />
      </BottomSheet>
    </>
  );
};

export default ImageCropper;

const StyledCloseIcon = styled(CloseIcon)(() => ({
  fill: colors.black
}));
