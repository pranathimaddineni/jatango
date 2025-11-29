import React, { useState, FC, useEffect, SetStateAction, Dispatch } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Paragraph, Overline } from '../../../../theme/text-variants';
import Input from '../../../../componentsV2/inputs/Input';
import { formLabelTypographyProps } from './FilterMenuCard';
import { colorTokens } from '../../../../theme/color-tokens';
import { colors } from '../../../../theme/colors';
import { getCurrentMonthDates, getDates, getLastMonthDates, getYearToDateDates } from '@/DateUtils';
import { StatusFilters, TimeRangeFilters } from '@/MetaData';
import DateCalendar from '@/componentsV2/calendars/DateCalendar';
import dayjs, { Dayjs } from 'dayjs';
import { useRouter } from 'next/router';
import { OrderTabStatus } from '../../../../pages/[shopSlug]/sales';
import ContainedButton from '../../../../componentsV2/buttons/ContainedButton';
import { isEqual } from 'lodash';

interface TimeRangeSectionProps {
  status: OrderTabStatus;
  defaultValue?: string;
  setContentTopPadding?: Dispatch<SetStateAction<string>>;
  setShopOrderFilters?: (filters: any) => void;
  shopOrderFilters?: any;
  dateRange?: any;
  setDateRange?: (dates: any) => void;
}

