import Stack from '@mui/material/Stack';
import React, { useEffect, useState } from 'react';
import Input from '@/componentsV2/inputs/Input';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { LoginFields } from '@/FormUtils/loginForm';
import { useRouter } from 'next/router';
import { useUpdateEmailAddress, useVerifyUserLogin } from '../../api';
import { AlertColor } from '@mui/material';
import SnackbarComponent from '../snackbars/Snackbar';
import { useAuth } from '../../lib';

const EditEmailAddressForm = () => {
  const [formState, setFormState] = useState(LoginFields);
  const [isFormValid, setIsFormValid] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'error',
    description: ''
  });

  const { push } = useRouter();
  const { logout } = useAuth();
  const [updateEmailAddress, { error: updateEmailAddressError, loading: updatingEmailAddress }] =
    useUpdateEmailAddress();
  const [verifyUserLogin, { error: verifyUserLoginError, loading: verifyingUserLogin }] = useVerifyUserLogin();

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    const { value } = event.target;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value.trim()) {
      error = `This field is required.`;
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

  useEffect(() => {
    // Check if any field has an error or an empty value, or if gender is 'Select'
    const hasErrorOrEmptyValue = Object.values(formState).some(
      (field) => field.error.length > 0 || field.value.trim().length < 1
    );

    // Update the form's validity state
    setIsFormValid(!hasErrorOrEmptyValue);
  }, [formState]);

  //   Mock API Call
  const updateEmail = async () => {
    // First verify password
    const { verifyLoginResponse } = await verifyUserLogin({
      currentPw: formState.password.value
    });

    if (verifyLoginResponse?.success) {
      const { updateEmailAddressResponse } = await updateEmailAddress({
        newEmail: formState.email.value
      });

      if (updateEmailAddressResponse?.success) {
       setOpenSnackbar({
        open: true,
        severity: "success",
        description: "Email Updated Successfully. Signing you out"
       });

       setTimeout(() => {
        logout();
       }, 1000);
      } else {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: updateEmailAddressResponse?.message.includes("email already exists") ? "This email already exists" : "Error updating email address"
        })
      }

    } else {
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: "Error verifying password"
      })
    }

    try {
    } catch (error) {
      if (verifyUserLoginError || updateEmailAddressError) {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: verifyUserLoginError ? "Error verifying password" : "Error updating email address"
        })
      }
    }
  };

  return (
    <Stack>
      <SnackbarComponent
        open={openSnackbar.open}
        autoHideDuration={6000}
        severity={openSnackbar.severity}
        onClose={() => {
          setOpenSnackbar({
            open: false,
            severity: 'error',
            description: ''
          });
        }}
        description={openSnackbar.description}
      />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          updateEmail();
        }}
      >
        <Stack gap="24px">
          <Stack gap="16px">
            <Input
              label="New Email Address"
              required
              margin="0px"
              onChange={(e) => handleChange('email', e)}
              value={formState.email.value}
              error={Boolean(formState.email.error)}
              helperText={formState.email.error}
            />
            <Input
              label="Current Password"
              required
              margin="0px"
              type="password"
              onChange={(e) => handleChange('password', e)}
              value={formState.password.value}
              error={Boolean(formState.password.error)}
              helperText={formState.password.error}
            />
          </Stack>
          <ContainedButton type="submit" disabled={!isFormValid} loading={updatingEmailAddress || verifyingUserLogin}>
            Update Email Address
          </ContainedButton>
        </Stack>
      </form>
    </Stack>
  );
};

export default EditEmailAddressForm;
