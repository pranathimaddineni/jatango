import Link from '@mui/material/Link';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { colors } from '@/theme/colors';
import { FC, useState } from 'react';
import { Paragraph } from '@/theme/text-variants';
import IconButton from '@/componentsV2/buttons/IconButtons/IconButton';
import { useRouter } from 'next/router';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { colorTokens } from '@/theme/color-tokens';

const theme = createTheme({});

interface SupportProps {}

const Support: FC<SupportProps> = ({}) => {
  const [backButtonClicked, setBackButtonClicked] = useState(false);

  const { query, push } = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <Header>
        <Grid container alignItems="center" justifyContent="center">
          <Grid item xs={3}>
            <IconButton
              loading={backButtonClicked}
              size="medium"
              onClick={async () => {
                setBackButtonClicked(true);
                push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout?id=${query.id}`);
              }}
            >
              <Stack direction="row" gap="4px">
                <BackIcon />
                <Paragraph size="md" fontWeight="bold" fontFamily="Poppins" color={colorTokens.textPrimary}>
                  Back
                </Paragraph>
              </Stack>
            </IconButton>
          </Grid>
          <Grid item xs={6} textAlign="center">
            <Paragraph size="md" fontWeight="bold">
              Support
            </Paragraph>
          </Grid>
          <Grid item xs={3}></Grid>
        </Grid>
      </Header>
      <Stack padding="16px 24px" spacing="8px">
        <Stack>
          <Paragraph fontWeight={'semibold'} size="lg">
            Have any questions? Please contact support:
          </Paragraph>
        </Stack>
        <Stack>
          <Paragraph size="lg">
            Email:{' '}
            <Link href="mailto:support@jatango.com" color={colors.purple500} underline="none">
              support@jatango.com{' '}
            </Link>
          </Paragraph>
          <Paragraph size="lg">
            Phone:{' '}
            <Link href="tel:+14405545304" color={colors.purple500} underline="none">
              (440) 554-5304
            </Link>
          </Paragraph>
          <Paragraph size="lg">
            Facebook Messenger:{' '}
            <Link href="https://m.me/JatangtoLive" target="_blank" color={colors.purple500} underline="none">
              @JatangtoLive
            </Link>
          </Paragraph>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
};

export default Support;

const Header = styled(Stack)(() => ({
  flexDirection: 'row',
  alignItems: 'center',
  top: '0',
  left: '0',
  width: '100%'
}));

const BackIcon = styled(ArrowBackRoundedIcon)(() => ({
  fill: colorTokens.iconPrimary
}));
