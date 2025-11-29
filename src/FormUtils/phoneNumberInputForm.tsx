export const PhoneNumberField = {
  value: '',
  error: '',
  required: true,
  regex: /^(?:\+1\s?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/,
  errorMessage: 'Please enter a valid 10-digit phone number'
};

export type PhoneNumberFieldType = typeof PhoneNumberField;