const TimeRangeSection: FC<TimeRangeSectionProps> = ({
  status,
  setShopOrderFilters,
  setContentTopPadding,
  shopOrderFilters,
  dateRange,
  setDateRange
}) => {
  const timeRangeOptions: string[] =
    status === StatusFilters.NEW || status === StatusFilters.IN_PROGRESS
      ? [TimeRangeFilters.ALL_TIME, TimeRangeFilters.CUSTOM]
      : [
          TimeRangeFilters.LAST_7_DAYS,
          TimeRangeFilters.CURRENT_MONTH,
          TimeRangeFilters.LAST_MONTH,
          TimeRangeFilters.YEAR_TO_DATE,
          TimeRangeFilters.CUSTOM
        ];
  // Change this state to fix bug
  const { sevenDaysAgo, today } = getDates();
  const { start: currentmonthstart, end: currentmonthend } = getCurrentMonthDates();
  const { start: lastmonthstart, end: lastmonthend } = getLastMonthDates();
  const { start: yeartodatestart, end: yeartodateend } = getYearToDateDates();

  const sevendays = {
    StartDate: sevenDaysAgo,
    EndDate: today
  };
  const currentmonth = {
    StartDate: currentmonthstart,
    EndDate: currentmonthend
  };
  const lastmonth = {
    StartDate: lastmonthstart,
    EndDate: lastmonthend
  };
  const yeartodate = {
    StartDate: yeartodatestart,
    EndDate: yeartodateend
  };

  const handledates = () => {
    if (status === StatusFilters.COMPLETED && dateRange.StartDate && dateRange.EndDate) {
      if (isEqual(dateRange, sevendays)) {
        return TimeRangeFilters.LAST_7_DAYS;
      } else if (isEqual(dateRange, currentmonth)) {
        return TimeRangeFilters.CURRENT_MONTH;
      } else if (isEqual(dateRange, lastmonth)) {
        return TimeRangeFilters.LAST_MONTH;
      } else if (isEqual(dateRange, yeartodate)) {
        return TimeRangeFilters.YEAR_TO_DATE;
      } else {
        return TimeRangeFilters.CUSTOM;
      }
    }
    return null;
  };

  const [activeDateOption, setActiveDateOption] = useState<string>(timeRangeOptions[0]);
  const [openCalendar, setOpenCalendar] = useState({
    open: false,
    name: 'StartDate'
  });

  const { query, push, pathname } = useRouter();
  const { shopSlug } = query;

  const convertDayJsToString = (e: Dayjs | undefined) => {
    const d = e?.date();
    let m = e?.month();
    const y = `${e?.year().toString()[2]}${e?.year().toString()[3]}`;

    if (m !== undefined) {
      m = m + 1;
    }

    const newDate = `${m}/${d}/${y}`;
    return newDate;
  };

  const onCustomDateChange = (e: Dayjs | undefined, name: string) => {
    const newDate = convertDayJsToString(e);

    setDateRange?.((prev: any) => {
      return {
        ...prev,
        [name]: newDate
      };
    });
  };

  const mapDateRanges = (option: string) => {
    if (dateRange && setDateRange) {
      if (option === TimeRangeFilters.LAST_7_DAYS) {
        setDateRange({ StartDate: sevenDaysAgo, EndDate: today });
      } else if (option === TimeRangeFilters.CURRENT_MONTH) {
        setDateRange({ StartDate: currentmonthstart, EndDate: currentmonthend });
      } else if (option === TimeRangeFilters.LAST_MONTH) {
        setDateRange({ StartDate: lastmonthstart, EndDate: lastmonthend });
      } else if (option === TimeRangeFilters.YEAR_TO_DATE) {
        setDateRange({ StartDate: yeartodatestart, EndDate: yeartodateend });
      }
    }
  };

  const handleDateRanges = (option: string) => {
    setActiveDateOption(option);
    // push({
    //   pathname: `/${shopSlug}/orders`
    //   // query: {
    //   //   timeRange: option
    //   // }
    // });
    mapDateRanges(option);
  };

  // useEffect(() => {
  //   // Previous time range selection is loaded on component mount
  //   if (query.timeRange && typeof query.timeRange === 'string') {
  //     setActiveDateOption(query.timeRange);
  //     mapDateRanges(query.timeRange);
  //   }
  // }, []);

  useEffect(() => {
    if (activeDateOption === TimeRangeFilters.ALL_TIME) {
      setShopOrderFilters?.({ ...shopOrderFilters, StartDate: null, EndDate: null });
    } else {
      if (dateRange && shopOrderFilters && setShopOrderFilters) {
        setShopOrderFilters({ ...shopOrderFilters, StartDate: dateRange.StartDate, EndDate: dateRange.EndDate });
      }
    }
  }, [dateRange, activeDateOption]);

  return (
    <Box height="100% !important">
      <DateCalendar
        name={openCalendar.name}
        open={openCalendar.open}
        value={dayjs(dateRange[openCalendar.name])}
        minDate={openCalendar.name === 'EndDate' ? dayjs(dateRange.StartDate) : undefined}
        toggleOpen={setOpenCalendar}
        onChange={onCustomDateChange}
      />
      <Grid container>
        <Grid item xs={12}>
          <Overline
            size="md"
            color={colorTokens.textSubtle}
            fontWeight="semibold"
            letterSpacing="0.8px"
            marginBottom="8px"
          >
            TIME RANGE
          </Overline>
          <FormControl>
            <RadioGroup id="timeRange">
              <Grid container>
                {timeRangeOptions.map((option, index) => (
                  <Grid
                    key={index}
                    item
                    xs={
                      (status === StatusFilters.NEW || status === StatusFilters.IN_PROGRESS) && index === 0
                        ? 12
                        : option === 'Current Month' || option === 'Year-to-Date'
                        ? 7
                        : 5
                    }
                  >
                    <FormControlLabel
                      id={option}
                      control={<StyledRadio />}
                      name={option}
                      value={option}
                      label={option}
                      checked={option === (activeDateOption || handledates?.())}
                      componentsProps={{ typography: { ...formLabelTypographyProps } }}
                      onChange={() => handleDateRanges(option)}
                    />
                  </Grid>
                ))}
                <Grid item xs={7} alignSelf="flex-end">
                  <Stack direction="row" columnGap="8px" alignItems="center" width="100%">
                    <Box
                      onClick={() => {
                        setOpenCalendar({
                          name: 'StartDate',
                          open: true
                        });
                        // setContentTopPadding?.((prev) => `${+prev + 30}`)
                        document.body.scrollTop = 0;
                      }}
                    >
                      <Input
                        // onClick={(e) => e.preventDefault()}
                        onFocus={(e) => e.preventDefault()}
                        margin="0"
                        size="small"
                        label="Start"
                        shrinkLabel
                        disabled
                        disableInputFocus
                        // disabled={activeDateOption !== TimeRangeFilters.CUSTOM}
                        value={dateRange.StartDate}
                      />
                    </Box>
                    <Paragraph size="md" color="#000">
                      to
                    </Paragraph>
                    <Box
                      onClick={() => {
                        setOpenCalendar({
                          name: 'EndDate',
                          open: true
                        });
                        // setContentTopPadding?.((prev) => `${+prev + 30}`)
                        document.body.scrollTop = 0;
                      }}
                    >
                      <Input
                        onClick={(e) => e.preventDefault()}
                        onFocus={(e) => e.preventDefault()}
                        margin="0"
                        size="small"
                        label="End"
                        shrinkLabel
                        disableInputFocus
                        disabled
                        value={dateRange.EndDate}
                      />
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </RadioGroup>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TimeRangeSection;

const StyledRadio = styled(Radio)(() => ({
  color: `${colors.gray300} !important`,
  '&.Mui-checked': {
    color: `${colorTokens.textPrimary} !important`
  }
}));
