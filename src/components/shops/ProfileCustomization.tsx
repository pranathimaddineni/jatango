import React, { SetStateAction, useEffect, useMemo, useState } from 'react';
import { Box, ThemeProvider, createTheme, styled } from '@mui/material';
import { Heading, Paragraph } from '../../theme/text-variants';
import { useRouter } from 'next/router';
import { colorTokens } from '../../theme/color-tokens';
import ImageBox from './ShopImageBox';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import Input from '../../componentsV2/inputs/Input';
import { useAddShopImages, useCreateImageUploads, useCreateShopCustomization, useShopBySlug } from '../../api';
const ProfileCustomization = ({}) => {
  const theme = useMemo(() => createTheme(), []);

  const { push, query } = useRouter();
  const [loader, setLoader] = useState(false);
  const [usecreateShopCustomization, { loading, error }] = useCreateShopCustomization();
  const [useaddShopImages] = useAddShopImages();

  const [usecreateImageUploads] = useCreateImageUploads();
  const [shopImage, setShopImage] = useState<string | null>(null);
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [shopDescription, setShopDescription] = useState<string>('');
  const { shop } = useShopBySlug(query.shopSlug as string);

  const handleShopImageChange = (image: SetStateAction<string | null>) => {
    setShopImage(image);
  };
  const handleCoverImageChange = (image: SetStateAction<string | null>) => {
    setCoverImage(image);
  };
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setShopDescription(e.target.value);
  };

  const handleSubmit = async () => {
    setLoader(true);
    try {
      if (shop) {
        let shopImageId, coverImageId;
  
        if (shopImage && coverImage) {
          const shopImageBlob = await fetch(shopImage).then((r) => r.blob());
          const coverImageBlob = await fetch(coverImage).then((r) => r.blob());
  
          const result = await usecreateImageUploads({
            shopId: shop.id,
            images: [
              { filename: `shop_image.jpg`, removeBackground: false },
              { filename: `cover_image.jpg`, removeBackground: false }
            ]
          });
  
          if (result.imageUploads && result.imageUploads.length >= 2) {
            const uploadedShopImage = await uploadImage(shopImageBlob, result.imageUploads[0].uploadUrl);
            const uploadedCoverImage = await uploadImage(coverImageBlob, result.imageUploads[1].uploadUrl);
  
            if (uploadedShopImage && uploadedCoverImage) {
              await useaddShopImages({
                shopId: shop.id,
                images: [
                  { imageId: result.imageUploads[0].imageId, isProfileImage: true, isCoverPhoto: false },
                  { imageId: result.imageUploads[1].imageId, isProfileImage: false, isCoverPhoto: true }
                ],
              });
  
              shopImageId = result.imageUploads[0].imageId;
              coverImageId = result.imageUploads[1].imageId;
            }
          }
        }
  
        await usecreateShopCustomization({
          shopId: shop.id,
          shopProfileImageId: shopImageId || null,
          shopCoverPhotoId: coverImageId || null,
          shopDescription: shopDescription || null
        });
  
        push(`/${query.shopSlug}/sellerprofile/allsetup`);
      }
    } catch (error) {
      console.error('Error updating shop profile:', error);
    } finally {
      setLoader(false);
    }
  };
  
  
  const uploadImage = async (blob: Blob, uploadUrl: string): Promise<boolean> => {
    try {
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        body: blob,
        headers: {
          'Content-Type': blob.type
        }
      });
      return response.ok;
    } catch (error) {
      console.error('Error uploading image:', error);
      return false;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box paddingLeft={'24px'} paddingRight={'24px'} marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Shop Customization
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Customize your shop profile to make it your own and help customers find.
        </Paragraph>

     
        <ElementBox>
          <ProfilePhotoBox>
            <Box>
              <Heading size="sm">Add a shop profile image</Heading>
              <Paragraph size="xs" paddingTop={'8px'}>
                Add a profile picture to your shop so customers can easily identify you.
              </Paragraph>
            </Box>
          </ProfilePhotoBox>
          <ImageBox image={shopImage} setImage={handleShopImageChange} type="shop" />
        </ElementBox>

     
        <ElementBox>
          <CoverPhotoBox>
            <Box>
              <Heading size="sm">Add a cover photo</Heading>
              <Paragraph size="xs" paddingTop={'8px'}>
                Show customers what you’re about by providing a cover photo to highlight your shop.
              </Paragraph>
            </Box>
          </CoverPhotoBox>
          <ImageBox image={coverImage} setImage={handleCoverImageChange} type="cover" />
        </ElementBox>

       
        <Box>
          <Input
            multiline
            rows={4}
            id="shopDescription"
            label="Shop Description"
            placeholder="Shop Description"
            name="shopdescription"
            required
            type="text"
            value={shopDescription}
            onChange={handleDescriptionChange}
          />
          <Paragraph size="xs" color={colorTokens.textSubtle}>
            Tell customers about your shop to help them get to know you better as a seller.
          </Paragraph>
        </Box>

        <Box paddingTop={'24px'} paddingBottom={'24px'}>
          <ContainedButton fullWidth type="submit" size="large" loading={loader} onClick={handleSubmit}>
            Continue
          </ContainedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default ProfileCustomization;

const ElementBox = styled(Box)`
  display: flex;
  align-items: center;
  margin: 16px 0px 16px 0px;
  align-self: stretch;
`;

const CoverPhotoBox = styled(Box)`
  height: 82px;
  width: 214px;
  align-items: center;
  margin: 16px 66px 16px 0px;
  align-self: stretch;
`;

const ProfilePhotoBox = styled(Box)`
  height: 64px;
  width: 214px;
  align-items: center;
  margin: 16px 66px 16px 0px;
  align-self: stretch;
`;
