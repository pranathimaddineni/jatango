import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Paragraph, Heading } from '@/theme/text-variants';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import { colorTokens } from '@/theme/color-tokens';
import { useRouter } from 'next/router';
import { useSplitScreen } from '../../../../../../lib';

const theme = createTheme({});

const OrderComplete = () => {
  const { push, query } = useRouter();
  const [backToShowBtnClicked, setBackToShowBtnClicked] = useState(false);
  const isSplitScreen = useSplitScreen();
  
  return (
    <ThemeProvider theme={theme}>
      <Stack padding="0 24px" gap="16px" height={isSplitScreen ? "50vh" : "100vh"} justifyContent="center" alignItems="center">
        <CompleteIcon />
        <Heading size="md" color={colorTokens.textSuccess}>Order Complete</Heading>
        <Paragraph size="md">Thank you for your purchase!</Paragraph>
        <ContainedButton size="large" fullWidth loading={backToShowBtnClicked} onClick={() => {
          setBackToShowBtnClicked(true);
          push(`/live/${query.shopSlug}/${query.showSlug}/v2`);
        }}>Back to Products</ContainedButton>
      </Stack>
    </ThemeProvider>
  );
};

export default OrderComplete;

const CompleteIcon = styled(TaskAltRoundedIcon)(() => ({
    fill: colorTokens.iconDefault,
    width: '96px',
    height: '96px'
}))
