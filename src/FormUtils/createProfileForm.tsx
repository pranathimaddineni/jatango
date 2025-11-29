
export type ValidStatus = 'valid' | 'invalid' | 'initial';
export type UsernameValidStatusState = { [key: string]: ValidStatus };

export const CreateProfileFields = {
  username: {
    label: 'Username',
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  firstName: {
    label: 'First Name',
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: 'This field is required'
  },
  lastName: {
    label: 'Last Name',
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: 'This field is required'
  },
};

export const usernameRequirementsState: UsernameValidStatusState = {
  length: 'initial',
  noProfanity: 'initial',
  noSpecialCharacters: 'initial',
  isUnique: 'initial'
};

export const usernameRequirements = [
  {
    name: 'length',
    message: 'Username must be between 5-25 characters.'
  },
  {
    name: 'noProfanity',
    message: 'Cannot contain profanities or offensive language.'
  },
  {
    name: 'noSpecialCharacters',
    message: 'Cannot contain special characters or emojis.'
  },
  {
    name: 'isUnique',
    message: 'And must not already be in use.'
  }
];

