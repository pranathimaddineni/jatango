import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Button,
  Checkbox,
  FormControl,
  FormErrorText,
  FormHelpText,
  FormLabel,
  HStack,
  Input,
  InputGroup,
  NativeSelect,
  VStack
} from '@jatango/design';
import React, { FC, useCallback, useEffect, useState } from 'react';
import { Close, MoreHorizontal } from '@jatango/icons';
import { FieldNamesMarkedBoolean, useForm } from 'react-hook-form';
import { CustomizationOptionData, OptionData } from '@/components/products/forms/ProductForm';

export type CreateCustomizationSheetProps = BottomSheetProps & {
  existingOptions?: OptionData[];
  customizationOption?: CustomizationOptionData;
  onSave?: (
    option: CustomizationOptionData,
    dirtyFields: FieldNamesMarkedBoolean<CustomizationFormData>
  ) => Promise<any> | void;
};

export type CustomizationInputType = 'letters' | 'numbers' | 'emojis';
export type CustomizationCapitalization = 'upper' | 'lower';

export type CustomizationFormData = {
  name: string;
  required: boolean;
  minLength: number;
  maxLength: number;
  types: CustomizationInputType[];
  capitalization: CustomizationCapitalization[] | null;
};

function getCustomizationTypes(customizationOption: CustomizationOptionData): CustomizationInputType[] {
  const types: CustomizationInputType[] = [];
  if (customizationOption.enableNumbers) types.push('numbers');
  if (customizationOption.enableLetters) types.push('letters');
  if (customizationOption.enableEmojis) types.push('emojis');
  return types;
}

function getCustomizationCapitalization(customizationOption: CustomizationOptionData): CustomizationCapitalization[] {
  if (customizationOption.uppercaseOnly) {
    return ['upper'];
  } else {
    return ['upper', 'lower'];
  }
}

export function convertCustomizationData(
  data: CustomizationFormData,
  baseData?: CustomizationOptionData
): CustomizationOptionData {
  return {
    ...(baseData ?? {
      values: [
        {
          label: `${data.name} Customization`
        }
      ]
    }),
    type: 'CustomizationOption',
    name: data.name,
    required: data.required,
    uppercaseOnly: data.capitalization ? data.capitalization.length === 1 && data.capitalization[0] === 'upper' : false,
    enableNumbers: data.types.includes('numbers'),
    enableLetters: data.types.includes('letters'),
    enableEmojis: data.types.includes('emojis'),
    minLength: data.minLength,
    maxLength: data.maxLength
  };
}

