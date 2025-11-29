export const bankAccountDetails = {
  accountHolderName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: 'please enter a valid name.'
  },
  AccountHolderType: {
    value: 'Individual',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  RoutingNumber: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{9}$/,
    errorMessage: 'Routing number must be 9 digits'
  },
  AccountNumber: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{6,}$/,
    errorMessage: 'Account number must be atleast 6 digits long'
  },
  ConfirmAccountNumber: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{6,}$/,
    errorMessage: 'Confirm account number must be atleast 6 digits long and match the account number'
  }
};
