import Box from '@mui/material/Box';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import {
  CreateProfileFields,
  usernameRequirements,
  usernameRequirementsState,
  ValidStatus
} from '../../FormUtils/createProfileForm';
import Input from '../inputs/Input';
import CircleIcon from '@mui/icons-material/Circle';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import ProgressSpinner from '../../components/ProgressSpinner';
import BadWordsNext from 'bad-words-next';
import en from 'bad-words-next/data/en.json';
import ContainedButton from '../buttons/ContainedButton';
import { useGetUserByUsername, useUpdateUserNames, useCreateProfileImageUploads } from '../../api';
import { useRouter } from 'next/router';
import ProfilePhotoUpload from '../upload/ProfilePhotoUpload';

const specialCharactersPattern = /.*[^\w\s].*/;

interface CreateProfileFormProps {
  setCreationError?: Dispatch<SetStateAction<string>>;
}

const CreateProfileForm: FC<CreateProfileFormProps> = ({ setCreationError }) => {
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(CreateProfileFields);
  const [UsernameValidationInProgress, setValidationInProgress] = useState(false);
  const [usernameValid, setUsernameValid] = useState(usernameRequirementsState);
  const [btnLoading, setBtnLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [croppedProfilePhoto, setCroppedProfilePhoto] = useState<string | null>(null);

  const badwords = new BadWordsNext({ data: en });
  const { push, query } = useRouter();
  const { refetch } = useGetUserByUsername('');
  const [updateUserNames] = useUpdateUserNames();

  const [createProfileImageUploads, { error: createImageUploadError }] = useCreateProfileImageUploads();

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

  const handlePhotoSubmit = async () => {
    const result = await createProfileImageUploads({
      images: [{ filename: 'profilePhoto' }]
    });

    const profilePhotoBlob = await fetch(croppedProfilePhoto as string).then((r) => r.blob());
    const uploadUrl = result?.profileImageUploads?.[0].uploadUrl;

    if (uploadUrl) {
      const uploadedProfileImage = await uploadImage(profilePhotoBlob, uploadUrl);
      return uploadedProfileImage;
    }
  };

  const handleUpdateUserNames = async () => {
    const res = await updateUserNames({
      firstName: formState.firstName.value,
      lastName: formState.lastName.value,
      userName: formState.username.value
    });

    if (res.user?.username) {
      setBtnLoading(false);
      if (query.user === 's') {
        push('/signup/demographic-info?user=s');
      } else {
        push('/signup/demographic-info');
      }
    } else {
      setBtnLoading(false);
      setCreationError?.('Something went wrong. Please try again.');
    }
  };

  const handleSubmit = async () => {
    setBtnLoading(true);
    try {
      if (croppedProfilePhoto) {
        handlePhotoSubmit().then((res) => {
          if (res) {
            handleUpdateUserNames();
          } else {
            setBtnLoading(false);
            setCreationError?.('Something went wrong. Please try again.');
          }
        });
      } else {
        handleUpdateUserNames();
      }
    } catch (error) {
      setBtnLoading(false);
      setCreationError?.('Something went wrong. Please try again.');
    }
  };

  const handleValidationRequirementCheck = (req: string, validStatus: ValidStatus) => {
    setUsernameValid((prev) => {
      return {
        ...prev,
        [req]: validStatus
      };
    });
  };

  const usernameValidation = (username: string) => {
    if (username.length < 1) {
      setUsernameValid(usernameRequirementsState);
    } else {
      handleValidationRequirementCheck('length', username.length >= 5 && username.length <= 25 ? 'valid' : 'invalid');
      handleValidationRequirementCheck('noProfanity', !badwords.check(username) ? 'valid' : 'invalid');
      handleValidationRequirementCheck(
        'noSpecialCharacters',
        !specialCharactersPattern.test(username) ? 'valid' : 'invalid'
      );

      refetch({
        userName: username
      }).then(({ data: { userByUsername } }) => {
        handleValidationRequirementCheck('isUnique', userByUsername?.id ? 'invalid' : 'valid');
        setFormState((prevState) => ({
          ...prevState,
          shopName: {
            ...prevState.username,
            error: userByUsername?.id ? 'Username already in use' : ''
          }
        }));
      });
    }
  };

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = 'This field is required';
    } else if (regex && !(regex as any).test(value)) {
      error = errorMessage;
    }

    if (fieldName === 'username') {
      setValidationInProgress(true);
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
    let fieldsValid = true;

    const shopNameIsInvalid = Object.keys(usernameValid).some(
      (key) => usernameValid[key] === 'invalid' || usernameValid[key] === 'initial'
    );

    fieldsValid = formState.firstName.value.length > 0 && formState.lastName.value.length > 0;

    isValid = !shopNameIsInvalid && fieldsValid;

    setIsFormValid(isValid);
  };

  useEffect(() => {
    let timeoutId: any;

    timeoutId = setTimeout(() => {
      usernameValidation(formState.username.value);
      setValidationInProgress(false);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [formState.username.value]);

  useEffect(() => {
    validateForm();
  }, [usernameValid, formState]);

  useEffect(() => {
    setCreationError?.('Something went wrong. Please try again.');
  }, [createImageUploadError]);

  return (
    <Stack rowGap="24px">
      <Stack>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Create Your Profile
        </Heading>
        <Paragraph size="md">
          Let’s create a personal profile for you to connect and interact with your community on Jatango.
        </Paragraph>
      </Stack>
      <Stack alignItems="center">
        <Box position="relative">
          <ProfilePhotoUpload
            image={profilePhoto}
            croppedImage={croppedProfilePhoto as string}
            setImage={setProfilePhoto}
            setCroppedImage={setCroppedProfilePhoto}
          />
        </Box>
      </Stack>
      <Stack>
        {Object.keys(CreateProfileFields).map((field: any, index) => (
          <Stack mb="16px">
            <Input
              key={index}
              label={(CreateProfileFields as any)?.[field].label}
              required
              margin="0"
              value={(formState as any)?.[field].value}
              onChange={(e) => handleChange(field, e)}
              error={(formState as any)?.[field].error}
              helperText={(formState as any)?.[field].error ?? ''}
            />
            {field === 'username' && (
              <Stack rowGap="16px">
                <Box pl="16px">
                  <Paragraph size="xs" color={colorTokens.textSubtle}>
                    Your username will be used to identify you as a user.
                  </Paragraph>
                  <StyledList>
                    {usernameRequirements.map(({ name, message }) => (
                      <StyledListItem valid={usernameValid[name]}>
                        {UsernameValidationInProgress ? (
                          <Box pr="4px">
                            <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                          </Box>
                        ) : usernameValid[name] === 'valid' ? (
                          <CheckIcon />
                        ) : usernameValid[name] === 'invalid' ? (
                          <ClearIcon id="clear-icon" />
                        ) : (
                          <ListIcon />
                        )}
                        <ListItemText>
                          <ItemText size="xs">{message}</ItemText>
                        </ListItemText>
                      </StyledListItem>
                    ))}
                  </StyledList>
                </Box>
              </Stack>
            )}
          </Stack>
        ))}
        <ContainedButton size="large" disabled={!isFormValid} onClick={handleSubmit} loading={btnLoading}>
          Continue
        </ContainedButton>
      </Stack>
    </Stack>
  );
};

export default CreateProfileForm;

const StyledList = styled(Box)(() => ({
  padding: '0',
  margin: '0'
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
}));

const ItemText = styled(Paragraph)(() => ({
  padding: "0 !important",
  lineHeight: "12px !important"
}))