const CustomizationSheet: FC<CreateCustomizationSheetProps> = ({
  existingOptions = [],
  customizationOption,
  onSave,
  isOpen,
  onClose,
  ...props
}) => {
  const {
    register,
    watch,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors: formErrors, isValid, dirtyFields }
  } = useForm<CustomizationFormData>({
    mode: 'onChange',
    defaultValues: {
      name: '',
      required: true,
      minLength: 1,
      maxLength: 100,
      types: ['numbers', 'letters'],
      capitalization: ['upper', 'lower']
    }
  });
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = useCallback(
    handleSubmit(async (data, e) => {
      e?.stopPropagation();
      try {
        setLoading(true);
        await onSave?.(convertCustomizationData(data, customizationOption), dirtyFields);
      } finally {
        setLoading(false);
        onClose?.();
        reset();
      }
    }),
    [handleSubmit, dirtyFields, onSave]
  );

  useEffect(() => {
    if (customizationOption) {
      // Reset the entire form with the customization option we're editing
      reset({
        name: customizationOption.name,
        required: customizationOption.required,
        minLength: customizationOption.minLength,
        maxLength: customizationOption.maxLength,
        types: getCustomizationTypes(customizationOption),
        capitalization: getCustomizationCapitalization(customizationOption)
      });
    }
  }, [customizationOption]);

  useEffect(() => {
    const types = getValues('types');
    if (types.length === 1 && (types[0] === 'emojis' || types[0] === 'numbers')) {
      setValue('capitalization', null);
    } else {
      setValue('capitalization', ['upper', 'lower']);
    }
  }, [watch('types')]);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>{customizationOption ? 'Edit' : 'Create'} Customization</BottomSheetTitle>
          <BottomSheetButton>
            <MoreHorizontal />
          </BottomSheetButton>
        </BottomSheetHeader>
        <BottomSheetBody as="form" display="flex" flexDirection="column" onSubmit={onSubmit}>
          <VStack>
            <FormControl width="100%">
              <FormLabel>Customization name</FormLabel>
              <Input
                placeholder="My customization"
                colorScheme="primary"
                autoComplete="off"
                isInvalid={Boolean(formErrors.name)}
                {...register('name', {
                  required: {
                    value: true,
                    message: 'A name is required'
                  },
                  validate: (value) => {
                    if (existingOptions.find((o) => o.name === value)) return 'Option name already taken';
                    return true;
                  }
                })}
              />
              {formErrors.name?.message && <FormErrorText>{formErrors.name?.message}</FormErrorText>}
              <FormHelpText>This is the label customers will see when entering their customization text.</FormHelpText>
            </FormControl>
            <Checkbox
              colorScheme="primary"
              isChecked={watch('required')}
              onChange={(checked) => setValue('required', checked, { shouldDirty: true })}
            >
              Require customization
            </Checkbox>
            <FormHelpText width="100%">Should this customization be required at checkout?</FormHelpText>
            <HStack>
              <FormControl flex="1">
                <FormLabel>Min length</FormLabel>
                <InputGroup>
                  <Input
                    placeholder="1"
                    colorScheme="primary"
                    autoComplete="off"
                    min={1}
                    max={1000}
                    type="number"
                    inputMode="numeric"
                    isInvalid={Boolean(formErrors.minLength)}
                    {...register('minLength', {
                      required: true,
                      min: {
                        value: 1,
                        message: 'Must be > 1'
                      },
                      max: {
                        value: 1000,
                        message: 'Must be < 1000'
                      },
                      valueAsNumber: true
                    })}
                  />
                </InputGroup>
                {formErrors.minLength?.message && <FormErrorText>{formErrors.minLength.message}</FormErrorText>}
              </FormControl>
              <FormControl flex="1">
                <FormLabel>Max length</FormLabel>
                <InputGroup>
                  <Input
                    placeholder="100"
                    colorScheme="primary"
                    autoComplete="off"
                    min={1}
                    max={1000}
                    type="number"
                    inputMode="numeric"
                    isInvalid={Boolean(formErrors.maxLength)}
                    {...register('maxLength', {
                      required: true,
                      min: {
                        value: watch('minLength'),
                        message: 'Must be > min'
                      },
                      max: {
                        value: 1000,
                        message: 'Must be < 1000'
                      },
                      valueAsNumber: true
                    })}
                  />
                </InputGroup>
                {formErrors.maxLength?.message && <FormErrorText>{formErrors.maxLength.message}</FormErrorText>}
              </FormControl>
            </HStack>
            <FormHelpText>You can specify a maximum and minimum length for the customization text.</FormHelpText>
            <FormControl flex="1">
              <FormLabel>Input type</FormLabel>
              <NativeSelect
                colorScheme="primary"
                {...register('types', {
                  required: true,
                  setValueAs: (value) => (Array.isArray(value) ? value : value?.split(',') ?? null)
                })}
              >
                <option value={['numbers', 'letters']}>Numbers and Letters</option>
                <option value={['numbers', 'letters', 'emojis']}>Numbers, Letters and Emojis</option>
                <option value={['letters']}>Letters Only</option>
                <option value={['numbers']}>Numbers Only</option>
                <option value={['emojis']}>Emojis Only</option>
              </NativeSelect>
              <FormHelpText>Specify an input type to limit types of characters a customer can enter.</FormHelpText>
            </FormControl>
            {watch('capitalization') !== null && (
              <FormControl flex="1">
                <FormLabel>Capitalization</FormLabel>
                <NativeSelect
                  colorScheme="primary"
                  {...register('capitalization', {
                    required: true,
                    setValueAs: (value) => (Array.isArray(value) ? value : value?.split(',') ?? null)
                  })}
                >
                  <option value={['upper', 'lower']}>Mixed Case</option>
                  <option value={['upper']}>Uppercase Only</option>
                </NativeSelect>
                <FormHelpText>
                  Specify a capitalization rule to require customers to enter text to match your product limitations.
                </FormHelpText>
              </FormControl>
            )}
          </VStack>
          <Button
            mt="auto"
            buttonSize="lg"
            colorScheme="primary"
            mb="1rem"
            isDisabled={Boolean(!isValid)}
            isLoading={loading}
            type="submit"
          >
            {customizationOption ? 'Save customization' : 'Create customization'}
          </Button>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CustomizationSheet;
