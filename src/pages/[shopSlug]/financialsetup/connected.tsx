import React, { useEffect, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useRouter } from 'next/router';
import SitTight from '../../../components/shops/SitTight';

const Connected = () => {
  const { push, query } = useRouter();
  const theme = useMemo(() => createTheme(), []);

  useEffect(() => {
    setTimeout(() => {
      push(`/${query.shopSlug}/sellerprofile`);
    }, 2000);
  });
  return (
    <ThemeProvider theme={theme}>
      <SitTight />
    </ThemeProvider>
  );
};

export default Connected;
