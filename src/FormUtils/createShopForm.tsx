
export type ValidStatus = 'valid' | 'invalid' | 'initial';
export type ShopValidStatusState = { [key: string]: ValidStatus };

export const CreateShopFields = {
  shopName: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  }
};

export const shopNameRequirementsState: ShopValidStatusState = {
  length: 'initial',
  noProfanity: 'initial',
  noSpecialCharacters: 'initial',
  isUnique: 'initial'
};

export const shopNameRequirements = [
  {
    name: 'length',
    message: 'Name must be between 5-25 characters.'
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


export const entityTypes = ['individual', 'business'];
