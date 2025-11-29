import React, { FC } from 'react';
import Snackbar from '@mui/material/Snackbar'; // 'Snackbar' is a default import
import Alert, { AlertColor } from '@mui/material/Alert'; // 'styled', 'Alert', and 'AlertColor' are named imports
import { styled } from '@mui/material/styles';

interface AlertSnackBarProps {
  description: string;
  onClose: () => void;
  severity: AlertColor;
  open: boolean;
  autoHideDuration: number;
  vertical?: 'top' | 'bottom';
  horizontal?: 'center' | 'left' | 'right';
}

const AlertSnackBar: FC<AlertSnackBarProps> = ({
  description,
  onClose,
  severity,
  open,
  vertical = 'top',
  horizontal = 'center',
  autoHideDuration
}) => {
  return (
    <Notify
      open={open}
      autoHideDuration={autoHideDuration}
      anchorOrigin={{ vertical: vertical, horizontal: horizontal }}
    >
      <Alert severity={severity} onClose={onClose} className="full-width-alert">
        {description}
      </Alert>
    </Notify>
  );
};

export default AlertSnackBar;

const Notify = styled(Snackbar)`
  margin-top: 60px;
  .full-width-alert {
    width: 100%;
  }
`;
