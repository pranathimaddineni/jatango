export type CodeStatus = 'idle' | 'sending' | 'sent' | 'verifying' | 'verified' | 'typing' | 'expired' | 'error';

export const CodeInputFields = {
  '1': '',
  '2': '',
  '3': '',
  '4': '',
  '5': '',
  '6': ''
};

export const getLastFourChars = (str: string) => {
  // Check if the string length is less than or equal to 4
  if (str.length <= 4) {
    return str;
  } else {
    // Extract the last four characters
    return str.slice(-4);
  }
};
