export const BusinessAddressFields = {
  businessName: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  businessAddress: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  aptSuiteUnit: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  city: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: 'Invalid city name.'
  },
  state: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  zipCode: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{5}$/,
    errorMessage: 'ZIP Code should be a 5-digit number.'
  }
};
