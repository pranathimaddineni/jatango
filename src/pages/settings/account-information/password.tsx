import Stack from '@mui/material/Stack';
import React, { ChangeEvent, useEffect, useState } from 'react';
import Header from '../../../componentsV2/headers/Header';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import { useRouter } from 'next/router';
import Input from '../../../componentsV2/inputs/Input';
import Box from '@mui/material/Box';
import CircleIcon from '@mui/icons-material/Circle';
import ListItemText from '@mui/material/ListItemText';
import ProgressSpinner from '../../../components/ProgressSpinner';
import CheckIcon from '@mui/icons-material/Check';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useUpdatePassword } from '../../../api';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';

const theme = createTheme({});

interface InputError {
  state: boolean;
  message: string;
}
export type SnackbarStatus = {
  description: string;
  open: boolean;
};
type InputErrorsObject = {
  [key: string]: InputError;
};

const lowercasePattern = /.*[a-z].*/;
const uppercasePattern = /.*[A-Z].*/;
const numberPattern = /.*\d.*/;
const specialCharactersPattern = /.*[!@#$%^&*(),.?":{}|<>].*/;

const UpdatePassword = () => {
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>({
    currentPassword: '',
    password: '',
    confirmPassword: ''
  });
  
  const [inputErrors, setInputErrors] = useState<InputErrorsObject>({
    confirmPassword: {
      state: false,
      message: ''
    }
  });

  const [validationInProgress, setValidationInProgress] = useState({
    password: false
  });
  const [passwordValid, setPasswordValid] = useState<{
    [key: string]: boolean;
  }>({
    lowercase: false,
    uppercase: false,
    number: false,
    specialCharacter: false
  });
  const [formIsValid, setFormIsValid] = useState(false);

  const { push } = useRouter();
  const [updatePassword, { error, loading }] = useUpdatePassword();

  const handleValidationRequirementCheck = (inputName: string, req: string, valid: boolean) => {
    if (inputName === 'password') {
      setPasswordValid((prev) => {
        return {
          ...prev,
          [req]: valid
        };
      });
    }
  };

  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };

  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);


  const passwordValidation = (password: string) => {
    handleValidationRequirementCheck('password', 'lowercase', lowercasePattern.test(password));
    handleValidationRequirementCheck('password', 'uppercase', uppercasePattern.test(password));
    handleValidationRequirementCheck('password', 'number', numberPattern.test(password));
    handleValidationRequirementCheck('password', 'specialCharacter', specialCharactersPattern.test(password));
  };

  const handleInputErrors = (name: string, state: boolean, message: string) => {
    setInputErrors((prev) => {
      return {
        ...prev,
        [name]: {
          state: state,
          message: state ? message : ''
        }
      };
    });
  };

  let timeoutId: any;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValidationInProgress((prev) => {
      return {
        ...prev,
        [name]: true
      };
    });

    setInputValues((prev) => {
      return {
        ...prev,
        [name]: value
      };
    });

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    if (name === 'password') {
      timeoutId = setTimeout(() => {
        passwordValidation(value);
        setValidationInProgress((prev) => {
          return {
            ...prev,
            [name]: false
          };
        });
      }, 1000);

      handleInputErrors(
        'confirmPassword',
        inputValues.confirmPassword.length > 0 && inputValues.confirmPassword !== value,
        'Password do not match'
      );
    } else if (name === 'confirmPassword') {
      handleInputErrors(name, inputValues.password !== value, 'Password do not match');
    } else {
      handleInputErrors(name, value.length < 1, 'This field is required');
    }
  };

  const handleUpdatePassword = async () => {
    try {
      const { updatePasswordResponse } = await updatePassword({
        currentPw: inputValues.currentPassword,
        newPw: inputValues.password
      });

      if (updatePasswordResponse?.success) {
        push('/settings/account-information?updated=Password Updated Successfully');
      }
      else {
        setOpenSnackbar({
          open: true,
          description: 'Current Password entered is incorrect'
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const anyInputsInvalid = Object.keys(inputErrors).some((key) => inputErrors[key].state === true);
    const passwordIsInvalid = Object.keys(passwordValid).some((key) => passwordValid[key] === false);
    const anyInputsEmpty = Object.keys(inputValues).some((key) => inputValues[key].length < 1);
    setFormIsValid(!anyInputsInvalid && !passwordIsInvalid && !anyInputsEmpty);
  }, [inputErrors, passwordValid]);

  return (
    <ThemeProvider theme={theme}>
      <Stack>
        <Header onCancel={() => push('/settings/account-information')} title="Update Password" shadow />
        {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity="error"
            onClose={() => {
              setOpenSnackbar(defaultSnackbarStatus);
            }}
            description={openSnackbar.description}
          />
        </>
      )}
        <Stack p="16px 24px" gap="16px">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdatePassword();
            }}
          >
            <Stack gap="24px">
              <Stack gap="16px">
                <Input
                  id="password"
                  margin="0"
                  required
                  type={'password'}
                  autoComplete="current-password"
                  label="Current Password"
                  name="currentPassword"
                  value={inputValues.currentPassword}
                  onChange={(e) => handleInputChange(e)}
                />
                <Stack>
                  <Input
                    id="password"
                    margin="0"
                    required
                    type={'password'}
                    autoComplete="new-password"
                    label="New Password"
                    name="password"
                    value={inputValues.password}
                    onChange={(e) => handleInputChange(e)}
                  />

                  <Stack paddingLeft="16px">
                    <Paragraph size="xs" color={colorTokens.textSubtle}>
                      Password must contain at least 3 of the following:
                    </Paragraph>
                    <StyledList>
                      <StyledListItem
                        valid={passwordValid.lowercase}
                        validationInProgress={validationInProgress.password}
                      >
                        {validationInProgress.password ? (
                          <Box pr="4px">
                            <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                          </Box>
                        ) : passwordValid.lowercase ? (
                          <CheckIcon />
                        ) : (
                          <ListIcon />
                        )}
                        <StyledListItemText>Lower case letters (a-z).</StyledListItemText>
                      </StyledListItem>
                      <StyledListItem
                        valid={passwordValid.uppercase}
                        validationInProgress={validationInProgress.password}
                      >
                        {validationInProgress.password ? (
                          <Box pr="4px">
                            <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                          </Box>
                        ) : passwordValid.uppercase ? (
                          <CheckIcon />
                        ) : (
                          <ListIcon />
                        )}
                        <StyledListItemText>Upper case letters (A-Z).</StyledListItemText>
                      </StyledListItem>
                      <StyledListItem valid={passwordValid.number} validationInProgress={validationInProgress.password}>
                        {validationInProgress.password ? (
                          <Box pr="4px">
                            <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                          </Box>
                        ) : passwordValid.number ? (
                          <CheckIcon />
                        ) : (
                          <ListIcon />
                        )}
                        <StyledListItemText> Numbers (0-9).</StyledListItemText>
                      </StyledListItem>
                      <StyledListItem
                        valid={passwordValid.specialCharacter}
                        validationInProgress={validationInProgress.password}
                      >
                        {validationInProgress.password ? (
                          <Box pr="4px">
                            <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                          </Box>
                        ) : passwordValid.specialCharacter ? (
                          <CheckIcon />
                        ) : (
                          <ListIcon />
                        )}
                        <StyledListItemText> Special characters (e.g. !@#$%^&*).</StyledListItemText>
                      </StyledListItem>
                    </StyledList>
                  </Stack>
                </Stack>
                <Input
                  id="confirmPassword"
                  margin="0"
                  required
                  type={'password'}
                  autoComplete="current-password"
                  label="Confirm Password"
                  name="confirmPassword"
                  value={inputValues.confirmPassword}
                  onChange={(e) => handleInputChange(e)}
                  error={inputErrors.confirmPassword.state}
                  helperText={inputErrors.confirmPassword.message}
                />
              </Stack>
              <ContainedButton type="submit" disabled={!formIsValid} loading={loading}>Update Password</ContainedButton>
            </Stack>
          </form>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
};

export default UpdatePassword;

const StyledList = styled(Box)(() => ({
  padding: '0',
  paddingLeft: '8px'
}));

const ListIcon = styled(CircleIcon)(() => ({
  height: '6px',
  width: '6px'
}));

const StyledListItem = styled(Box)<{ valid?: boolean; validationInProgress?: boolean }>(
  ({ valid, validationInProgress }) => ({
    color: valid ? colorTokens.textSuccess : colorTokens.textSubtle,
    padding: '0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: '8px',
    listStyleType: 'none',

    span: {
      fontFamily: 'Inter',
      fontSize: '12px',
      fontWeight: 'regular',
      lineHeight: '18px'
    }
  })
);

const StyledListItemText = styled(ListItemText)(() => ({
  margin: '0'
}));
