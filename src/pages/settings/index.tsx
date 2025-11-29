import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import React from 'react';
import { Overline } from '../../theme/text-variants';
import { colors } from '../../theme/colors';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Divider } from '@mui/material';
import ListItem from '../../componentsV2/lists/ListItem';
import User from '@/img/user-default.svg';
import Notifications from '@/img/notifications.svg';
import Globe from '@/img/globe.svg';
import Book from '@/img/book.svg';
import File from '@/img/file.svg';
import AlertOctagon from '@/img/alert-octagon.svg';
import Header from '../../componentsV2/headers/Header';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '../../layouts/RoutingLoaderLayout';

const theme = createTheme({});

const PaddedDivider = () => {
  return (
    <Stack px="16px">
      <Divider />
    </Stack>
  );
};

const index = () => {
  const { push } = useRouter();
  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <Stack>
          <Header title="Account Settings" shadow onBack={() => push('/')} />
          <Stack pt="16px" />
          <List>
            <Stack gap="16px">
              <Stack>
                <Overline size="md" color={colors.purple500} px="16px">
                  PROFILE
                </Overline>
                <ListItem
                  startIcon={<User />}
                  size="small"
                  option="Account Information"
                  variant="link"
                  onClick={() => push('/settings/account-information')}
                />
              </Stack>
              <PaddedDivider />

              <Stack>
                <Overline size="md" color={colors.purple500} px="16px">
                  PREFERENCES
                </Overline>
                <ListItem startIcon={<Notifications />} size="small" option="Notifications" variant="link" />
                <ListItem startIcon={<Globe />} size="small" option="Region & Formatting" variant="link" />
              </Stack>
              <PaddedDivider />

              <Stack>
                <Overline size="md" color={colors.purple500} px="16px">
                  PAYMENTS
                </Overline>
              </Stack>
              <PaddedDivider />

              <Stack>
                <Overline size="md" color={colors.purple500} px="16px">
                  ABOUT
                </Overline>
                <ListItem startIcon={<Book />} size="small" option="Terms of Service" variant="link" />
                <ListItem startIcon={<File />} size="small" option="Privacy Policy" variant="link" />
              </Stack>
              <PaddedDivider />

              <Stack>
                <Overline size="md" color={colors.purple500} px="16px">
                  SUPPORT
                </Overline>
                <ListItem startIcon={<AlertOctagon />} size="small" option="Report a Problem" variant="link" />
              </Stack>
            </Stack>
          </List>
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default index;
