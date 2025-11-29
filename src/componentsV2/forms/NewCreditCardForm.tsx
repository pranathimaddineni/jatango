import React, { FC, useEffect, useState } from 'react';
import {
  StripeTextFieldNumber,
  StripeTextFieldExpiry,
  StripeTextFieldCVC
} from '@/componentsV2/inputs/stripeInputs/StripeTextFields';
import { Grid, Stack } from '@mui/material';
import Input from '../inputs/Input';
import ContainedButton from '../buttons/ContainedButton';
import { EncryptedCreditCardFields, UnencryptedCreditCardFields } from '@/FormUtils/creditCardForm';
import { useSetupCustomerCard } from '@/api';
import { CardNumberElement, useElements } from '@stripe/react-stripe-js';
import { StripeCardNumberElement } from '@stripe/stripe-js';
import SnackbarComponent from '../snackbars/Snackbar';

interface NewCreditCardFormProps {
  onAddNewCreditCard: (paymentMethodId: string) => void;
  customerId: string;
}

const NewCreditCardForm: FC<NewCreditCardFormProps> = ({ customerId, onAddNewCreditCard }) => {
  const [unencryptedValues, setUnencryptedValues] = useState(UnencryptedCreditCardFields);
  const [encryptedValues, setEncryptedValues] = useState(EncryptedCreditCardFields);
  const [isFormValid, setIsFormValid] = useState(false);
  const [addCardError, setAddCardError] = useState(false);
  const [addingCard, setAddingCard] = useState(false);

  const elements = useElements();
  const [setupCustomerCard] = useSetupCustomerCard({
    onComplete: async (customerCard) => {
      onAddNewCreditCard(customerCard.id);
    }
  });

  const validateUnencryptedValues = () => {
    let isValid = true;
    for (const field in unencryptedValues) {
      const value = unencryptedValues[field as keyof typeof unencryptedValues].value;
      const error = unencryptedValues[field as keyof typeof unencryptedValues].error;
      const required = unencryptedValues[field as keyof typeof unencryptedValues].required;
      if (required && (!value?.trim() || error)) {
        isValid = false;
        break;
      }
    }
    return isValid;
  };

  const checkFormValidity = () => {
    const encryptedValuesValid = Object.keys(encryptedValues).every(
      (fieldName) => (encryptedValues as any)[fieldName].complete && !(encryptedValues as any)[fieldName].error.state
    );
    const unencryptedValuesValid = validateUnencryptedValues();
    setIsFormValid(encryptedValuesValid && unencryptedValuesValid);
  };

  useEffect(() => {
    checkFormValidity();
  }, [encryptedValues, unencryptedValues]);

  const handleElementChange = (e: any) => {
    const { empty, complete, elementType }: { empty: boolean; complete: boolean; elementType: string } = e;
    setEncryptedValues((prev) => {
      return {
        ...prev,
        [elementType]: {
          complete: empty || !complete ? false : true,
          error: {
            state: empty || !complete ? true : false,
            message: empty
              ? 'This field is required'
              : !complete
              ? (encryptedValues as any)[elementType].error.message
              : ''
          }
        }
      };
    });
  };

  const handleChange = (fieldName: keyof typeof unencryptedValues, label: string, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = unencryptedValues[fieldName];
    if (required && !value.trim()) {
      error = `${label} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    setUnencryptedValues((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  const handleAddCard = async () => {
    try {
      if (elements) {
        setAddingCard(true);
        const addCardResult = await setupCustomerCard({
          card: elements.getElement(CardNumberElement) as StripeCardNumberElement,
          customerId: customerId,
          name: unencryptedValues.cardholderName.value,
          postalCode: unencryptedValues.zipCode.value
        });

        if (addCardResult?.error) {
          // Error handling
          setAddingCard(false);
          setAddCardError(true);
        }
      }
    } catch (error) {
      setAddingCard(false);
      setAddCardError(true);
    }
  };

  return (
    <Stack gap="12px">
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={addCardError}
        autoHideDuration={3000}
        severity={'error'}
        onClose={() => {
          setAddCardError(false);
        }}
        description="Something went wrong while adding your card. Please try again."
      />
      <Input
        label="Name on Card"
        margin="0"
        size="small"
        fontSize="16px"
        required
        shrinkLabel
        placeholder="Cardholder Name"
        error={unencryptedValues.cardholderName.error?.length > 0}
        helperText={
          unencryptedValues.cardholderName.error?.length > 0 ? unencryptedValues.cardholderName.errorMessage : ''
        }
        onChange={(e) => {
          handleChange('cardholderName', 'Name on Card', e);
        }}
      />
      <Grid container columnSpacing="8px" rowGap="12px">
        <Grid item xs={7}>
          <StripeTextFieldNumber
            margin="none"
            size="small"
            required
            complete={encryptedValues.cardNumber.complete}
            error={encryptedValues.cardNumber.error.state}
            labelErrorMessage={encryptedValues.cardNumber.error.message}
            onChange={(e) => handleElementChange(e)}
          />
        </Grid>
        <Grid item xs={5}>
          <StripeTextFieldCVC
            size="small"
            required
            complete={encryptedValues.cardCvc.complete}
            error={encryptedValues.cardCvc.error.state}
            labelErrorMessage={encryptedValues.cardCvc.error.message}
            onChange={(e) => handleElementChange(e)}
          />
        </Grid>
        <Grid item xs={7}>
          <StripeTextFieldExpiry
            size="small"
            required
            complete={encryptedValues.cardExpiry.complete}
            error={encryptedValues.cardExpiry.error.state}
            labelErrorMessage={encryptedValues.cardExpiry.error.message}
            onChange={(e) => handleElementChange(e)}
          />
        </Grid>
        <Grid item xs={5}>
          <Input
            type="number"
            label="Zip Code"
            margin="0"
            size="small"
            fontSize="16px"
            required
            shrinkLabel
            placeholder="1234"
            error={unencryptedValues.zipCode.error?.length > 0}
            helperText={unencryptedValues.zipCode.error?.length > 0 ? unencryptedValues.zipCode.errorMessage : ''}
            onChange={(e) => {
              handleChange('zipCode', 'Zip Code', e);
            }}
          />
        </Grid>
      </Grid>
      <ContainedButton size="large" disabled={!isFormValid || addingCard} loading={addingCard} onClick={handleAddCard}>
        Continue
      </ContainedButton>
    </Stack>
  );
};

export default NewCreditCardForm;
