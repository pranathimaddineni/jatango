import { Flex, FlexProps } from '@jatango/design';
import React, { FC } from 'react';

export type StepProps = FlexProps & {
  completed?: boolean;
  progress?: number;
  title: string;
  value?: string | number;
  isDisabled?: boolean;
};

export const Step: FC<StepProps> = ({ children, completed, title, value, ...props }) => (
  <Flex id={`step-${value}`} width="100%" flex="1" {...props}>
    {children}
  </Flex>
);

Step.displayName = 'Step';

export default Step;
