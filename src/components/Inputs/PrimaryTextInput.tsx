import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { FC, useState } from 'react';

interface PrimaryTextInputProps {
  label?: string;
  size?: string;
  required?: boolean;
  name?: string;
  type?: 'text' | 'number' | 'email';
  value: string | number | null | undefined;
  autoComplete?: string;
  error?: {
    state: boolean;
    message: string;
  };
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  helperText?: string | undefined;
}

const PrimaryTextInput: FC<PrimaryTextInputProps> = ({
  value,
  name,
  label,
  type,
  required,
  error,
  autoComplete,
  onChange
}) => {
  const [fieldError, setFieldError] = useState<{ state: boolean; message: string }>({ state: false, message: '' });
  const [fieldEmpty, setFieldEmpty] = useState<boolean>(value ? false : true);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    if (value.length === 0 && required) {
      setFieldError({
        state: true,
        message: 'This field is required'
      });
      setFieldEmpty(true);
    } else {
      setFieldError({
        state: false,
        message: ''
      });
      setFieldEmpty(false);
    }

    onChange?.(e);
  };

  return (
    <>
      <StyledInput
        required={required}
        name={name}
        error={fieldError.state || error?.state}
        autoComplete={autoComplete ? autoComplete : 'off'}
        label={label}
        onChange={(e) => handleOnChange(e)}
        empty={fieldEmpty}
        type={type}
        InputLabelProps={{
          required: false
        }}
      />
      {error?.state ? (
        <ErrorText>{error.message}</ErrorText>
      ) : (
        fieldError.state && <ErrorText>{fieldError.message}</ErrorText>
      )}
    </>
  );
};

export default PrimaryTextInput;

const StyledInput = styled(TextField)<{ error?: boolean; empty?: boolean; required?: boolean }>`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0;
  color: ${colors.gray800};
  width: 100%;

  & .MuiOutlinedInput-root.Mui-focused fieldset {
    border-color: ${({ error }) => (error ? colors.red600 : colors.purple500)};
    border-width: 2px;

    box-shadow: none;
  }

  & label.MuiFormLabel-root {
    font-family: Inter;
    color: ${({ error }) => (error ? colors.red600 : colors.gray800)};
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0;

  }

  ${({ required, error }) =>
    required &&
    `
    & label.MuiFormLabel-root::before {
      content: "*";
      color: ${error ? colors.red600 : colors.purple500};
    }
    `
  }



  & .MuiOutlinedInput-root fieldset {
    border: 1px solid #a0a3bc;
    border-radius: 8px !important;
    ${({ empty }) => (!empty ? 'box-shadow: none' : shadows.innerShadow)};
  }
`;

const ErrorText = styled(Typography)`
  font-size: 12px;
  font-weight: regular;
  line-height: 18px;
  letter-spacing: 0;
  color: ${colors.red600};
  padding: 0 14px;
  margin: 0;
`;