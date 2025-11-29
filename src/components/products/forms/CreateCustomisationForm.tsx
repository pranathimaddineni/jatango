import React, { FC, useMemo, useState, useEffect } from 'react';
import { Box, ThemeProvider, createTheme, styled } from '@mui/material';
import { Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { StyledCheckbox } from '../../Checkbox/ParentChildCheckbox';
import Input from '../../../componentsV2/inputs/Input';
import { ProductCustomisationFields } from '../../../FormUtils/ProductCustomisationForm';

interface CreateCustomisationFormProps {
  CustomProducts: any[];
  setCustomProducts?: (data: any[]) => void;
  setCreateCustomization?: (state: boolean) => void;
}

const CreateCustomisationForm: FC<CreateCustomisationFormProps> = ({ CustomProducts, setCustomProducts,setCreateCustomization }) => {
  const theme = useMemo(() => createTheme(), []);
  const [isFormValid, setIsFormValid] = useState(false);
  const [CustomFormState, setCustomFormState] = useState(ProductCustomisationFields);
  const InputTypes = [
    'Numbers and Letters',
    'Numbers, Letters, and Emojis',
    'Letters Only',
    'Numbers Only',
    'Emojis Only'
  ];
  const Capitalisations = ['Mixed Case', 'Uppercase Only'];

  useEffect(() => {
    validateForm();
  }, [CustomFormState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in CustomFormState) {
      const { value, error, required } = CustomFormState[field as keyof typeof CustomFormState];
      if (required && (!value || error)) {
        isValid = false;
        break;
      }
    }
    setIsFormValid(isValid);
    return isValid;
  };

  const handleCreateCustomisation = () => {
    if (!validateForm()) {
      return; 
    }
    const newCustomisation = {
      customizationName: CustomFormState.customizationName.value,
      inputType: CustomFormState.inputType.value,
      capitalization: CustomFormState.capitalization.value,
      minLength: CustomFormState.minLength.value,
      maxLength: CustomFormState.maxLength.value,
    };
    const updatedFields = [...CustomProducts, newCustomisation];
    setCustomProducts?.(updatedFields); 
    if (setCustomProducts) {
      setCustomProducts(updatedFields)
      setCreateCustomization?.(false)
    }
  };
  
  const handleChange = (fieldName: keyof typeof CustomFormState, event: any) => {
    let { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = CustomFormState[fieldName];
    if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    if (required && !value.trim()) {
      error = `${event.target.id} is required.`;
    }
    setCustomFormState?.((prevState:any) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  }
  return (
    <ThemeProvider theme={theme}>
      <Box padding={'0px 16px 40px 16px'} gap={'16px'}>
      <WrapperBoxStyles>
          <Input
            id="Name of Customization"
            required
            label="Name of Customization"
            name="CustomizationName"
            margin="0px"
            placeholder="Name of Customization"
            value={CustomFormState.customizationName.value}
            error={!!CustomFormState.customizationName.error}
            helperText={CustomFormState.customizationName.error}
            onChange={(e) => handleChange('customizationName', e)}
          />
        </WrapperBoxStyles>
        <TextWrapperStyles>
          <Paragraph size={'xs'} color={colorTokens.textSubtle}>
            This is the label customers will see when entering their customization text
          </Paragraph>
        </TextWrapperStyles>
        <WrapperBoxStyles display="flex" flexDirection="row" gap="2%">
          <Box flex="0 0 49%">
            <Input
              id="Min Length"
              name="MinLength"
              placeholder="0"
              label="Min Length"
              margin="0px"
              type="number"
              value={CustomFormState.minLength.value}
              onChange={(e) => {
                handleChange('minLength', e);
              }}
            />
          </Box>
          <Box flex="0 0 49%">
            <Input
              id="Max Length"
              name="MaxLength"
              placeholder="100"
              label="Max Length"
              margin="0px"
              type="number"
              value={CustomFormState.maxLength.value}
              onChange={(e) => {
                handleChange('maxLength', e);
              }}
            />
          </Box>
        </WrapperBoxStyles>
        <TextWrapperStyles>
          <Paragraph size={'xs'} color={colorTokens.textSubtle}>
            You can specify a maximum and minimum length for the customization text.
          </Paragraph>
        </TextWrapperStyles>
        <WrapperBoxStyles>
          <Input
            id="Input Type"
            required
            label="Input Type"
            name="InputType"
            select={true}
            options={InputTypes}
            margin="0px"
            placeholder={InputTypes[0]}
            value={CustomFormState.inputType.value || InputTypes[0]}
            error={!!CustomFormState.inputType.error}
            helperText={CustomFormState.inputType.error}
            onChange={(e) => handleChange('inputType', e)}
          />
        </WrapperBoxStyles>
        <TextWrapperStyles>
          <Paragraph size={'xs'} color={colorTokens.textSubtle}>
            Specify an input type to limit types of characters a customer can enter.
          </Paragraph>
        </TextWrapperStyles>
        <WrapperBoxStyles>
          <Input
            id="Capitalization"
            required
            label="Capitalization"
            name="InputType"
            select={true}
            options={Capitalisations}
            margin="0px"
            placeholder={Capitalisations[0]}
            value={CustomFormState.capitalization.value || Capitalisations[0]}
            error={!!CustomFormState.capitalization.error}
            helperText={CustomFormState.capitalization.error}
            onChange={(e) => handleChange('capitalization', e)}
          />
        </WrapperBoxStyles>
        <TextWrapperStyles>
          <Paragraph size={'xs'} color={colorTokens.textSubtle}>
            Specify a capitalization rule to require customers to enter text to match your product limitations.
          </Paragraph>
        </TextWrapperStyles>
        <Box display={'flex'} alignItems={'center'}>
          <StyledCheckbox checked={false} />
          <Paragraph size="sm" color={colorTokens.textSubtle}>
            Require customization at checkout
          </Paragraph>
        </Box>
      </Box>
      <Box padding={'16px'} gap={'8px'}>
        <ContainedButton
          fullWidth
          loading={false}
          size="large"
          disabled={!isFormValid}
          onClick={handleCreateCustomisation}
        >
          Create Customization
        </ContainedButton>
      </Box>
    </ThemeProvider>
  );
};

export default CreateCustomisationForm;

const TextWrapperStyles = styled(Box)`
  padding: 4px 16px;
`;
const WrapperBoxStyles = styled(Box)`
  padding: 16px 0px 4px 0px;
`;
