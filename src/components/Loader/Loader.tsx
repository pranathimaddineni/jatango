import React, { forwardRef } from 'react';
import Box, { BoxProps } from '@mui/material/Box';
import { css, keyframes } from '@emotion/react';
import { styled } from '@mui/material/styles';

export type LoaderProps = BoxProps & {
  colorScheme?: string;
};

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const StyledSpinner = styled('svg')<LoaderProps>(
  ({ colorScheme }) => css`
    fill: ${colorScheme ? `${colorScheme}.500` : 'black'};
    animation: ${spin} 0.5s linear infinite;
  `
);

const Loader = forwardRef<HTMLDivElement, LoaderProps>(({ colorScheme }) => (
  <Box height={'1.5rem'} width={'1.5rem'} color={colorScheme}>
    <StyledSpinner xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24">
      <g clipPath="url(#spinner_svg__clip0)">
        <path
          fillRule="evenodd"
          d="M16.95 16.95a7 7 0 10-9.9-9.9 1 1 0 11-1.414-1.414 9 9 0 1112.728 12.728 1 1 0 01-1.414-1.414z"
          clipRule="evenodd"
        />
      </g>
      <defs>
        <clipPath id="spinner_svg__clip0">
          <path d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
    </StyledSpinner>
  </Box>
));

export default Loader;
