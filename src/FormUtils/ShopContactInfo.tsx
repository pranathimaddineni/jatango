export const ShopContactInfo = {
  contactEmail: {
    value: '',
    error: '',
    required: true,
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessage: 'Please enter a valid email address'
  },
  contactPhoneNumber: {
    value: '',
    error: '',
    required: false,
    regex: /^\d{10}$/,
    errorMessage: 'Please enter a valid 10-digit phone number'
  }
};
