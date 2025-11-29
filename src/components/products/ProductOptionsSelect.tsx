import React, { FC, useEffect, useState } from 'react';
import { VStack, HStack, VStackProps, Button, Box, Flex, IconButton, Paragraph } from '@jatango/design';
import { ColorOptionValue, OptionValueFragment, ProductDetailsFragment } from '@/api';

export type ProductOptionsSelectProps = VStackProps & {
  product: ProductDetailsFragment;
  defaultVariantId?: string | null;
  selectedVariantId?: string | null;
  onSelectVariant?: (variantId: string | null) => void;
};

const ProductOptionsSelect: FC<ProductOptionsSelectProps> = ({
  product,
  defaultVariantId,
  selectedVariantId,
  onSelectVariant,
  ...props
}) => {
  const defaultVariant = product?.variants?.nodes?.find((v) => v!.id === defaultVariantId) ?? product.defaultVariant;
  const [selectedOptionValues, setSelectedOptionValues] = useState<OptionValueFragment[]>(
    (defaultVariant?.optionValues?.nodes as OptionValueFragment[]) ?? []
  );

  useEffect(() => {
    if (defaultVariantId && selectedVariantId !== defaultVariantId) {
      setSelectedOptionValues(
        (product?.variants?.nodes?.find((v) => v!.id === defaultVariantId)?.optionValues
          ?.nodes as OptionValueFragment[]) ?? []
      );
    }
  }, [defaultVariantId]);

  return (
    <VStack spacing="0" overflow="hidden" {...props}>
      {product.options?.nodes
        ?.filter((o) => o!.optionValues?.nodes?.length)
        .map((option, index) =>
          option!.__typename === 'CustomizationOption' ? (
            <Paragraph key={option!.id} py="0.25rem" color="gray.800">
              {option!.name} customization {option!.required ? 'required' : 'available'}
            </Paragraph>
          ) : (
            <Flex key={option!.id} width="100%" flexDirection="column">
              <HStack mx="1rem" my="0.25rem" alignItems="center" spacing="0.5rem">
                <Paragraph bold>{option!.name}:</Paragraph>
                <Paragraph>
                  {selectedOptionValues?.find((ov) => ov.optionId === option!.id)?.label ?? 'Please select'}
                </Paragraph>
              </HStack>
              <Flex overflowX="scroll" width="100%">
                <Flex flexDirection="row" py="0.5rem" px="1rem">
                  {option!.optionValues?.nodes
                    ?.filter((ov) => ov!.__typename !== 'CustomizationOptionValue')
                    .map((optionValue) => {
                      const isFinalOption =
                        index ===
                        (product?.options?.nodes
                          ?.filter((o) => o!.__typename !== 'CustomizationOption')
                          .filter((o) => o!.optionValues?.nodes?.length).length ?? 0) -
                          1;
                      // Get the associated variant
                      const optionValues = [...selectedOptionValues.slice(0, index), optionValue!];
                      const variant = product?.variants?.nodes?.find((v) =>
                        optionValues.every((ov) => v!.optionValues?.nodes?.find((vov) => vov!.id === ov!.id))
                      );
                      const selected = selectedOptionValues.find((v) => v!.id === optionValue!.id);

                      const onSelect = () => {
                        setSelectedOptionValues([...selectedOptionValues.slice(0, index), optionValue!]);
                        if (isFinalOption) onSelectVariant?.(variant!.id);
                        else onSelectVariant?.(null);
                      };

                      if (optionValue?.__typename === 'ColorOptionValue') {
                        return (
                          <IconButton
                            key={optionValue!.id}
                            size="3rem"
                            colorScheme="primary"
                            variant={selected ? 'outline' : 'ghost'}
                            onPress={onSelect}
                            borderRadius="full"
                            position="relative"
                            borderWidth={selected ? '3px' : '1px'}
                            mr="1rem"
                            flexShrink={0}
                          >
                            <Box
                              size="calc(3rem - 6px)"
                              position="absolute"
                              top="0"
                              left="0"
                              borderRadius="full"
                              bg={optionValue!.color}
                            />
                          </IconButton>
                        );
                      }

                      return (
                        <Button
                          key={optionValue!.id}
                          colorScheme="primary"
                          variant={selected ? 'outline' : 'ghost'}
                          onPress={onSelect}
                          mr="1rem"
                          minWidth="4rem"
                          flexShrink={0}
                        >
                          {optionValue!.label}
                        </Button>
                      );
                    })}
                </Flex>
              </Flex>
            </Flex>
          )
        )}
    </VStack>
  );
};

export default ProductOptionsSelect;
