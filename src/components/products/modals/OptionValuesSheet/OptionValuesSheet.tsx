import React, { FC, useEffect, useRef, useState } from 'react';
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
  Box,
  ChipsInput,
  ChipValue,
  Flex,
  VStack,
  Paragraph,
  Button
} from '@jatango/design';
import { Check, Close, MoreHorizontal } from '@jatango/icons';
import { SuggestedValueItem } from '@/components/products/modals/OptionValuesSheet/components/SuggestedValueItem';
import { HexColorPicker } from 'react-colorful';

export type OptionValuesSheetProps = BottomSheetProps & {
  placeholder: string;
  title: string;
  customValuePrompt?: string;
  type: 'color' | 'text';
  suggestions?: ChipValue[];
  values: ChipValue[];
  onChangeValues: (values: ChipValue[]) => void;
};

export const OptionValuesSheet: FC<OptionValuesSheetProps> = ({
  placeholder,
  title,
  customValuePrompt,
  type,
  suggestions = [],
  values,
  onChangeValues,
  isOpen,
  onClose,
  ...props
}) => {
  const valueInputRef = useRef<HTMLInputElement>(null);
  const [newValue, setNewValue] = useState<string>('');
  const [color, setColor] = useState<string>('#000000');
  const [customColor, setCustomColor] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      valueInputRef.current?.focus();
    }
  }, [isOpen, valueInputRef]);

  const filteredSuggestions = suggestions
    .filter((value) => !values.find((v) => v.label == value.label))
    .filter((v) => v.label.toLowerCase().indexOf(newValue.toLowerCase()) != -1);

  useEffect(() => {
    if (filteredSuggestions.length != 0) {
      setColor('#000000');
      setCustomColor(false);
    }
  }, [filteredSuggestions]);

  const addValue = (value: ChipValue) => onChangeValues([...values, value]);

  return (
    <>
      <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
        <BottomSheetOverlay />
        <BottomSheetContent height="100%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
          <BottomSheetHeader>
            <BottomSheetCloseButton>
              <Close />
            </BottomSheetCloseButton>
            <BottomSheetTitle>{title}</BottomSheetTitle>
            <BottomSheetButton colorScheme="primary" variant="solid" onPress={onClose}>
              <Check color="white" />
            </BottomSheetButton>
          </BottomSheetHeader>
          <BottomSheetBody display="flex" flexDirection="column" px="0" py="0" bg="white">
            <Flex p="0.5rem" bg="white" boxShadow="md">
              <ChipsInput
                width="100%"
                colorScheme="primary"
                placeholder={placeholder}
                values={values}
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                onAdd={(label) => {
                  const suggestedValue = suggestions?.find((v) => v.label.toLowerCase() === label.toLowerCase());
                  const exists = Boolean(values.find((v) => v.label === newValue));

                  if (!exists) {
                    if (type === 'color' && !suggestedValue) {
                      setCustomColor(true);
                    } else {
                      addValue(suggestedValue ? { ...suggestedValue, removable: true } : { label, removable: true });
                      setNewValue('');
                    }
                  }
                }}
                onRemove={(value) => {
                  onChangeValues(values.filter((v) => v.label !== value.label));
                }}
                ref={valueInputRef}
              />
            </Flex>
            <Box flex="1" width="100%" overflowY="scroll">
              {filteredSuggestions.map((value) => (
                <SuggestedValueItem
                  key={`suggestion-${value.label}`}
                  color={value.color}
                  onClick={() => {
                    addValue({ ...value, removable: true });
                    setNewValue('');
                    valueInputRef.current?.focus();
                  }}
                >
                  {value.label}
                </SuggestedValueItem>
              ))}
              {filteredSuggestions.length === 0 && !customColor && !Boolean(values.find((v) => v.label === newValue)) && (
                <SuggestedValueItem
                  onClick={() => {
                    if (type === 'color') {
                      setCustomColor(true);
                    } else {
                      addValue({ label: newValue, removable: true });
                      setNewValue('');
                    }
                  }}
                >
                  {customValuePrompt ?? '+ Custom value'}
                </SuggestedValueItem>
              )}
            </Box>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
      {type === 'color' && (
        <BottomSheet isOpen={isOpen && customColor} onClose={() => setCustomColor(false)}>
          <BottomSheetOverlay />
          <BottomSheetContent height="25rem" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
            <BottomSheetHeader>
              <BottomSheetCloseButton>
                <Close />
              </BottomSheetCloseButton>
              <BottomSheetTitle>Custom color</BottomSheetTitle>
              <BottomSheetButton>
                <MoreHorizontal />
              </BottomSheetButton>
            </BottomSheetHeader>
            <BottomSheetBody>
              <VStack alignItems="center">
                <Paragraph>Select color for &quot;{newValue}&quot;</Paragraph>
                <Box>
                  <HexColorPicker color={color} onChange={setColor} />
                </Box>
                <Button
                  colorScheme="primary"
                  variant="solid"
                  width="100%"
                  buttonSize="lg"
                  iconLeft={<Check color="white" />}
                  onPress={() => {
                    addValue({ color, label: newValue, removable: true });
                    setNewValue('');
                    setTimeout(() => setCustomColor(false), 200);
                    valueInputRef.current?.focus();
                  }}
                >
                  Done
                </Button>
              </VStack>
            </BottomSheetBody>
          </BottomSheetContent>
        </BottomSheet>
      )}
    </>
  );
};
