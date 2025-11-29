import React, { FC, useMemo } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepConnector from '@mui/material/StepConnector';
import { StepIconProps } from '@mui/material/StepIcon'; // Keep as named import
import { stepConnectorClasses } from '@mui/material/StepConnector'; // Keep as named import
import MuiStepper from '@mui/material/Stepper';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';

interface CustomStepperProps {
  activeStep: number;
}

const CustomStepIcon = (props: StepIconProps & { activeStep: number; index: number }) => {
  const { active, completed, icon, activeStep, index } = props;

  const isActive = active || (activeStep > 0 && index <= activeStep - 1);

  return (
    <CustomStepIconRoot ownerState={{ active: isActive, completed }}>
      <Paragraph size="xs" color={isActive ? colorTokens.textOnImage : colorTokens.textSubtle}>
        {icon}
      </Paragraph>
    </CustomStepIconRoot>
  );
};

const Stepper: FC<CustomStepperProps> = ({ activeStep }) => {
  const theme = useMemo(() => createTheme(), []);
  const steps = ['Shop Details', 'Financial Setup', 'Seller Profile'];

  return (
    <ThemeProvider theme={theme}>
      <CustomStepper activeStep={activeStep} alternativeLabel connector={<CustomStepConnector />}>
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel
              StepIconComponent={(stepProps) => <CustomStepIcon {...stepProps} activeStep={activeStep} index={index} />}
            >
              <Heading size="sm" color={index <= activeStep ? colorTokens.textDefault : colorTokens.textSubtle}>
                {label}
              </Heading>
            </StepLabel>
          </Step>
        ))}
      </CustomStepper>
    </ThemeProvider>
  );
};

export default Stepper;

const CustomStepConnector = styled(StepConnector)(() => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    marginLeft: '8px',
    marginRight: '8px'
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      border: `1px solid ${colorTokens.textPrimary}`
    }
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      border: `1px solid ${colorTokens.textPrimary}`
    }
  },
  [`& .${stepConnectorClasses.line}`]: {
    border: `1px solid ${colorTokens.borderDefault}`
  }
}));

const CustomStepIconRoot = styled(Box)<{ ownerState: { active?: boolean; completed?: boolean } }>(({ ownerState }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: ownerState.active ? colorTokens.textOnImage : colorTokens.textSubtle,
  backgroundColor: ownerState.active
    ? colorTokens.textPrimary
    : ownerState.completed
    ? colorTokens.textPrimary
    : colorTokens.backgroundInfo,
  borderRadius: '50%',
  width: 24,
  height: 24
}));

const CustomStepper = styled(MuiStepper)(() => ({
  paddingLeft: '32px',
  paddingRight: '32px',
  paddingTop: '16px'
}));
