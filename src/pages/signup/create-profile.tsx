import React, { useState } from 'react';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';
import CreateProfileForm from '../../componentsV2/forms/CreateProfileForm';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { withTranslations } from '../../ssr';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

const CreateProfile = () => {
  const [creationError, setCreationError] = useState('');

  return (
    <LoginAndRegistrationLayout
      // backUrl="/signup/validate-phone"
      alignItems="center"
      title="Account Creation"
      activeStep={3}
    >
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={creationError.length > 1}
        autoHideDuration={6000}
        severity={'error'}
        onClose={() => {
          setCreationError('');
        }}
        description={creationError}
      />
      <CreateProfileForm />
    </LoginAndRegistrationLayout>
  );
};

export default CreateProfile;

export const getServerSideProps = withTranslations(withPageAuthRequired());
