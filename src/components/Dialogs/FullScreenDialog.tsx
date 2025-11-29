import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Slide from '@mui/material/Slide';
import { ThemeProvider, createTheme } from '@mui/material/styles';

import { TransitionProps } from '@mui/material/transitions';
import React, { FC, ReactNode, useMemo } from 'react';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface FullScreenPopUpProps {
  heading?: string;
  open: boolean;
  onClose?: () => void;
  ToolBarProps?: ReactNode;
  children?: ReactNode;
  Icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  styles?: object;
  bodyColor?: string;
  ContentPadding?: string;
}

const FullScreenPopUp: FC<FullScreenPopUpProps> = ({
  heading,
  open,
  onClose,
  ToolBarProps,
  children,
  Icon,
  iconPosition = 'left', // Default position is left
  styles,
  bodyColor,
  ContentPadding = '16px'
}) => {
  const theme = useMemo(() => createTheme(), []);
  const paperProps = {
    style: {
      backgroundColor: bodyColor || colors.gray50,
      ...styles
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Dialog fullScreen open={open} onClose={onClose} PaperProps={paperProps} TransitionComponent={Transition}>
        {heading && (
          <Topbar>
            {iconPosition === 'left' && (
              <IconButton edge="start" color="inherit" onClick={onClose} aria-label="close">
                {Icon}
              </IconButton>
            )}
            <Heading variant="h6" textAlign={'center'} color={colors.black} flex={1}>
              {heading}
            </Heading>
            {iconPosition === 'right' && (
              <IconButton edge="end" color="inherit" onClick={onClose} aria-label="close">
                {Icon}
              </IconButton>
            )}
          </Topbar>
        )}
        {ToolBarProps && (
          <Box padding={'16px'} bgcolor={colors.white}>
            {ToolBarProps}
          </Box>
        )}
        <Box padding={ContentPadding} bgcolor={bodyColor || colors.gray50}>
          {children}
        </Box>
      </Dialog>
    </ThemeProvider>
  );
};

export default FullScreenPopUp;

const Topbar = styled(Toolbar)`
  display: flex;
  background: white;
  padding-top: 10px;
`;
const Heading = styled(Typography)`
  flex: 1;
`;
