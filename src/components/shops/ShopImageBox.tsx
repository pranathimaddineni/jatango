import { Box, styled } from '@mui/material';
import React, { FC, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ImageSelector from 'src/img/Image Selector.svg';
import ImageCropper from '../ImageCropper';
import { colorTokens } from '../../theme/color-tokens';
import UploadIcon from '../../img/UploadIcon.svg';

const ImageBox: FC<{
  image: string | null;
  setImage: React.Dispatch<React.SetStateAction<string | null>>;
  type: 'shop' | 'cover';
}> = ({ image, setImage, type }) => {
  const [isCropperOpen, setIsCropperOpen] = useState(false);

  const modifyImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const imageUrl = URL.createObjectURL(event.target.files[0]);
      setImage(imageUrl);
      setIsCropperOpen(true); // Open cropper when image is selected
    }
  };

  const handleCropComplete = (croppedImage: Blob) => {
    const croppedImageUrl = URL.createObjectURL(croppedImage);
    setImage(croppedImageUrl);
    setIsCropperOpen(false);
  };

  return (
    <OptionsBox>
      {image ? (
        <>
          <PreviewImage src={image} alt="preview image" />
          <label htmlFor={`${type}-image-input`}>
            <EditImageButton>
              <EditOutlinedIcon />
              <input type="file" onChange={modifyImage} accept="image/*" id={`${type}-image-input`} />
            </EditImageButton>
          </label>
        </>
      ) : (
        <label htmlFor={`${type}-image-input`}>
          <UploadIconWrapper>
            <UploadIcon />
            <HiddenInput type="file" onChange={modifyImage} accept="image/*" id={`${type}-image-input`} />
          </UploadIconWrapper>
        </label>
      )}
      {image && isCropperOpen && <ImageCropper image={image} onCropComplete={handleCropComplete} setImage={setImage} />}
    </OptionsBox>
  );
};

export default ImageBox;

const OptionsBox = styled(Box)`
  position: relative;
  width: 72px;
  height: 72px;
`;


const EditImageButton = styled(Box)`
  position: absolute;
  bottom: -10px;
  right: -10px;
  background-color: white;
  border-radius: 50%;
  width: 8px;
  height: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 12px;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22); /* Add the box-shadow here */
  color: gray;
  & > svg {
    font-size: 24px; /* Adjust icon size */
  }
  input {
    display: none;
  }
`;

const AddImageButton = styled(Box)`
  position: absolute;
  bottom: -10px;
  right: -10px;
  background-color: $(colo);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 12px;
  background-color: ${colorTokens.buttonBackgroundDefault}; /* Apply the purple500 color from color-tokens.tsx */

  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22); /* Add the box-shadow here */

  & > svg {
    font-size: 32px; /* Adjust icon size */
    color: white;
  }
  input {
    display: none;
  }
`;
const PreviewImage = styled('img')`
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22);
`;

const UploadIconWrapper = styled(Box)`
  cursor: pointer;  
`;


const HiddenInput = styled('input')`
  display: none;
`;
