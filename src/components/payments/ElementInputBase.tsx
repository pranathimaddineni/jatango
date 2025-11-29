import React from 'react';
import { Box, css, Flex, FlexProps, InputProps, styled, theme, variant } from '@jatango/design';

export type ElementInputBaseProps = FlexProps & {
  isFocused?: boolean;
  hasError?: boolean;
  colorScheme?: InputProps['colorScheme'];
};

const ElementInputBase = styled(({ children, ...props }: FlexProps) => (
  <Flex {...props}>
    <Box width="100%">{children}</Box>
  </Flex>
))<ElementInputBaseProps>(({ hasError, colorScheme }) => [
  css({
    boxSizing: 'border-box',
    flex: '1',
    px: '1rem',
    borderRadius: 'md',
    border: '1px',
    borderColor: hasError ? 'red.500' : 'gray.300',
    height: '3rem',
    maxHeight: '3rem',
    minHeight: '3rem',
    transition: `box-shadow ${theme.transition.duration.fast}`,
    alignItems: 'center'
  }),
  variant({
    prop: 'isFocused',
    variants: {
      true: {
        borderColor: hasError ? 'red.500' : `${colorScheme}.500`,
        boxShadow: hasError ? 'focusOutline.red' : `focusOutline.${colorScheme}`
      }
    }
  })
]);

ElementInputBase.defaultProps = {
  colorScheme: 'gray'
};

export default ElementInputBase;
