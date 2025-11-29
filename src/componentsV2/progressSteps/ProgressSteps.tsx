import React, { FC, useMemo } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import { colors } from '../../theme/colors';

interface ProgressStepperProps {
  activeStep: number;
  totalSteps: number;
  activeWidth?: string;
  nonActiveWidth?: string;
  paddingLeft?: string;
  paddingRight?: string;
}

const ProgressStepper: FC<ProgressStepperProps> = ({ activeStep, totalSteps, activeWidth, nonActiveWidth, paddingLeft, paddingRight }) => {
  const theme = useMemo(() => createTheme(), []);

  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={'8px'} direction={'row'} paddingTop={'8px'} paddingLeft={ paddingLeft ?? '16px'} paddingRight={paddingRight ?? '16px'}>
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isCompleted = index < activeStep;
          const isActive = index + 1 === activeStep;

          return (
            <ProgressStep
              key={index}
              isCompleted={isCompleted}
              isActive={isActive}
              activeWidth={activeWidth}
              nonActiveWidth={nonActiveWidth}
            />
          );
        })}
      </Stack>
    </ThemeProvider>
  );
};

export default ProgressStepper;

const ProgressStep = styled(Box)<{
  isCompleted: boolean;
  isActive: boolean;
  activeWidth?: string;
  nonActiveWidth?: string;
}>(({ isCompleted, isActive, activeWidth, nonActiveWidth }) => ({
  width: isActive ? activeWidth || '50%' : nonActiveWidth || '25%',
  height: '12px',
  borderRadius: '6px',
  backgroundColor: isActive ? colors.purple500 : isCompleted ? colors.purple400 : colors.gray300
}));
