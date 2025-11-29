import { Box, Stack, styled } from '@mui/material';
import React, { FC, ReactNode } from 'react';
import { Heading } from '../../theme/text-variants';
import ArrowBack from '@mui/icons-material/ArrowBackRounded';
import IconButton from '../buttons/IconButtons/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { colorTokens } from '../../theme/color-tokens';

interface HeaderProps {
  shadow?: boolean;
  title?: string;
  onBack?: () => void;
  onCancel?: () => void;
  secondaryAction?: {
    component?: ReactNode,
    action?: () => void
  }
}

const Header: FC<HeaderProps> = ({ shadow, title, onBack, onCancel, secondaryAction }) => {
  return (
    <StyledHeader
      direction="row"
      gap="16px"
      alignItems="center"
      width="100%"
      boxShadow={shadow ? '0px 2px 8px 0px rgba(86, 88, 114, 0.22)' : 'none'}
    >
      <IconButton size="large" onClick={() => onCancel ? onCancel?.() : onBack?.()}>
        {
          onCancel ?
            <CloseRoundedIcon />
            :
            <ArrowBack />
        }
      </IconButton>
      <Stack flexGrow={1}>
        <Heading size="sm" textAlign="center" fontWeight="semibold">
          {title}
        </Heading>
      </Stack>
      {
        secondaryAction?.component ?
        <Box onClick={() => secondaryAction?.action?.()}>
          {secondaryAction?.component}
        </Box>
        :
        <Box height="56px" width="56px">
        </Box>
      }
    </StyledHeader>
  );
};

export default Header;

const StyledHeader = styled(Stack)(() => ({
  backgroundColor: colorTokens.backgroundDefault,
}));
