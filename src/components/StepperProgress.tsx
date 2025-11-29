/* eslint-disable react/jsx-key */
import React from 'react';
import { Box, Flex, FlexProps, Text, css, styled } from '@jatango/design';

const StepperProgressBase = styled((props: FlexProps) => <Flex {...props} />)(
  css({
    position: 'absolute',
    top: '15px',
    width: '100%',
    zIndex: 9
  })
);

const StepperProgressBar = styled((props: FlexProps) => <Flex {...props} />)(
  css({
    position: 'absolute',
    width: '100%',
    height: '3px',
    top: '13px',
    zIndex: '-1',
    background: '#5A37BC',
    transition: 'width 1s cubic-bezier(0.23, 1, 0.32, 1) 0s'
  })
);

interface StepperProgressProps {
  stepTitles: string[];
  currentStep: number;
}
export const StepperProgress: React.FC<StepperProgressProps> = ({ stepTitles, currentStep }) => {
  const progressPerStep = 100 / (stepTitles.length - 1);
  const progress = (currentStep - 1) * progressPerStep;
  return (
    <StepperProgressBase>
      <Flex width="90%" position="relative" display="flex" margin="auto" justifyContent="space-between">
        <StepperProgressBar style={{ width: progress + '%' }} />
        {stepTitles.map((title, i) => (
          <Flex
            textAlign="center"
            fontSize="0.7rem"
            alignItems="center"
            background="white"
            padding="0 1 rem"
            height="50px"
          >
            <Text>
              <Box
                background="#cbb8ff"
                fontSize="1rem"
                height="24px"
                width="24px"
                margin="0.3rem auto"
                lineHeight="1.5"
                border="3px solid white"
                borderRadius="100%"
              >
                {i + 1}
              </Box>
              {title}
            </Text>
          </Flex>
        ))}
      </Flex>
    </StepperProgressBase>
  );
};
