import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import React, { FC, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ImageCropper from '../../components/ImageCropper';
import { colorTokens } from '../../theme/color-tokens';
import ProfilePlaceholder from '@/img/profile-placeholder.svg';

const ProfilePhotoUpload: FC<{
  image: string | null;
  croppedImage: string | undefined;
  setImage: React.Dispatch<React.SetStateAction<string | null>>;
  setCroppedImage: React.Dispatch<React.SetStateAction<string | null>>;
}> = ({ image, croppedImage, setImage, setCroppedImage }) => {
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
    setCroppedImage(croppedImageUrl)
    setIsCropperOpen(false);
  };

  return (
    <OptionsBox>
      {image && croppedImage ? (
        <>
          <PreviewImage src={croppedImage} alt="preview image" />
          <label htmlFor={`profile-image-input`} >
            <EditImageButton onClick={() => setIsCropperOpen(true)}>
              <EditOutlinedIcon />
              {/* <input type="file" onChange={modifyImage} accept="image/*" id={`${type}-image-input`} /> */}
            </EditImageButton>
          </label>
        </>
      ) : (
        <label htmlFor={`profile-image-input`}>
          {/* <ImageSelector></ImageSelector> */}
          <ProfilePlaceholder />
          <AddImageButton>
            <AddIcon />
            <input
              type="file"
              onChange={modifyImage}
              accept="image/*"
              id={`profile-image-input`}            />
          </AddImageButton>
        </label>
      )}
      {image && isCropperOpen && <ImageCropper cropShape='round' image={image} handleOpen={setIsCropperOpen} onCropComplete={handleCropComplete} setImage={setCroppedImage} />}
    </OptionsBox>
  );
};

export default ProfilePhotoUpload;

const OptionsBox = styled(Box)`
  position: relative;
  width: 104px;
  height: 104px;
`;

const EditImageButton = styled(Box)`
  position: absolute;
  bottom: 0px;
  right: 0px;
  box-sizing: border-box;
  background-color: ${colorTokens.buttonBackgroundDefault};
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 6px;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22); /* Add the box-shadow here */
  color: gray;
  & > svg {
    font-size: 20px; /* Adjust icon size */
    color: white;
  }
    input {
    display: none;
  }
`;

const AddImageButton = styled(Box)`
  position: absolute;
  bottom: 0px;
  right: 0px;
  box-sizing: border-box;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 6px;
  background-color: ${colorTokens.buttonBackgroundDefault}; /* Apply the purple500 color from color-tokens.tsx */

  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22); /* Add the box-shadow here */

  & > svg {
    font-size: 20px; /* Adjust icon size */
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
  border-radius: 100%;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22);
`;