import Stack from '@mui/material/Stack';
import React, { FC } from 'react';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import TextButton from '../buttons/TextButton';
import { Paragraph } from '../../theme/text-variants';

const theme = createTheme({});

interface WizardHeaderProps {
  onBack?: () => void;
  onSkip?: () => void;
  title?: string;
}

const WizardHeader: FC<WizardHeaderProps> = ({ onBack, onSkip, title }) => {
  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" alignItems="center">
        <TextButton size="medium" onClick={() => onBack?.()}>
          <Stack direction="row" gap="4px" alignItems="center" boxSizing="border-box">
            <ArrowBackRoundedIcon />
            Back
          </Stack>
        </TextButton>
        <Paragraph size="md" fontWeight="bold" flexGrow={1} textAlign="center">
          {title}
        </Paragraph>
        <TextButton size="medium" onClick={() => onSkip?.()}>
          <Stack direction="row" gap="4px" alignItems="center" boxSizing="border-box" minWidth="64px">
            <Stack width="24px" />
            {onSkip && 'Skip'}
          </Stack>
        </TextButton>
      </Stack>
    </ThemeProvider>
  );
};

export default WizardHeader;
