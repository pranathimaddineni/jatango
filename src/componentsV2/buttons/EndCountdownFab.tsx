import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import Fab, { FabProps } from './Fab';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const EndCountdownFab: FC<FabProps> = ({ ...props }) => {
  return (
    <StyledFab {...props} variant="circular">
      <CloseRoundedIcon />
    </StyledFab>
  );
};

export default EndCountdownFab;

const StyledFab = styled(Fab)(() => ({
  backgroundColor: `${colorTokens.backgroundAlert} !important`,
  color: colors.white
}));
