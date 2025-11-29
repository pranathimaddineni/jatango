import React, { FC, SetStateAction, useEffect, useState } from 'react';
import { Paragraph } from '@/theme/text-variants';
import Box from '@mui/material/Box';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

import Input from '@/componentsV2/inputs/Input';
import BadWordsNext from 'bad-words-next';
import en from 'bad-words-next/data/en.json';
import ProgressSpinner from '@/components/ProgressSpinner';
import { colorTokens } from '../../theme/color-tokens';
import {
  CountryCode,
  ShopSellerType,
  toGidString,
  useAddShopImages,
  useAnyShopBySlug,
  useCreateImageUploads,
  useCreateShop,
  useCreateShopCustomization,
  useSetUpShop
} from '../../api';
import CircleIcon from '@mui/icons-material/Circle';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import {
  CreateShopFields,
  ValidStatus,
  shopNameRequirementsState,
  shopNameRequirements
} from '@/FormUtils/createShopForm';
import ImageBox from '../../components/shops/ShopImageBox';

const specialCharactersPattern = /.*[^\w\s].*/;

export const slugify = (str: string) => {
  if (str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
};

const CreateShopForm: FC = () => {
  const { push, query } = useRouter();
  const { refetch } = useAnyShopBySlug('');
  const badwords = new BadWordsNext({ data: en });
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(CreateShopFields);
  const [shopNameValid, setShopNameValid] = useState(shopNameRequirementsState);
  const [validationInProgress, setValidationInProgress] = useState(false);
  const [createShop] = useCreateShop();
  const [loader, setLoader] = useState(false);
  const [setUpShop] = useSetUpShop();
  const [usecreateShopCustomization] = useCreateShopCustomization();
  const [useaddShopImages] = useAddShopImages();

  const [usecreateImageUploads] = useCreateImageUploads();
  const [shopImage, setShopImage] = useState<string | null>(null);
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [shopDescription, setShopDescription] = useState<string>('');

  const handleShopImageChange = (image: SetStateAction<string | null>) => {
    setShopImage(image);
  };
  const handleCoverImageChange = (image: SetStateAction<string | null>) => {
    setCoverImage(image);
  };
  const handleDescriptionChange = (e: any) => {
    setShopDescription(e.target.value);
  };

  const handleShopDetailsSubmit = async (shop: any) => {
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
                ]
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
        }).then((res) => {
          if (shop) {
            setUpShop({
              shopId: toGidString('Shop', shop.id as string),
              isSellerGuidelinesAgreed: true,
              isCarierTnCAccepted: null,
              shopType: (query?.sellerType as ShopSellerType) || ShopSellerType.STANDARD
            }).then(() => {
              if (query?.sellerType === ShopSellerType.AFFILIATE) {
                push(`/${slugify(formState.shopName.value)}/shopdetails/store-address`);
              } else {
                push(`/${slugify(formState.shopName.value)}/shopdetails/activateshipping`);
              }
            });
          }
        });
      }
    } catch (error) {
      console.error('Error updating shop profile:', error);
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

  const handleValidationRequirementCheck = (req: string, validStatus: ValidStatus) => {
    setShopNameValid((prev) => {
      return {
        ...prev,
        [req]: validStatus
      };
    });
  };

  const shopNameValidation = (shopName: string) => {
    if (shopName.length < 1) {
      setShopNameValid(shopNameRequirementsState);
    } else {
      handleValidationRequirementCheck('length', shopName.length >= 5 && shopName.length <= 25 ? 'valid' : 'invalid');
      handleValidationRequirementCheck('noProfanity', !badwords.check(shopName) ? 'valid' : 'invalid');
      handleValidationRequirementCheck(
        'noSpecialCharacters',
        !specialCharactersPattern.test(shopName) ? 'valid' : 'invalid'
      );

      refetch({
        slug: slugify(shopName.trim())
      }).then(({ data: { anyShopBySlug } }) => {
        handleValidationRequirementCheck('isUnique', anyShopBySlug ? 'invalid' : 'valid');
        setFormState((prevState) => ({
          ...prevState,
          shopName: {
            ...prevState.shopName,
            error: anyShopBySlug ? 'Shop name already in use' : ''
          }
        }));
      });
    }
  };

  const handleChange = (fieldName: keyof typeof formState, label: string, event: any) => {
    const { value } = event.target;
    setValidationInProgress(true);
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${label} is required.`;
    } else if (regex && !(regex as { test: any }).test(value)) {
      error = errorMessage;
    }
    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  const validateForm = () => {
    let isValid = true;
    const shopNameIsInvalid = Object.keys(shopNameValid).some(
      (key) => shopNameValid[key] === 'invalid' || shopNameValid[key] === 'initial'
    );
    isValid = !shopNameIsInvalid;
    setIsFormValid(isValid);
  };

  useEffect(() => {
    let timeoutId: any;

    timeoutId = setTimeout(() => {
      shopNameValidation(formState.shopName.value);
      setValidationInProgress(false);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [formState.shopName.value]);

  useEffect(() => {
    validateForm();
  }, [shopNameValid]);

  const handleCreateShop = async () => {
    try {
      const { shop, errors } = await createShop({
        slug: formState.shopName.value ? (slugify(formState.shopName.value) as string) : '',
        name: formState.shopName.value ? (formState.shopName.value as string) : '',
        description: '',
        country: CountryCode.US
      });

      return shop;
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = () => {
    if (isFormValid) {
      handleCreateShop().then((res) => {
        if (res) {
          handleShopDetailsSubmit(res);
        }
      });
    }
  };

  return (
    <Box component="form" mt="24px" width="100%" mb={'24px'}>
      <Input
        id="shopName"
        label="Shop Name"
        required
        onChange={(e) => handleChange('shopName', 'Shop Name', e)}
        margin="0"
        value={formState.shopName.value}
        error={!!formState.shopName.error}
        helperText={formState.shopName.error}
      />
      <Stack rowGap="16px" marginBottom="16px">
        <Box pl="16px">
          <StyledList>
            {shopNameRequirements.map(({ name, message }) => (
              <StyledListItem valid={shopNameValid[name]}>
                {validationInProgress ? (
                  <Box pr="4px">
                    <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                  </Box>
                ) : shopNameValid[name] === 'valid' ? (
                  <CheckIcon />
                ) : shopNameValid[name] === 'invalid' ? (
                  <ClearIcon id="clear-icon" />
                ) : (
                  <ListIcon />
                )}
                <ListItemText>{message}</ListItemText>
              </StyledListItem>
            ))}
          </StyledList>
        </Box>
        <Box>
          <Input
            id="shopUrl"
            label="Shop URL"
            disabled
            value={`jatango.com/${formState.shopName.value.length > 1 ? slugify(formState.shopName.value) : ''}`}
            margin="0"
          />
          <Paragraph margin="0" size="xs" p="0 16px" color={colorTokens.textSubtle}>
            This will be a unique url used only for your store .
          </Paragraph>
        </Box>
      </Stack>
      <Box marginTop={'24px'}>
        <ElementBox>
          <ProfilePhotoBox>
            <Box>
              <Paragraph size="md" fontWeight={'bold'}>
                Add a store profile image{' '}
              </Paragraph>
              <Paragraph size="xs" paddingTop={'4px'}>
                Add a profile picture to your store so customers can easily identify you (Recommended 400 x 400px){' '}
              </Paragraph>
            </Box>
          </ProfilePhotoBox>
          <ImageBox image={shopImage} setImage={handleShopImageChange} type="shop" />
        </ElementBox>

        <ElementBox>
          <CoverPhotoBox>
            <Box>
              <Paragraph size="md" fontWeight={'bold'}>
                Add a cover photo
              </Paragraph>
              <Paragraph size="xs" paddingTop={'4px'}>
                Show customers what you’re about by providing a cover photo to highlight your store (Recommended 850 x
                315px){' '}
              </Paragraph>
            </Box>
          </CoverPhotoBox>
          <ImageBox image={coverImage} setImage={handleCoverImageChange} type="cover" />
        </ElementBox>

        <Box marginBottom={'24px'} marginTop={'16px'}>
          <Input
            multiline
            rows={4}
            id="shopDescription"
            label="Store Description"
            placeholder="Shop Description"
            name="shopdescription"
            required
            type="text"
            value={shopDescription}
            onChange={handleDescriptionChange}
            maxLength={2000}
          />
          <Paragraph size="xs" color={colorTokens.textSubtle} textAlign={'center'}>
            Tell customers about your store to help them get to know you better as a seller (2,000 character limit){' '}
          </Paragraph>
        </Box>
      </Box>
      <ContainedButton
        fullWidth
        size="large"
        loading={loader}
        disabled={!isFormValid || validationInProgress || shopDescription?.length === 0}
        onClick={() => handleSubmit()}
      >
        Continue
      </ContainedButton>
    </Box>
  );
};

export default CreateShopForm;

const StyledList = styled(Box)(() => ({
  padding: '0'
}));

const ListIcon = styled(CircleIcon)(() => ({
  height: '6px',
  width: '6px'
}));

const StyledListItem = styled(Box)<{ valid?: ValidStatus }>(({ valid }) => ({
  color:
    valid === 'valid' ? colorTokens.textSuccess : valid === 'invalid' ? colorTokens.textAlert : colorTokens.textSubtle,
  padding: '0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  columnGap: '8px',
  listStyleType: 'none',

  span: {
    fontFamily: 'Inter',
    fontSize: '12px',
    fontWeight: 'regular',
    lineHeight: '18px'
  }
}));

const ElementBox = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 16px 0px 32px 0px;
  align-self: stretch;
`;

const CoverPhotoBox = styled(Box)`
  height: 82px;
  width: 214px;
  align-items: center;
  align-self: stretch;
`;

const ProfilePhotoBox = styled(Box)`
  height: 64px;
  width: 214px;
  align-items: center;
  align-self: stretch;
`;