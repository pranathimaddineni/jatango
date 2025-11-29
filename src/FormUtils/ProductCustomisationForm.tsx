export const ProductCustomisationFields = {
  customizationName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: ''
  },
  inputType: {
    value: 'Numbers and Letters',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  capitalization: {
    value: 'Mixed Case',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  minLength: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  maxLength: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  
};
