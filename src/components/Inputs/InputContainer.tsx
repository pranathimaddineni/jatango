import React, { FC, ReactNode } from 'react';

import { colors } from '../../theme/colors';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import { styled } from '@mui/material/styles';

import { shadows } from '../../theme/shadows';

interface InputContainerProps {
  children: ReactNode;
  required?: boolean;
  label?: string;
  error?: { state: boolean; message: string | undefined };
  focus?: boolean;
  empty?: boolean;
}

const InputContainer: FC<InputContainerProps> = ({ children, required, label, error, focus, empty }) => {
  return (
    <>
      <InputBase>
        <StyledFieldSet error={error?.state} focus={focus} empty={empty}>
          <StyledLabel focus={focus} empty={empty} error={error?.state}>
            {required ? (
              <>
                <StyledAsterisk error={error?.state} focus={focus} empty={empty}>
                  *
                </StyledAsterisk>
                {label ? label : ''}
              </>
            ) : (
              <>{label ? label : ''}</>
            )}
          </StyledLabel>
          {children}
        </StyledFieldSet>
        {error?.state && <ErrorText>{error?.message}</ErrorText>}
      </InputBase>
    </>
  );
};

export default InputContainer;

const InputBase = styled(Box)<{ error?: boolean | undefined }>`
  width: 100%;
  margin-top: 16px;
`;

const StyledFieldSet = styled(Box)<{ error: boolean | undefined; focus: boolean | undefined; empty?: boolean }>`
  box-sizing: border-box;
  border-radius: 8px;
  border: ${({ focus }) => (focus ? `2px solid ${colors.purple500}` : '1px solid #a0a3bc')};
  ${({ error, focus }) => (error ? `border-color: ${colors.red500}` : focus ? colors.purple500 : '#a0a3bc')};
  ${({ error }) => (error ? `color: ${colors.red500}` : 'inherit')};
  padding: 17px 16px;
  position: relative;

  ${({ focus, empty }) => (focus ? 'box-shadow: none' : empty ? shadows.innerShadow : 'box-shadow: none')};
`;

const StyledLabel = styled(InputLabel)<{
  error?: boolean | undefined;
  focus: boolean | undefined;
  empty: boolean | undefined;
}>`
  position: absolute;
  background-color: ${colors.white};
  color: ${(props) => (props.error ? colors.red600 : colors.gray800)};
  padding: 0 4px;

  pointer-events: none;

  transition: all ease-in-out 0.1s;

  z-index: 999;

  top: ${({ focus, empty }) => (focus || !empty ? '-14px' : '16px')};
  font-size: ${({ focus, empty }) => (focus || !empty ? '12px' : '16px')};
`;

const StyledAsterisk = styled(Typography)<{
  error: boolean | undefined;
  focus: boolean | undefined;
  empty: boolean | undefined;
}>`
  display: inline;
  color: ${({ error }) => (error ? colors.red600 : colors.purple500)}};
  font-size: ${({ focus, empty }) => (focus || !empty ? '12px' : '16px')};
`;

const ErrorText = styled(Typography)`
  font-size: 12px;
  font-weight: regular;
  line-height: 18px;
  letter-spacing: 0;
  color: ${colors.red600};
  padding: 0 16px;
  margin: 0;
`;
