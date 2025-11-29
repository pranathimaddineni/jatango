import React, { ReactNode, FC } from 'react';
import Stack from '@mui/material/Stack';
import { styled, ThemeProvider, createTheme } from '@mui/material/styles';

import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { Heading, Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import { colors } from '../../../theme/colors';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';

interface FailureStateUIProps {
  errorMessage?: string;
  cta?: ReactNode;
  restartCardReader?: () => void;
}

const theme = createTheme({});

const FailureStateUI: FC<FailureStateUIProps> = ({ errorMessage, cta, restartCardReader }) => {
  return (
    <ThemeProvider theme={theme}>
      <StackedUIContainer spacing="16px" padding="0 24px">
        <FailureIcon />
        <Heading size="md" color={colorTokens.textAlert}>
          Payment Failed to Process
        </Heading>
        <Paragraph size="md" color={colorTokens.textAlert}>
          {errorMessage}
        </Paragraph>
        <ContainedButton onClick={restartCardReader}>Retry Card Reader</ContainedButton>
      </StackedUIContainer>
    </ThemeProvider>
  );
};

export default FailureStateUI;

const StackedUIContainer = styled(Stack)`
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const FailureIcon = styled(HighlightOffIcon)`
  height: 96px;
  width: 96px;
  color: ${colors.red600};
`;