export const Addressfields = {
  streetAddress: {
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
    errorMessage: 'Please enter a valid city name.'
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
    errorMessage: 'Please enter a valid Zip'
  }
};
