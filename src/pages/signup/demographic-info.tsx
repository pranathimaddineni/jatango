import React, { useState } from 'react';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';
import DemographicForm from '../../componentsV2/forms/DemographicForm';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { AlertColor } from '@mui/material/Alert';

const DemographicInfo = () => {
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });

  return (
    <LoginAndRegistrationLayout alignItems="center" backUrl="/signup/create-profile" activeStep={4} title="Account Creation">
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={openSnackbar.open}
        autoHideDuration={6000}
        severity={openSnackbar.severity}
        onClose={() => {
          setOpenSnackbar({
            open: false,
            severity: 'success',
            description: ''
          });
        }}
        description={openSnackbar.description}
      />
      <DemographicForm />
    </LoginAndRegistrationLayout>
  );
};

export default DemographicInfo;