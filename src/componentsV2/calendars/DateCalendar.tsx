import React, { Dispatch, FC, SetStateAction } from 'react';
import { DateCalendar as MUICalendar } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import OutlineButton from '../buttons/OutlineButton';
import { Dayjs } from 'dayjs';
import { colorTokens } from '../../theme/color-tokens';
interface DateCalendarProps {
  name: string;
  value?: Dayjs | null | undefined;
  open: boolean;
  toggleOpen?: Dispatch<SetStateAction<{ open: boolean; name: string }>>;
  onChange?: (e: Dayjs | undefined, name: string) => void;
  minDate?: Dayjs | undefined;
}

const DateCalendar: FC<DateCalendarProps> = ({ name, value, open, toggleOpen, onChange, minDate }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      {open && (
        <Backdrop
          onClick={() =>
            toggleOpen?.((prev) => {
              return {
                open: !prev.open,
                name: name
              };
            })
          }
        >
          <CalendarContainer
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <Calendar disableFuture value={value} minDate={minDate} onChange={(e) => onChange?.(e, name)} />
            <Box display="flex" justifyContent="flex-end" p="16px 24px 16px 0">
              <OutlineButton
                onClick={() =>
                  toggleOpen?.({
                    open: false,
                    name: name
                  })
                }
              >
                Done
              </OutlineButton>
            </Box>
          </CalendarContainer>
        </Backdrop>
      )}
    </LocalizationProvider>
  );
};

export default DateCalendar;

const CalendarContainer = styled(Box)(() => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '#fff',
  borderRadius: '8px',
  zIndex: 5000
}));

const Calendar = styled(MUICalendar)(() => ({
  height: '320px',
  '& .MuiDateCalendar-root': {},
  '& .MuiPickersCalendarHeader-label': {
    fontFamily: 'Inter'
  },
  '& .MuiPickersDay-root[aria-selected=true]': {
    backgroundColor: `${colorTokens.textPrimary} !important`
  },
  zIndex: '6000'
}));

const Backdrop = styled(Box)(() => ({
  height: '100vh',
  position: 'fixed',
  top: '0',
  left: '0',
  width: '100vw',
  backgroundColor: 'rgba(0,0,0,0.5)',
  zIndex: '5000'
}));
