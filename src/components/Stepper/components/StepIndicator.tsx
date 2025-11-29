import React, { FC } from 'react';
import styled from '@emotion/styled';
import { css, Body, VStack, Flex, FlexProps, VStackProps, flex } from '@jatango/design';

const ProgressBase = styled(Flex)(
  css({
    height: 2,
    bg: 'gray.100',
    borderRadius: '0.25rem',
    overflow: 'hidden',
    width: '100%'
  })
);

const ProgressBar = styled(Flex)(
  css({
    borderRadius: '0.25rem',
    bg: 'primary.500',
    height: '100%'
  })
);

const StepIndicatorBase = styled((props: VStackProps) => <VStack spacing="0.25rem" {...props} />)(
  css({
    cursor: 'pointer',
    alignItems: 'center'
  }),
  flex
);

export type StepIndicatorProps = FlexProps & {
  progress: number;
  title: string;
};

export const StepIndicator: FC<StepIndicatorProps> = ({ progress, title, ...props }) => (
  <StepIndicatorBase {...props}>
    <ProgressBase>
      <ProgressBar width={`${progress * 100}%`} />
    </ProgressBase>
    <Body variant={2}>{title}</Body>
  </StepIndicatorBase>
);
