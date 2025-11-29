const dobRegex = new RegExp(/^\d{2} \/ \d{2} \/ \d{4}$/);

export const DemographicFields = {
  dateOfBirth: {
    value: '',
    error: '',
    required: true,
    regex: dobRegex,
    errorMessage: 'Please enter a valid date.'
  },
  gender: {
    value: 'Select',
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
    errorMessage: 'Please enter a valid zip'
  }
};