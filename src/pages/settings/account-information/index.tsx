import Stack from '@mui/material/Stack';
import React, { useEffect, useState } from 'react';
import Header from '../../../componentsV2/headers/Header';
import List from '@mui/material/List';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useRouter } from 'next/router';
import ListItem from '../../../componentsV2/lists/ListItem';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import { useGetUsersByEmail } from '../../../api';
import { useUser } from '@auth0/nextjs-auth0';
import CallSpecial from '@/img/call_[special].svg';
import Lock from '@/img/lock.svg';
import RoutingLoaderLayout from '../../../layouts/RoutingLoaderLayout';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { AlertColor } from '@mui/material/Alert';

const theme = createTheme({});

const AccountInformation = () => {
  const { user } = useUser();
  const { push, query, pathname } = useRouter();

  const { data } = useGetUsersByEmail(user?.email as string);
  const userData = data?.usersByEmail?.nodes?.[0];

  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });

  useEffect(() => {
    if (query.updated) {
      setOpenSnackbar((prev) => {
        return {
          ...prev,
          open: true,
          description: query.updated as string
        };
      });
    }
  }, [query]);


  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <SnackbarComponent
          open={openSnackbar.open}
          autoHideDuration={6000}
          severity={openSnackbar.severity}
          onClose={() => {
            setOpenSnackbar({
              open: false,
              severity: 'success',
              description: ''
            });

            push(
              {
                pathname: pathname,
                query: ''
              },
              undefined,
              { shallow: true }
            );
          }}
          description={openSnackbar.description}
        />
        <Stack>
          <Header shadow title="Account Information" onBack={() => push('/settings')} />
          <List>
            <Stack pt="8px" gap="16px">
              <ListItem
                size="small"
                startIcon={<MailOutlineRoundedIcon />}
                option="Email Address"
                supportingText={userData?.email!}
                variant="button"
                buttonText="Edit"
                onClick={() => push('/settings/account-information/email')}
              />
              <ListItem
                size="small"
                startIcon={<CallSpecial />}
                option="Phone Number"
                supportingText={userData?.phone!}
                variant="button"
                buttonText="Edit"
                onClick={() => push('/settings/account-information/phone')}
              />
              <ListItem size="small" startIcon={<Lock />} option="Update Password" variant="link" onClick={() => push('/settings/account-information/password')}/>
            </Stack>
          </List>
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default AccountInformation;
