import { PhoneNumberField } from '@/FormUtils/phoneNumberInputForm';

export const LoginFields = {
  // PhoneNumberField,
  email: {
    value: '',
    error: '',
    required: true,
    regex:
      /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/,
    errorMessage: 'Please enter a valid email'
  },
  password: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: 'This field is required'
  }
};
