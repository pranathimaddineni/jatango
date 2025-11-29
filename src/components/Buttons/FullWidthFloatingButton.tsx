import { createTheme, ThemeProvider } from '@mui/material/styles'; // 'createTheme' and 'ThemeProvider' are named imports
import Typography from '@mui/material/Typography'; // 'Typography' is a default import

import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import { FC, ReactNode, useMemo } from 'react';
import { colors } from '../../theme/colors';
import ProgressSpinner from '../ProgressSpinner';

interface FloatingButtonProps {
  onClick?: () => void;
  text?: string;
  icon?: ReactNode;
  loading?: boolean;
}

const FullWidthFloatingButton: FC<FloatingButtonProps> = ({ onClick, text, icon, loading }) => {
  const theme = useMemo(() => createTheme(), []);

  return (
    <ThemeProvider theme={theme}>
      <AddButton onClick={onClick}>
        {loading ? (
          <ProgressSpinner color={colors.white} size="2rem" />
        ) : (
          <>
            {' '}
            {icon} <Typography color={colors.white}>{text}</Typography>
          </>
        )}
      </AddButton>
    </ThemeProvider>
  );
};

export default FullWidthFloatingButton;

const AddButton = styled(Button)`
  width: 92%;
  height: 56px;
  left: 16px;
  right: 16px;
  padding: 16px;
  border-radius: 28px;
  text-transform: none;
  font-size: 16px;
  box-sizing: border-box;
  color: #fff !important;
  font-family: Poppins;
  font-weight: 500;
  line-height: auto;
  opacity: 1;
  background-color: ${colors.purple500};
  position: fixed;
  bottom: 25px;
  z-index: 999;
  
  &:hover {
    background-color: ${colors.purple500} !important;
  }
  
  &:active {
    background-color: ${colors.purple700};
  }
  
  &:focus {
    background-color: ${colors.purple700};
  }

  .white-icon {
    color: ${colors.white};
    padding: 5px;
  }

  @media (min-width: 1024px) {
    max-width: 630px;
    margin: 0 auto;
    left: 0;
    right: 0;
  }
`;
