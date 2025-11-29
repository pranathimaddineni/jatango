import React, { Dispatch, FC, SetStateAction, useEffect, useMemo, useRef, useState } from 'react';
import { Box, ThemeProvider, createTheme, styled } from '@mui/material';
import OutlineButton from '../../../componentsV2/buttons/OutlineButton';
import { Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import AddPhoto from '../../../img/add-photo.svg';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import ImageCropper from '../../ImageCropper';
import { colors } from '../../../theme/colors';
import { SnackbarStatus } from '../../forms/ShippingForm';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { v4 as uuid } from 'uuid';

interface AddProductImagesProps {
  setProdImages?: (images: any[]) => void;
  editProdImages?: any;
  setRemovedImages?: Dispatch<SetStateAction<any[]>>;
}

const AddProductImages: FC<AddProductImagesProps> = ({ setProdImages, editProdImages, setRemovedImages}) => {
  const theme = useMemo(() => createTheme(), []);
  const supportedFormats = ['image/png', 'image/jpeg'];
  const maxFileSize = 50 * 1024 * 1024;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const transformedImages =
    editProdImages?.map((imageNode: any) => ({
      __typename: 'UploadImage',
      id: uuid(),
      order: 0,
      uploading: false,
      error: false,
      type:'old',
      imageId:imageNode?.imageId,
      image: {
        croppedSrc: imageNode.image?.croppedSrc || '',
        file: null,
        height: 148,
        width: 148,
        focusRegion: null
      }
    })) || [];
  const [shopImages, setShopImages] = useState<{ src: string; file: File | null }[]>([]);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [croppedImages, setCroppedImages] = useState<any[]>(transformedImages || []);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const uploadFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if ((file && file.size > maxFileSize) || (file && !supportedFormats.includes(file.type))) {
      const message = file.size > maxFileSize ? 'File Size exceeds 50 MB' : 'File format is not supported';
      setOpenSnackbar({
        open: true,
        description: message
      });
    } else {
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setShopImages((prevImages) => [...prevImages, { src: newImage, file }]);
          setIsCropperOpen(true);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleCropComplete = (croppedImage: Blob, index: number,croppedAreaPixels:any) => {
    const croppedImageUrl = URL.createObjectURL(croppedImage);
    const file = shopImages[index]?.file;
    const img = new Image();
    img.src = croppedImageUrl;
    img.onload = () => {
      const croppedImageInfo = {
        __typename: 'UploadImage',
        id: uuid(),
        order: index,
        uploading: false,
        error: false,
        type:'new',
        image: {
          croppedSrc: croppedImageUrl,
          file: file!,
          height: croppedAreaPixels.height,
          width: croppedAreaPixels.width,
          focusRegion: {
            x: croppedAreaPixels.x,
            y: croppedAreaPixels.y,
            width: croppedAreaPixels.width,
            height: croppedAreaPixels.height
          }
        }
      };
      setCroppedImages((prevImages) => [...prevImages, croppedImageInfo]);
      setIsCropperOpen(false);
      setShopImages((prevImages) => {
        const newImages = [...prevImages];
        newImages.splice(index, 1);
        return newImages;
      });
    };
  };

  const handleImageRemove = (index: number) => {
    setCroppedImages((prevImages) => {
      const updatedImages = prevImages.filter((_, i) => i !== index);
      const removedImage = prevImages[index];
      if (removedImage?.type === 'old' && removedImage?.imageId) {
        setRemovedImages?.((prevRemoved) => [...prevRemoved, removedImage.imageId]);
      }
      return updatedImages;
    });
  };
  

  useEffect(() => {
    if (croppedImages) {
      setProdImages?.(croppedImages);
    }
  }, [croppedImages]);

  
  return (
    <ThemeProvider theme={theme}>
      {croppedImages && croppedImages.length > 0 ? (
        <ScrollableBox>
          {croppedImages.map((image, index) => (
            <ImageContainer key={index}>
              <PreviewImage src={image.image.croppedSrc} alt="preview image" />
              <CloseIconWrapper>
                <CloseIcon fontSize="small" onClick={() => handleImageRemove(index)} />
              </CloseIconWrapper>
            </ImageContainer>
          ))}

          {croppedImages.length < 4 && (
            <DottedBox>
              <Box
                display="flex"
                justifyContent="center"
                onClick={uploadFile}
                minWidth="104px"
                minHeight="70px"
                alignItems={'center'}
                color={colorTokens.borderSelected}
              >
                <AddIcon />
              </Box>
              <FileInput type="file" ref={fileInputRef} onChange={handleFileChange} />
            </DottedBox>
          )}
        </ScrollableBox>
      ) : (
        <>
          <DottedBox required={true}>
            <OutlineButton size="small" onClick={uploadFile}>
              <Box paddingRight="4px" display="flex" alignItems="center">
                <AddPhoto />
              </Box>
              Add Photos
            </OutlineButton>
            <FileInput type="file" ref={fileInputRef} onChange={handleFileChange} />
            <Paragraph size="xs" paddingTop="8px" color={colorTokens.textSubtle} marginBottom="9px">
              <Paragraph size="xs" component="span" color={colorTokens.iconAlert}>
                *
              </Paragraph>{' '}
              1 photo required
            </Paragraph>
          </DottedBox>
        </>
      )}
      {isCropperOpen &&
        shopImages.map((item, index) => (
          <ImageCropper
            key={index}
            image={item.src}
            onCropComplete={(croppedImage,croppedAreaPixels) => handleCropComplete(croppedImage, index,croppedAreaPixels)}
            setImage={(newImage: any) => {
              setShopImages((prevImages) => {
                const updatedImages = [...prevImages];
                updatedImages[index] = { ...updatedImages[index], src: newImage as string };
                return updatedImages;
              });
            }}
          />
        ))}
      {openSnackbar.open && (
        <SnackbarComponent
          margin="70px 16px 0px 16px"
          open={openSnackbar.open}
          autoHideDuration={6000}
          severity="error"
          onClose={() => {
            setOpenSnackbar(defaultSnackbarStatus);
          }}
          description={openSnackbar.description}
        />
      )}
    </ThemeProvider>
  );
};
export default AddProductImages;

const DottedBox = styled(Box)<{ required?: boolean }>`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23D4D7E8' stroke-width='4' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
  padding: 32px 0px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${({ required }) => (required ? '#D21FFF0D' : 'transparent')};
`;

const FileInput = styled('input')`
  display: none;
`;

const PreviewImage = styled('img')`
  max-width: 136px;
  max-height: 136px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22);
`;

const ImageContainer = styled(Box)`
  max-width: 136px;
  max-height: 136px;
  position: relative;
`;

const CloseIconWrapper = styled(Box)`
  position: absolute;
  bottom: -8px;
  right: -8px;
  background: ${colors.gray500};
  color: ${colors.white};
  border-radius: 16px;
  padding: 4px;
  display: flex;
  align-items: center;
  &:hover {
    background: rgba(255, 255, 255, 0.9);
  }
`;

const ScrollableBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '16px',
  overflowX: 'auto',
  paddingBottom:'16px',
  overflowY: 'hidden',
  whiteSpace: 'nowrap',
  '&::-webkit-scrollbar': {
    display: 'none', 
  },
  scrollbarWidth: 'none', 
  msOverflowStyle: 'none', 
}));