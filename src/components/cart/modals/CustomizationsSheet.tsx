import {
  Body1,
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorText,
  FormHelpText,
  FormLabel,
  Heading6,
  HStack,
  Input,
  InputGroup,
  Paragraph,
  VStack
} from '@jatango/design';
import { CartItemFragment, CustomizationOption } from '@/api';
import React, { FC, useCallback, useEffect, useState } from 'react';
import { Close } from '@jatango/icons';
import { useForm } from 'react-hook-form';

export type AddCustomizationSheetProps = BottomSheetProps & {
  cartItems: CartItemFragment[];
  onSave?: (data: CustomizationsData) => Promise<any> | void;
};

export type CustomizationData = {
  optionId: string;
  value: string;
};

export type CustomizationItemData = {
  index: number;
  customizations: CustomizationData[];
};

export type CartItemData = {
  cartItemId: string;
  items: CustomizationItemData[];
};

export type CustomizationsData = {
  cartItems: CartItemData[];
};

const CustomizationsSheet: FC<AddCustomizationSheetProps> = ({ cartItems = [], isOpen, onClose, onSave, ...props }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const {
    watch,
    register,
    handleSubmit,
    reset,
    formState: { errors: formErrors }
  } = useForm<CustomizationsData>({
    reValidateMode: 'onChange',
    defaultValues: {
      cartItems: []
    }
  });

  useEffect(() => {
    reset({
      cartItems: cartItems.map((ci) => ({
        cartItemId: ci.id,
        quantity: ci.quantity,
        items: [...Array(ci.quantity).keys()].map((index) => ({
          index,
          customizations:
            ci.variant?.optionValues?.nodes
              ?.filter((ov) => ov!.__typename === 'CustomizationOptionValue')
              .map((ov) => ({
                optionId: ov!.optionId,
                value:
                  ci.customizations?.nodes?.find((c) => c.customizationOptionId === ov!.optionId && c.index === index)
                    ?.value ?? ''
              })) ?? []
        }))
      }))
    });
  }, [cartItems]);

  const onSubmit = useCallback(
    async (data) => {
      try {
        await onSave?.(data);
        onClose?.();
      } finally {
        setLoading(false);
      }
    },
    [onSave, onClose]
  );

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent autoFocus={false}>
        <BottomSheetHeader mr="3rem">
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Customize</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody as="form" display="flex" flexDirection="column" px="1rem" onSubmit={handleSubmit(onSubmit)}>
          {watch('cartItems').map((cartItemData, index) => {
            const cartItem = cartItems[index];
            if (!cartItem) return null;
            const product = cartItem.variant?.product;
            const variant = cartItem.variant;
            const image = variant?.defaultImage?.thumbnailSrc ?? product?.defaultImage?.thumbnailSrc;
            return (
              <VStack key={index}>
                <HStack alignItems="center" spacing="1.5rem" {...props}>
                  <Box
                    size="6rem"
                    borderRadius="md"
                    bg="gray.500"
                    backgroundImage={image && `url(${image})`}
                    backgroundSize="cover"
                    cursor="pointer"
                  />
                  <VStack spacing="0.5rem" flex="1" minWidth="0">
                    <VStack spacing="0.5rem" minWidth="0">
                      <Body1 bold overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
                        {product?.name}
                      </Body1>
                      <Body1 bold color="gray.800">
                        ${variant?.prices?.price}
                      </Body1>
                      <Flex>
                        <Heading6 color="gray.800">x{cartItem.quantity}</Heading6>
                        <Heading6 ml="auto" color="primary.500">
                          ${(parseFloat(variant?.prices.price ?? '0') * cartItem.quantity).toFixed(2)}
                        </Heading6>
                      </Flex>
                    </VStack>
                  </VStack>
                </HStack>
                {cartItemData?.items.map((item, customItemIndex) => (
                  <VStack key={`${index}-${customItemIndex}`} mt="2rem">
                    <Paragraph>
                      Customize {customItemIndex + 1}/{watch(`cartItems.${index}`).items.length}
                    </Paragraph>
                    {item.customizations.map((customization, customizationIndex) => {
                      const option = variant.optionValues?.nodes?.find((ov) => ov!.optionId === customization.optionId)
                        ?.option! as CustomizationOption;

                      let pattern = `^([ _`;
                      const patternTypes: string[] = [];
                      if (option.enableLetters) {
                        if (option.uppercaseOnly) {
                          pattern += 'A-Z';
                          patternTypes.push('uppercase letters');
                        } else {
                          pattern += 'A-Za-z';
                          patternTypes.push('letters');
                        }
                      }
                      if (option.enableNumbers) {
                        pattern += '0-9';
                        patternTypes.push('numbers');
                      }
                      pattern += ']';
                      if (option.enableEmojis) {
                        pattern +=
                          '|\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff]';
                        patternTypes.push('emojis');
                      }
                      pattern += ')*$';

                      const patternMessage = `Text can include: ${patternTypes.join(', ')}.`;

                      return (
                        <FormControl key={`${index}-${customItemIndex}-${customizationIndex}`} width="100%">
                          <FormLabel>
                            {option.name}{' '}
                            {option.required && (
                              <Box as="span" color="gray.600">
                                required
                              </Box>
                            )}
                          </FormLabel>
                          <InputGroup>
                            <Input
                              placeholder="Custom text"
                              colorScheme="primary"
                              autoComplete="off"
                              inputMode="text"
                              isInvalid={Boolean(
                                formErrors.cartItems?.[index]?.items?.[customItemIndex]?.customizations?.[
                                  customizationIndex
                                ]
                              )}
                              {...register(
                                `cartItems.${index}.items.${customItemIndex}.customizations.${customizationIndex}.value`,
                                {
                                  required: {
                                    value: option.required,
                                    message: 'This customization is required.'
                                  },
                                  minLength: {
                                    value: option.minLength,
                                    message: `The length must be greater than ${option.minLength}.`
                                  },
                                  maxLength: {
                                    value: option.maxLength,
                                    message: `The length must be less than ${option.maxLength}.`
                                  },
                                  pattern: {
                                    value: new RegExp(pattern),
                                    message: patternMessage
                                  }
                                }
                              )}
                            />
                          </InputGroup>
                          {Boolean(
                            formErrors.cartItems?.[index]?.items?.[customItemIndex]?.customizations?.[
                              customizationIndex
                            ]?.value
                          ) ? (
                            <FormErrorText>
                              {
                                formErrors.cartItems?.[index]?.items?.[customItemIndex]?.customizations?.[
                                  customizationIndex
                                ]?.value?.message
                              }
                            </FormErrorText>
                          ) : (
                            <FormHelpText>{patternMessage}</FormHelpText>
                          )}
                        </FormControl>
                      );
                    })}
                  </VStack>
                ))}
              </VStack>
            );
          })}
          <Flex mt="auto" py="1rem">
            <Button isLoading={loading} buttonSize="lg" width="100%" colorScheme="primary" type="submit">
              Save customizations
            </Button>
          </Flex>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CustomizationsSheet;
