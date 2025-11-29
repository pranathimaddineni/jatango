import React, { FC, useState, MouseEvent, Dispatch, SetStateAction, useEffect } from 'react';
import Input from '@/componentsV2/inputs/Input';
import { colorTokens } from '@/theme/color-tokens';
import { Paragraph } from '@/theme/text-variants';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { colors } from '@/theme/colors';
import FormControlLabel from '@mui/material/FormControlLabel';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import TextButton from '@/componentsV2/buttons/TextButton';
import { LoginFields } from '@/FormUtils/loginForm';
import { handleLoginUser } from '../../lib/utils/authentication';
import SnackbarComponent from '../snackbars/Snackbar';

interface StyledTabsProps {
  children?: React.ReactNode;
  value: string;
  onChange: (event: React.SyntheticEvent, newValue: string) => void;
  variant: 'standard' | 'fullWidth' | 'scrollable' | undefined;
  centered: boolean | undefined;
}

interface LoginFormProps {
  setError?: Dispatch<SetStateAction<string>>;
}

const LoginForm: FC<LoginFormProps> = ({ setError }) => {
  const { push, query } = useRouter();
  const [formState, setFormState] = useState(LoginFields);

  const [rememberMeEnabled, setRememberMeEnabled] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [isPhoneFormValid, setIsPhoneFormValid] = useState<boolean>(false);
  const [isEmailFormValid, setIsEmailFormValid] = useState<boolean>(false);
  const [tabValue, setTabValue] = useState<string>('Phone');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [passwordResetLinkSent, setPasswordResetLinkSent] = useState(false);
  const buildLoginUrl = (basePath: string) => {
    if (query.returnTo) {
      const encodedReturnTo = encodeURIComponent(query.returnTo as string);
      return `${basePath}?returnTo=${encodedReturnTo}`;
    }
    return basePath;
  };
  const handleTabChange = (e: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
  };
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `${event.target.id.charAt(0).toUpperCase() + event.target.id.slice(1).toLowerCase()} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  const validateEmailForm = () => {
    let isValid = true;
    const isEmailNotValid = formState.email.required && (!formState.email.value.trim() || formState.email.error);
    const isPasswordNotValid =
      formState.password.required && (!formState.password.value.trim() || formState.password.error);
    if (isEmailNotValid || isPasswordNotValid) {
      isValid = false;
    }
    setIsEmailFormValid(isValid);
    return isValid;
  };

  // const validatePhoneForm = () => {
  //   let isValid = true;
  //   if (
  //     formState.PhoneNumberField.required &&
  //     (!formState.PhoneNumberField.value.trim() || formState.PhoneNumberField.error)
  //   ) {
  //     isValid = false;
  //   }
  //   setIsPhoneFormValid(isValid);
  //   return isValid;
  // };
  // const handleEmailFormSubmit = () => {
  //   setLoading(true);
  //   const isValid = validateEmailForm();
  //   if (isValid) {
  //     handleLoginUser(
  //       formState.email.value,
  //       formState.password.value,
  //       buildLoginUrl(`${window.location.href.split('/login')[0]}/account`),
  //       (error, result) => {
  //         if (error) {
  //           setLoading(false);
  //           setLoginError(
  //             error?.description?.includes('Wrong email or password')
  //               ? 'Invalid email address or password. Please try again.'
  //               : ''
  //           );
  //         }
  //       }
  //     );
  //   }
  // };

  // const handlePhoneFormSubmit = () => {
  //   setLoading(true);
  //   const isValid = validatePhoneForm();
  //   if (isValid) {
  //     // api call not written yet
  //     push('/authorize/login/phone-login');
  //   }
  // };

  useEffect(() => {
    validateEmailForm();
  }, [formState.email.value, formState.password.value]);

  // useEffect(() => {
  //   validatePhoneForm();
  // }, [formState.PhoneNumberField.value]);

  useEffect(() => {
    if (query?.message === 'r') {
      setPasswordResetLinkSent(true);
    }

    if (query?.tab === 'e') {
      setTabValue('Email');
    } else {
      setTabValue('Phone');
    }
  }, [query]);

  // const phoneElements = (
  //   <Box margin="12px 0 0 0">
  //     <Input
  //       id="Phone Number"
  //       margin="12px 0 0 0"
  //       required
  //       label="Phone Number"
  //       name="phone"
  //       value={formState.PhoneNumberField.value}
  //       error={!!formState.PhoneNumberField.error}
  //       helperText={formState.PhoneNumberField.error}
  //       onChange={(e) => handleChange('PhoneNumberField', e)}
  //     />
  //     <Box pl="16px">
  //       <Paragraph size="xs" color={colorTokens.textSubtle}>
  //         When you press Send Code, we’ll send you a SMS with a verification code. SMS fees may apply.
  //       </Paragraph>
  //     </Box>
  //     <Box margin="12px 0 0 0">
  //       <Stack rowGap="12px">
  //         <StyledFormControlLabel
  //           control={
  //             <StyledCheckbox checked={rememberMeEnabled} onChange={(e) => setRememberMeEnabled(!rememberMeEnabled)} />
  //           }
  //           label="Remember me"
  //         />
  //         <ContainedButton
  //           size="large"
  //           loading={loading}
  //           disabled={!isPhoneFormValid}
  //           onClick={handlePhoneFormSubmit}
  //           fullWidth
  //         >
  //           Send Code
  //         </ContainedButton>
  //       </Stack>
  //     </Box>
  //   </Box>
  // );

  const emailElements = (
    <Box margin="24px 0 0 0">
      <Stack>
        <Input
          id="email"
          required
          label="Email Address"
          type="email"
          name="email"
          value={formState.email.value}
          error={!!formState.email.error}
          helperText={formState.email.error}
          onChange={(e) => handleChange('email', e)}
        />
        <Input
          id="password"
          margin="0"
          required
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          label="Password"
          name="password"
          value={formState.password.value}
          error={!!formState.password.error}
          helperText={formState.password.error}
          onChange={(e) => handleChange('password', e)}
          endIcon={
            <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword}>
              {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
            </IconButton>
          }
        />
      </Stack>
      <Box margin="12px 0 0 0">
        <Stack rowGap="12px">
          <StyledFormControlLabel
            control={
              <StyledCheckbox checked={rememberMeEnabled} onChange={(e) => setRememberMeEnabled(!rememberMeEnabled)} />
            }
            label="Remember me"
          />
          <ContainedButton
            size="large"
            disabled={!isEmailFormValid}
            loading={loading}
            fullWidth
            // onClick={handleEmailFormSubmit}
          >
            Log In
          </ContainedButton>
        </Stack>
        <Stack marginTop="24px" direction="row" alignItems="center" justifyContent="center" columnGap="4px">
          <Paragraph size="xs" color={colorTokens.textSubtle}>
            Don't remember your password?
          </Paragraph>
          <TextButton size="small" onClick={() => push('/login/reset-password')}>
            Reset Password
          </TextButton>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box component="form" margin="12px 0 0 0">
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={loginError !== null || passwordResetLinkSent}
        autoHideDuration={6000}
        severity={loginError !== null ? 'error' : 'success'}
        onClose={() => {
          setLoginError(null);
          setPasswordResetLinkSent(false);
        }}
        description={(loginError as string) ?? 'Password reset link sent to your email'}
      />
      {/* <StyledTabs value={tabValue} onChange={handleTabChange} variant="fullWidth" centered={true}>
        <StyledTab label="Phone" value="Phone" />
        <StyledTab label="Email" value="Email" />
      </StyledTabs>
      <Divider /> */}
      {/* {tabValue == 'Phone' ? phoneElements : emailElements} */}
      {emailElements}
    </Box>
  );
};

export default LoginForm;

const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};

  &.Mui-checked {
    color: ${colors.purple500};
  }

  & .MuiSvgIcon-root {
    font-size: 24px;
  }

  &.MuiCheckbox-indeterminate .MuiSvgIcon-root {
    color: ${colorTokens.iconAccent};
  }
`;

const StyledFormControlLabel = styled(FormControlLabel)(() => ({
  color: colorTokens.textSubtle
}));

const StyledTabs = styled((props: StyledTabsProps) => (
  <Tabs {...props} TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }} />
))({
  '& .MuiTabs-indicator': {
    backgroundColor: colorTokens.buttonBackgroundDefault
  }
});

const StyledTab = styled(Tab)(() => ({
  color: colorTokens.textDefault,
  fontSize: '16px',
  fontWeight: '600',
  '&.Mui-selected': {
    color: colorTokens.buttonBackgroundDefault
  }
}));
