import React, { FC } from 'react';
import { Box, FlexProps, HStack } from '@jatango/design';
import { CardElement } from '@stripe/react-stripe-js';

// type CardFormData = {
//   cardNumber: string;
//   cardExp: string;
//   cardCvc?: string;
// };

export type CardFormProps = FlexProps & {
  buttonLabel?: string;
};

const CardForm: FC<CardFormProps> = ({ buttonLabel, ...props }) => {
  return (
    <HStack as="form" spacing="0.5rem" {...props}>
      {/*<FormControl flex="1" isInvalid={Boolean(errors.cardNumber)}>*/}
      {/*  <FormLabel>Card number</FormLabel>*/}
      {/*  <Box>*/}
      {/*    <InputMask*/}
      {/*      mask="9999 9999 9999 9999"*/}
      {/*      maskPlaceholder={null}*/}
      {/*      {...register('cardNumber', {*/}
      {/*        required: {*/}
      {/*          value: true,*/}
      {/*          message: 'You must enter a card number.'*/}
      {/*        }*/}
      {/*      })}*/}
      {/*    >*/}
      {/*      <Input*/}
      {/*        colorScheme="primary"*/}
      {/*        placeholder="1234 1234 1234 1234"*/}
      {/*        inputMode="numeric"*/}
      {/*        autoComplete="cc-number"*/}
      {/*        autoCorrect="off"*/}
      {/*        spellCheck={false}*/}
      {/*      />*/}
      {/*    </InputMask>*/}
      {/*  </Box>*/}
      {/*  {errors.cardNumber?.message && <FormErrorText>{errors.cardNumber.message}</FormErrorText>}*/}
      {/*</FormControl>*/}
      {/*<FormControl width="6.5rem" isInvalid={Boolean(errors.cardExp)}>*/}
      {/*  <FormLabel>Expiration</FormLabel>*/}
      {/*  <Box>*/}
      {/*    <InputMask*/}
      {/*      mask="99 / 99"*/}
      {/*      maskPlaceholder="-- / --"*/}
      {/*      {...register('cardExp', {*/}
      {/*        required: true*/}
      {/*      })}*/}
      {/*    >*/}
      {/*      <Input*/}
      {/*        colorScheme="primary"*/}
      {/*        placeholder="MM / YY"*/}
      {/*        inputMode="numeric"*/}
      {/*        autoComplete="cc-exp"*/}
      {/*        autoCorrect="off"*/}
      {/*        spellCheck={false}*/}
      {/*      />*/}
      {/*    </InputMask>*/}
      {/*  </Box>*/}
      {/*  {errors.cardExp?.message && <FormErrorText>{errors.cardExp.message}</FormErrorText>}*/}
      {/*</FormControl>*/}
      {/*<FormControl width="4rem" isInvalid={Boolean(errors.cardCvc)}>*/}
      {/*  <FormLabel>CVC</FormLabel>*/}
      {/*  <Input*/}
      {/*    colorScheme="primary"*/}
      {/*    placeholder="123"*/}
      {/*    maxLength={3}*/}
      {/*    inputMode="numeric"*/}
      {/*    autoComplete="cc-csc"*/}
      {/*    autoCorrect="off"*/}
      {/*    spellCheck={false}*/}
      {/*    {...register('cardCvc', {*/}
      {/*      required: true*/}
      {/*    })}*/}
      {/*  />*/}
      {/*  {errors.cardCvc?.message && <FormErrorText>{errors.cardCvc.message}</FormErrorText>}*/}
      {/*</FormControl>*/}
      <Box width="30rem" height="8rem">
        <CardElement />
      </Box>
    </HStack>
  );
};

export default CardForm;
