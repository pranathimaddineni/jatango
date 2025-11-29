export const Personalfields = {
  LegalFirstName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: 'invalid first name'
  },
  LegalLastName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: 'invalid last name'
  },
  dateOfBirth: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  DigitsofSSN: {
    value: '',
    error: '',
    required: true,
    regex: /^\d{4}$/,
    errorMessage: 'Please enter the last 4 digits of your SSN'
  }
};
