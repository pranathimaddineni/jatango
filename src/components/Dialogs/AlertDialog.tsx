import OutlineButton from '@/componentsV2/buttons/OutlineButton';
import { colors } from '@/theme/colors';
import { fontWeight, Heading } from '@/theme/text-variants';
import Close from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import { styled, ThemeProvider, createTheme } from '@mui/material/styles';
import { FC, ReactNode, useMemo } from 'react';
import TextButton from '../../componentsV2/buttons/TextButton';
import { Stack } from '@mui/material';
import { colorTokens } from '../../theme/color-tokens';

interface AlertDialogProps {
  heading: string;
  successButton: string;
  closeButton: string;
  open: boolean;
  handleClose: () => void;
  handleSubmit: () => void;
  children?: ReactNode;
  successColor?: string;
  successLoading?: boolean;
}

const AlertDialog: FC<AlertDialogProps> = ({
  heading,
  open,
  handleClose,
  handleSubmit,
  children,
  successButton,
  closeButton,
  successColor = colors.purple500,
  successLoading = false,
}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <StyledDialog open={open} onClose={handleClose}>
        <Topbar>
          <Stack direction="row" width="100%" alignItems="center" justifyContent={'space-between'}>
            <Header size="sm" color={colors.trueBlack} fontWeight={'semibold' as fontWeight}>
              {heading}
            </Header>
            <IconButton size="small" edge="start" color="inherit" onClick={handleClose} aria-label="close">
              <CloseIcon className="close-icon" />
            </IconButton>
          </Stack>
        </Topbar>
        <Box padding={'4px 16px 16px 16px'}>{children}</Box>
        <DialogActionsWrapper>
          <TextButton textColor={colorTokens.textPrimary} onClick={handleClose} size="medium">
            {closeButton}
          </TextButton>
          <OutlineButton
            size="medium"
            onClick={handleSubmit}
            color={successColor}
            borderColor={successColor}
            loading={successLoading}
            loaderColor={successColor}
          >
            {successButton}
          </OutlineButton>
        </DialogActionsWrapper>
      </StyledDialog>
    </ThemeProvider>
  );
};

export default AlertDialog;

export const Topbar = styled(Toolbar)`
  display: flex;
  padding: 16px;
  box-sizing: border-box;
`;

export const Header = styled(Heading)`
  flex: 1;
`;

const StyledDialog = styled(Dialog)(() => ({
  ['& .MuiPaper-root']: {
    boxShadow: '0px 1px 6px 0px rgba(86, 88, 114, 0.20)',
    borderRadius: '24px'
  }
}));

export const DialogActionsWrapper = styled(DialogActions)`
  background-color: #f7f8fc;
  padding: 16px;
`;

export const ActionButton = styled(Button)<{ buttoncolor?: string }>`
  color: ${({ buttoncolor }) => buttoncolor || '#5a37bc'};
  border-color: ${({ buttoncolor }) => buttoncolor || '#5a37bc'};
  font-weight: bold;
  text-transform: none;
  border-radius: 8px;
`;

const CloseIcon = styled(Close)(() => ({
  fill: colorTokens.iconDefault
}));
