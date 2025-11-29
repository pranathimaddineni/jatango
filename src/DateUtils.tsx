import { format } from 'date-fns';
export const formatDate = (date: Date): string => {
  let day: number = date.getDate();
  let month: number = date.getMonth() + 1;
  let year: number = date.getFullYear();
  const formattedDay: string = day < 10 ? '0' + day : day.toString();
  const formattedYear: string = year.toString().slice(-2);
  return `${month}/${formattedDay}/${formattedYear}`;
};

const YearFirstFormatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); 
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDateToLongString = (dateString: string) => {
  const [year, month, day] = dateString.split('-');
  const monthNames = [
    'Unknown', 
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];

  const formattedDate = `${monthNames[parseInt(month)]} ${parseInt(day)}, ${year}`;
  return formattedDate;
};

export const getCurrentMonthDates = (): { start: string; end: string } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { start: YearFirstFormatDate(start), end: YearFirstFormatDate(end) };
};

export const getLastMonthDates = (): { start: string; end: string } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const end = new Date(now.getFullYear(), now.getMonth(), 0);
  return { start: YearFirstFormatDate(start), end: YearFirstFormatDate(end) };
};

export const getYearToDateDates = (): { start: string; end: string } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const end = new Date();
  return { start: YearFirstFormatDate(start), end: YearFirstFormatDate(end) };
};

export const getDates = (): { today: string; sevenDaysAgo: string } => {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  return {
    today: YearFirstFormatDate(today),
    sevenDaysAgo: YearFirstFormatDate(sevenDaysAgo)
  };
};

export const getCurrentDate = (): string => {
  return format(new Date(), 'MM-dd-yyyy');
};
