import React, { FC } from 'react';
import OutlineButton from './OutlineButton';
import { colorTokens } from '../../theme/color-tokens';
import { styled } from '@mui/material';
import { colors } from '../../theme/colors';
import { OutlineButtonProps } from './OutlineButton';

const EndLiveButton: FC<OutlineButtonProps> = ({...props}) => {
  return <StyledButton size="small" {...props}>End Live</StyledButton>;
};

export default EndLiveButton;

const StyledButton = styled(OutlineButton)(() => ({
  borderColor: colorTokens.borderAlert,
  backgroundColor: `${colors.white} !important`,
  color: `${colorTokens.textAlert} !important`
}));
