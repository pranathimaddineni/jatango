import Stack from '@mui/material/Stack';
import React from 'react';
import Header from '../../../componentsV2/headers/Header';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';
import EditEmailAddressForm from '../../../componentsV2/forms/EditEmailAddressForm';
import { useRouter } from 'next/router';
import AlertCircle from '@/img/alert-circle.svg';
import Box from '@mui/material/Box';

const theme = createTheme({});

const Email = () => {
  const { push } = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <Stack>
        <Header onCancel={() => push('/settings/account-information')} title="Edit Email Address" shadow />
        <Stack p="16px 24px" gap="16px">
          <Stack gap="4px">
            <Overline size="md" color={colors.black}>
              ENTER A NEW EMAIL ADDRESS
            </Overline>
            <Paragraph size="sm">
              To change your email address, enter the new email along with your current password.
            </Paragraph>
            <Stack direction="row" width="100%" alignItems="center" gap="8px">
              <Box>
                <AlertCircle />
              </Box>
              <Paragraph size="xs" color={colorTokens.textAlert}>
                Updating your email will log you out and you will be required to use this new email to log in going
                forward.
              </Paragraph>
            </Stack>
          </Stack>

          <EditEmailAddressForm />
        </Stack>
      </Stack>
    </ThemeProvider>
  );
};

export default Email;
