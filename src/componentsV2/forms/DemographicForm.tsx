import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Stack from '@mui/material/Stack';
import { AlertColor } from '@mui/material/Alert'; // Note: AlertColor is typically a type, not a component.
import Input from '@/componentsV2/inputs/Input';
import ContainedButton from '../buttons/ContainedButton';
import { DemographicFields } from '../../FormUtils/demographicForm';
import { useCaptureOrUpdateUserDemographic } from '../../api';
import { useRouter } from 'next/router';
import { handleDobInputChange } from '../../lib/utils/user';

interface DemographicFormProps {
  setOpenSnackBar?: Dispatch<
    SetStateAction<{
      open: boolean;
      severity: AlertColor;
      description: string;
    }>
  >;
}

const genderOptions = ['Select', 'Male', 'Female', 'Non-Binary', 'Prefer not to say'];

const DemographicForm: FC<DemographicFormProps> = ({ setOpenSnackBar }) => {
  const [formState, setFormState] = useState(DemographicFields);
  const [isFormValid, setIsFormValid] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  const [captureOrUpdateUserDemographic, { error }] = useCaptureOrUpdateUserDemographic();
  const { push, query } = useRouter();

  useEffect(() => {
    // Check if any field has an error or an empty value, or if gender is 'Select'
    const hasErrorOrEmptyValue = Object.values(formState).some(
      (field) => field.error.length > 0 || field.value.trim().length < 1
    );

    const isGenderValid = formState.gender.value !== 'Select';

    // Update the form's validity state
    setIsFormValid(!hasErrorOrEmptyValue && isGenderValid);
  }, [formState]);

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${event.target.id.charAt(0).toUpperCase() + event.target.id.slice(1).toLowerCase()} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }

    if (fieldName === 'dateOfBirth') {
      handleDobInputChange(event, setFormState);
    } else {
      setFormState((prevState) => ({
        ...prevState,
        [fieldName]: {
          ...prevState[fieldName],
          value,
          error
        }
      }));
    }
  };


  const handleSubmit = async () => {
    setBtnLoading(true);
    try {
      const res = await captureOrUpdateUserDemographic({
        dateOfBirth: formState.dateOfBirth.value,
        gender: formState.gender.value,
        zipCode: formState.zipCode.value
      });

      if (res.userDemographic?.id) {
        setBtnLoading(false);
        if (query.user === 's') {
          push('/signup/shopping-categories?user=s');
        } else {
          push('/signup/shopping-categories');
        }
      } else {
        setBtnLoading(false);
        setOpenSnackBar?.({
          open: true,
          severity: 'error',
          description: 'Something went wrong. Please try again.'
        });
      }
    } catch (error) {
      setBtnLoading(false);
      setOpenSnackBar?.({
        open: true,
        severity: 'error',
        description: 'Something went wrong. Please try again.'
      });
    }
  };

  return (
    <Stack rowGap="24px" mt="16px">
      <Stack>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Demographic Info
        </Heading>
        <Paragraph size="md">This information will help us provide a better shopping experience.</Paragraph>
      </Stack>
      <Stack>
        <Stack rowGap="16px">
          <Paragraph size="md">When is your birthday?</Paragraph>
          <Input
            label="Date of Birth"
            id="dateOfBirth"
            required
            shrinkLabel
            placeholder="MM / DD / YYYY"
            value={formState.dateOfBirth.value}
            error={formState.dateOfBirth.error.length > 0}
            helperText={formState.dateOfBirth.error.length > 0 ? formState.dateOfBirth.errorMessage : ''}
            onChange={(e) => handleChange('dateOfBirth', e)}
          />
        </Stack>
        <Stack rowGap="16px">
          <Paragraph size="md">What's your gender?</Paragraph>
          <Input
            label="Gender"
            required
            select
            shrinkLabel
            placeholder="Select"
            error={!!formState.gender.error}
            options={genderOptions}
            value={formState.gender.value}
            helperText={formState.gender.error.length > 0 ? formState.gender.errorMessage : ''}
            onChange={(e) => handleChange('gender', e)}
          />
        </Stack>
        <Stack rowGap="16px">
          <Paragraph size="md">What's your home zip code?</Paragraph>
          <Input
            label="Zip Code"
            required
            shrinkLabel
            placeholder="XXXXX"
            error={!!formState.zipCode.error}
            helperText={formState.zipCode.error.length > 0 ? formState.zipCode.errorMessage : ''}
            onChange={(e) => handleChange('zipCode', e)}
          />
        </Stack>
        <Stack mt="8px">
          <ContainedButton size="large" disabled={!isFormValid} onClick={handleSubmit} loading={btnLoading}>
            Continue
          </ContainedButton>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default DemographicForm;
