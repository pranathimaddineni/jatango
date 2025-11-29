import { HStack, VStack, VStackProps } from '@jatango/design';
import React, { FC, ReactNode } from 'react';
import Step from './components/Step';
import { StepIndicator } from './components/StepIndicator';

export type StepperProps = VStackProps & {
  activeStep: string;
  onChangeStep?: (index: string) => void;
};

type StepData = {
  title: string;
  progress: number;
  isDisabled?: boolean;
  component: ReactNode;
};

export const Stepper: FC<StepperProps> = ({ activeStep, onChangeStep, children, ...props }) => {
  const steps: { [key: string]: StepData } = {};

  React.Children.forEach(children, (child: any, index) => {
    if (child.type.displayName === Step.displayName) {
      const progress = child.props.completed ? 1.0 : child.props.progress || 0;
      const value = child.props.value?.toString() || index.toString();

      steps[value] = {
        title: child.props.title,
        progress,
        isDisabled: child.props.isDisabled,
        component: child
      };
    }
  });

  return (
    <VStack flex="1" width="100%" {...props}>
      <HStack spacing="0.5rem">
        {Object.keys(steps).map((value) => {
          const step = steps[value];
          return (
            <StepIndicator
              flex="1"
              key={`step-${value}`}
              title={step.title}
              progress={step.progress}
              onClick={() => !step.isDisabled && onChangeStep?.(value)}
            />
          );
        })}
      </HStack>
      {steps[activeStep]?.component}
    </VStack>
  );
};

export default Stepper;
