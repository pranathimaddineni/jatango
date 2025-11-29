import React, { FC, ChangeEvent, useState, MouseEvent, useEffect, Dispatch, SetStateAction } from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Input from '@/componentsV2/inputs/Input';
import ProgressSpinner from '../../components/ProgressSpinner';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { colorTokens } from '../../theme/color-tokens';
import { Paragraph } from '../../theme/text-variants';
import ContainedButton from '../buttons/ContainedButton';
import { useRouter } from 'next/router';
import CircleIcon from '@mui/icons-material/Circle';
import CheckIcon from '@mui/icons-material/Check';
import { handleLoginUser, handleRegisterUser } from '../../lib/utils/authentication';

interface InputError {
  state: boolean;
  message: string;
}

type InputErrorsObject = {
  [key: string]: InputError;
};

interface RegistrationFormProps {
  setError?: Dispatch<SetStateAction<string>>;
}

const RegistrationForm: FC<RegistrationFormProps> = ({ setError }) => {
  const [registerError, setRegisterError] = useState<any>();
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [inputErrors, setInputErrors] = useState<InputErrorsObject>({
    firstName: {
      state: false,
      message: ''
    },
    lastName: {
      state: false,
      message: ''
    },
    email: {
      state: false,
      message: ''
    },
    confirmPassword: {
      state: false,
      message: ''
    }
  });

  const [validationInProgress, setValidationInProgress] = useState({
    password: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showVisibilityIcon, setShowVisibilityIcon] = useState(true);
  const [passwordValid, setPasswordValid] = useState<{
    [key: string]: boolean;
  }>({
    lowercase: false,
    uppercase: false,
    number: false,
    specialCharacter: false
  });
  const [formIsValid, setFormIsValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [redirectUri, setRedirectUri] = useState('');

  // const [registerUser, { error: registerError }] = useRegisterUser();

  const { push, query, pathname } = useRouter();
  const { user } = query;

  useEffect(() => {
    if (user === 's') {
      setRedirectUri(window.location.href.split('/create-account')[0] + '/create-shop')
    } else {
      setRedirectUri(window.location.href.split('/create-account')[0] + '/validate-phone?user=b')
    }
  }, [])

  const lowercasePattern = /.*[a-z].*/;
  const uppercasePattern = /.*[A-Z].*/;
  const numberPattern = /.*\d.*/;
  const specialCharactersPattern = /.*[!@#$%^&*(),.?":{}|<>].*/;

  const EMAIL_REGEX =
    /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/;

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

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
    } else if (name === 'email') {
      handleInputErrors(name, !EMAIL_REGEX.test(value), 'Please enter a valid email');
    } else if (name === 'confirmPassword') {
      handleInputErrors(name, inputValues.password !== value, 'Password do not match');
    } else {
      handleInputErrors(name, value.length < 1, 'This field is required');
    }
  };

  const createAccount = () => {
    setLoading(true);
    const { email, password, firstName, lastName } = inputValues;
    handleRegisterUser(email, password, firstName, lastName, (error, result) => {
      if (error) {
        setRegisterError({
          message: 'Something went wrong. Please try again'
        });
      } else {
        handleLoginUser(email, password, redirectUri, (error, result) => {
          if (error) {
            setLoading(false);
            setRegisterError({
              message: 'Something went wrong. Please try again'
            });
          }
        });
      }
    });
  };

  useEffect(() => {
    const anyInputsInvalid = Object.keys(inputErrors).some((key) => inputErrors[key].state === true);
    const passwordIsInvalid = Object.keys(passwordValid).some((key) => passwordValid[key] === false);
    const anyInputsEmpty = Object.keys(inputValues).some((key) => inputValues[key].length < 1);
    setFormIsValid(!anyInputsInvalid && !passwordIsInvalid && !anyInputsEmpty);
  }, [inputErrors, passwordValid]);

  useEffect(() => {
    if (registerError?.message) {
      setLoading(false);
      if (registerError.message.includes('already exists')) {
        setError?.('This email address is already in use by an existing account');
      } else {
        // setError?.('Something went wrong. Please try again later');
        setError?.(registerError.message);
      }
    } else {
      setError?.('');
    }
  }, [registerError]);

  return (
    <Box component="form">
      <Stack>
        {/* <Input
          id="firstName"
          required
          label="First Name"
          name="firstName"
          value={inputValues.firstName}
          error={inputErrors.firstName.state}
          helperText={inputErrors.firstName.message}
          onChange={(e) => handleInputChange(e)}
        />
        <Input
          id="lastName"
          required
          label="Last Name"
          name="lastName"
          value={inputValues.lastName}
          error={inputErrors.lastName.state}
          helperText={inputErrors.lastName.message}
          onChange={(e) => handleInputChange(e)}
        />
        <Input
          id="email"
          required
          label="Email Address"
          type="email"
          name="email"
          value={inputValues.email}
          error={inputErrors.email.state}
          helperText={inputErrors.email.message}
          onChange={(e) => handleInputChange(e)}
        /> */}
        <Input
          id="password"
          margin="0"
          required
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          label="Password"
          name="password"
          value={inputValues.password}
          onChange={(e) => handleInputChange(e)}
          // onFocus={() => setShowVisibilityIcon((prev) => true)}
          // onBlur={() => setShowVisibilityIcon((prev) => false)}
          endIcon={
            showVisibilityIcon ? (
              <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword}>
                {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
              </IconButton>
            ) : (
              ''
            )
          }
        />
        <Stack rowGap="16px" marginBottom="16px">
          <Box pl="16px">
            <Paragraph size="xs" color={colorTokens.textSubtle}>
              Password must contain at least 3 of the following:
            </Paragraph>
            <StyledList>
              <StyledListItem valid={passwordValid.lowercase} validationInProgress={validationInProgress.password}>
                {validationInProgress.password ? (
                  <Box pr="4px">
                    <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                  </Box>
                ) : passwordValid.lowercase ? (
                  <CheckIcon />
                ) : (
                  <ListIcon />
                )}
                <ListItemText>Lower case letters (a-z).</ListItemText>
              </StyledListItem>
              <StyledListItem valid={passwordValid.uppercase} validationInProgress={validationInProgress.password}>
                {validationInProgress.password ? (
                  <Box pr="4px">
                    <ProgressSpinner size="12px" color={colorTokens.textSubtle} />
                  </Box>
                ) : passwordValid.uppercase ? (
                  <CheckIcon />
                ) : (
                  <ListIcon />
                )}
                <ListItemText>Upper case letters (A-Z).</ListItemText>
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
                <ListItemText> Numbers (0-9).</ListItemText>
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
                <ListItemText> Special characters (e.g. !@#$%^&*).</ListItemText>
              </StyledListItem>
            </StyledList>
          </Box>
        </Stack>
        <Input
          id="confirmPassword"
          margin="0 0 24px 0"
          required
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          label="Confirm Password"
          name="confirmPassword"
          value={inputValues.confirmPassword}
          onChange={(e) => handleInputChange(e)}
          error={inputErrors.confirmPassword.state}
          helperText={inputErrors.confirmPassword.message}
        />
      </Stack>
      <ContainedButton
        loading={loading}
        fullWidth
        size="large"
        disabled={!formIsValid}
        onClick={() => {
          createAccount();
        }}
      >
        Create Account
      </ContainedButton>
    </Box>
  );
};

export default RegistrationForm;

const StyledList = styled(Box)(() => ({
  padding: '0'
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