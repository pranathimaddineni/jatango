import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import React, { FC, ReactNode } from 'react';

interface OptionsContainerProps {
  children?: ReactNode;
}

const OptionsContainer: FC<OptionsContainerProps> = ({ children }) => {
  return <StyledOptionsContainer>{children}</StyledOptionsContainer>;
};

export default OptionsContainer;

const StyledOptionsContainer = styled(Box)(() => ({
  position: 'absolute',
  bottom: '4px',
  left: '4px',
  display: 'flex',
  columnGap: '4px'
}));
