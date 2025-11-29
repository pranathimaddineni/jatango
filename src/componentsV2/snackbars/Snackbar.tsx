import React, { FC, useMemo } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { AlertColor } from '@mui/material/Alert';
import { colors } from '../../theme/colors';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
interface SnackbarProps {
  description: string;
  onClose: () => void;
  severity: AlertColor;
  open: boolean;
  autoHideDuration?: number;
  margin?: string;
  vertical?: 'top' | 'bottom';
  horizontal?: 'center' | 'left' | 'right';
}

const SnackbarComponent: FC<SnackbarProps> = ({
  open,
  description,
  onClose,
  autoHideDuration,
  margin,
  vertical = 'top',
  horizontal = 'center',
  severity
}) => {
  const theme = useMemo(() => createTheme(), []);
  let AlertColors;

  switch (severity) {
    case 'success':
      AlertColors = {
        backgroundColor: colors.green700,
        color: colors.white
      };
      severity = 'success';
      break;
    case 'error':
      AlertColors = {
        backgroundColor: colors.red600,
        color: colors.white
      };
      severity = 'error';
      break;
    case 'warning':
      AlertColors = {
        backgroundColor: colors.yellow500,
        color: colors.black
      };
      severity = 'warning';
      break;
    default:
      AlertColors = {
        backgroundColor: colors.gray300,
        color: colors.black
      };
      severity = 'info';
      break;
  }

  return (
    <ThemeProvider theme={theme}>
      <Box>
        <StyledSnackBar
          open={open}
          anchorOrigin={{ vertical: vertical, horizontal: horizontal }}
          onClose={onClose}
          autoHideDuration={autoHideDuration ? autoHideDuration : 3000}
          style={{
            margin: margin ? margin : '0',
          }}
        >
          {severity === 'info' ? (
            <StyledAlert
              style={{
                backgroundColor: AlertColors?.backgroundColor,
                color: AlertColors?.color
              }}
              severity={severity}
              onClose={onClose}
              icon={false}
            >
              {description}
            </StyledAlert>
          ) : (
            <StyledAlert
              style={{
                backgroundColor: AlertColors?.backgroundColor,
                color: AlertColors?.color
              }}
              iconMapping={{
                success: <SuccessIcon />,
                warning: <WarningIcon />,
                error: <AlertIcon />
              }}
              severity={severity}
              onClose={onClose}
            >
              {description}
            </StyledAlert>
          )}
        </StyledSnackBar>
      </Box>
    </ThemeProvider>
  );
};

export default SnackbarComponent;

const StyledSnackBar = styled(Snackbar)`
  box-shadow: 0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px 0px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  overflow: hidden;
`;

const StyledAlert = styled(Alert)`
  padding: 8px 16px;
  width: 100%; /* Replace with Text/MD */
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0;
`;

const SuccessIcon = styled(TaskAltRoundedIcon)`
  fill: ${colors.white};
`;

const WarningIcon = styled(WarningAmberRoundedIcon)`
  fill: ${colors.black};
`;

const AlertIcon = styled(ErrorOutlineRoundedIcon)`
  fill: ${colors.white};
`;
