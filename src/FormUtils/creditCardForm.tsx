export const EncryptedCreditCardFields = {
  cardNumber: {
    complete: false,
    error: {
      state: false,
      message: 'Invalid Card Number'
    }
  },
  cardExpiry: {
    complete: false,
    error: {
      state: false,
      message: 'Invalid Expiration Date'
    }
  },
  cardCvc: {
    complete: false,
    error: {
      state: false,
      message: 'Invalid CVC'
    }
  }
};

export const UnencryptedCreditCardFields = {
  cardholderName: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: 'This field is required'
  },
  zipCode: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{5}$/,
    errorMessage: 'Invalid Zip'
  }
};
