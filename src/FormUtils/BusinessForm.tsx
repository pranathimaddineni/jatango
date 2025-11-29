export const Businessfields = {
  LegalBusinessName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: 'please enter a valid Business Name'
  },
  EIN: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{11}$/,
    errorMessage: 'please enter a valid EIN'
  }
};
