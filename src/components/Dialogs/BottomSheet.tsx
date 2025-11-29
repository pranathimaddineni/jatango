import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import Grid from '@mui/material/Grid';
import { ThemeProvider, createTheme, Slide } from '@mui/material';

import { TransitionProps } from '@mui/material/transitions';
import React, { FC, ReactNode, useMemo } from 'react';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Heading } from '../../theme/text-variants';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export interface BottomSheetProps {
  leftButton?: ReactNode;
  rightButton?: ReactNode;
  title?: string;
  open: boolean;
  onClose: () => void;
  contentPadding?: string;
  fixedContent?: ReactNode;
  styles?: object;
  bodyColor?: string;
  fullScreen?: boolean;
  topbar?: boolean;
  height?: string;
  paddingBottom?: string; 
}

const BottomSheet: FC<BottomSheetProps> = ({
  leftButton,
  rightButton,
  title,
  open,
  onClose,
  children,
  fixedContent,
  contentPadding,
  bodyColor,
  fullScreen,
  topbar = true,
  height,
  paddingBottom
}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <StyledDialog
        fullScreen={fullScreen}
        scroll={'paper'}
        open={open}
        onClose={() => onClose()}
        TransitionComponent={Transition}
        fullWidth
        height={height}
      >
        <StyledDialogTitle fixedContent={fixedContent ? true : false}>
          {topbar && (
            <DialogTopBar container height="56px">
              <Grid item xs={2} height="100%" display="flex" alignItems="center" overflow="hidden">
                {leftButton}
              </Grid>
              <Grid item xs={8} textAlign="center">
                {title && <Heading size="sm">{title && title}</Heading>}
              </Grid>
              <Grid item xs={2} height="100%" display="flex" justifyContent="flex-end" alignItems="center">
                {rightButton}
              </Grid>
            </DialogTopBar>
          )}
          {fixedContent && <FixedContentContainer>{fixedContent}</FixedContentContainer>}
        </StyledDialogTitle>
        <StyledDialogContent contentPadding={contentPadding} bodyColor={bodyColor} paddingBottom={paddingBottom}>
          {children}
        </StyledDialogContent>
      </StyledDialog>
    </ThemeProvider>
  );
};

export default BottomSheet;

const StyledDialog = styled(Dialog)<{ height?: string }>(({ height }) => ({
  '& .MuiPaper-root': {
    width: '100%',
    margin: '0',
    bottom: '0',
    position: 'fixed',
    borderRadius: '16px 16px 0 0',
    height: height || '91.7%'
  }
}));

const StyledDialogTitle = styled(DialogTitle)<{ fixedContent?: boolean }>(({ fixedContent }) => ({
  padding: fixedContent ? '0px 0px 8px 0px !important' : '0px !important'
}));

const StyledDialogContent = styled(DialogContent)<{ contentPadding?: string; bodyColor?: string, paddingBottom?: string; }>(
  ({ contentPadding, bodyColor,paddingBottom }) => ({
    padding: contentPadding ? contentPadding : '0px 16px 16px 16px',
    backgroundColor: bodyColor ? bodyColor : colors.gray50,
    position: 'relative',
    overflowY: 'auto',
    overflowX: 'hidden',
    paddingBottom: paddingBottom,
    '&::-webkit-scrollbar': {
      width: '0px',
      background: 'transparent'
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: 'rgba(0,0,0,0)',
      outline: 'none'
    },
    scrollbarWidth: 'none',
    '-ms-overflow-style': 'none'
  })
);

const DialogTopBar = styled(Grid)(() => ({
  alignItems: 'center'
}));

const FixedContentContainer = styled(Box)(() => ({
  padding: '8px 8px 0px 8px'
}));
