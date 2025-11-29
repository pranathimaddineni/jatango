import AddIcon from '@mui/icons-material/Add';
import { ThemeProvider , createTheme, styled} from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';
import React, { FC, useMemo } from 'react';
import { colors } from '../../theme/colors';

interface FloatingButtonProps {
  bottom?: string;
  onClick?: () => void;
}

const FloatingButton: FC<FloatingButtonProps> = ({ onClick, bottom }) => {
  const theme = useMemo(() => createTheme(), []);

  return (
    <ThemeProvider theme={theme}>
      <AddButton onClick={onClick} bottom={bottom}>
        <AddIcon className="white-icon" />
      </AddButton>
    </ThemeProvider>
  );
};

export default FloatingButton;

const AddButton = styled(ButtonBase)<{ bottom?: string }>`
  border: none;
  box-sizing: border-box;
  width: 66px;
  height: 66px;
  left: 16px;
  border-radius: 100px;
  background-color: ${colors.purple500};
  position: fixed;
  bottom: ${(props) => props.bottom};
  z-index: 999;
  .white-icon {
    color: ${colors.white};
  }
`;
