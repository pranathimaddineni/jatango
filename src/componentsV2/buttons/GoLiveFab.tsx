import Fab, { FabProps } from './Fab';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { colorTokens } from '../../theme/color-tokens';
import Stack from '@mui/material/Stack';
import RadioButtonCheckedRoundedIcon from '@mui/icons-material/RadioButtonCheckedRounded';
import { colors } from '../../theme/colors';

const GoLiveFab: FC<FabProps> = ({...props}) => {
  return (
    <StyledFab variant="extended" fullWidth {...props}>
      <Stack direction="row" gap="8px">
        <RadioButtonCheckedRoundedIcon />
        Go Live
      </Stack>
    </StyledFab>
  );
};

export default GoLiveFab;

const StyledFab = styled(Fab)(() => ({
  backgroundColor: `${colorTokens.backgroundAlert} !important`,
  color: colors.white
}));
