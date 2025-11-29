import React, { FC, useMemo } from 'react';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import ArrowBack from '@mui/icons-material/ArrowBack';
import { colors } from '../theme/colors';
import { shadows } from '../theme/shadows';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';

interface SubPageLayoutProps {
  backUrl?: string;
  title?: string;
  containerPadding?: string;
  endIcon?: any;
}

const SubPageLayout: FC<SubPageLayoutProps> = ({ children, title, backUrl, containerPadding, endIcon }) => {
  const theme = useMemo(() => createTheme(), []);
  const { push } = useRouter();
  const router = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <StyledHeader position="fixed">
          <StyledToolbar>
            <IconButton
              edge="start"
              onClick={() => {
                backUrl ? push(backUrl) : router.back();
              }}
            >
              <BackIcon />
            </IconButton>
            <HeaderTitle color="black">{title && title}</HeaderTitle>
            <IconButton edge="end">{endIcon}</IconButton>
          </StyledToolbar>
        </StyledHeader>
        <StyledContainer padding={containerPadding} disableGutters>
          {children}
        </StyledContainer>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default SubPageLayout;

const StyledHeader = styled(AppBar)`
  background-color: #fff;
  ${shadows.shadow3};
`;

const StyledToolbar = styled(Toolbar)`
  justify-content: space-between;
`;

const BackIcon = styled(ArrowBack)`
  fill: ${colors.gray800};
`;

const HeaderTitle = styled(Typography)`
  font-family: Poppins;
  font-weight: 600;
  font-size: 16px;
`;

const StyledContainer = styled(Container)<{ padding?: string }>`
  box-sizing: border-box;
  height: 56px;
  padding: ${({ padding }) => (padding ? padding : '80px 16px 16px 16px')};
`;
