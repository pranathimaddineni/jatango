import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { colorTokens } from '@/theme/color-tokens';
import ReactCodeInput from 'react-code-input';

interface CodeInputProps {
  value?: string;
  inputRef?: React.MutableRefObject<any>;
  onChange?: (e: any) => any;
}

const CodeInput: FC<CodeInputProps> = ({ value, onChange }) => {
  return (
    <CodeContainer
      type="text"
      fields={6}
      name="code"
      inputMode="numeric"
      value={value}
      onChange={(value) => onChange?.(value)}
      placeholder='0'
    />
  );
};

export default CodeInput;

const CodeContainer = styled(ReactCodeInput)<CodeInputProps>(({value}) => ({
  width: '100%',
  display: 'flex !important',
  justifyContent: 'center',
  columnGap: '8px !important',

  ['input']: {
    boxSizing: 'border-box',
    backgroundColor: 'transparent !important',
    width: '36px',
    height: '40px',
    border: `1px solid ${colorTokens.borderDark}`,
    borderRadius: '8px',
    // border: 'none',
    // borderBottom: `2px solid ${colors.gray500}`,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0px',
    textAlign: 'center',
    fontFamily: 'Inter',
    boxShadow: value?.length && value.length > 0 ? 'none' : 'inset 0 3px 8px 0px rgba(141,143,168,0.2)',
  },

  ['input:focus']: {
    border: `2px solid ${colorTokens.textPrimary}`,
    // border: 'none !important',
    // borderBottom: `2px solid ${colorTokens.textPrimary} !important`,
    outline: 'none !important'
    // borderImage: 'none'
  }
}));
