import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import React, { FC, ReactElement, useMemo } from 'react';
import { colors } from '../theme/colors';
import RoutingLoaderLayout from './RoutingLoaderLayout';

export type NewOrderLayoutProps = {
  title?: string;
  lockBodyScroll?: boolean;
  buttonRight?: ReactElement;
  onClose?: () => void;
  isMenuEnabled?: boolean;
  handleMenu?: () => void;
  Icon?: ReactElement;
  contentBackgroundColor?: string;
  RightIcon?: ReactElement;
};

const NewOrderLayout: FC<NewOrderLayoutProps> = ({
  children,
  title,
  onClose,
  isMenuEnabled,
  handleMenu,
  Icon,
  contentBackgroundColor = colors.gray50,
  RightIcon
}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <StyledHeader>
          <CustomToolBar>
            <IconButton edge="start" aria-label="back" onClick={onClose}>
              {Icon}
            </IconButton>
            <Typography variant="h6" color="black">
              {title}
            </Typography>
            <Box width={'20px'}>
              {isMenuEnabled && (
                <IconButton edge="start" aria-label="menu" onClick={handleMenu}>
                  <MoreHorizIcon />
                </IconButton>
              )}
              {RightIcon && (
                <IconButton edge="start" aria-label="menu" onClick={handleMenu}>
                  {RightIcon}
                </IconButton>
              )}
            </Box>
          </CustomToolBar>
        </StyledHeader>
        <ContentBox contentBackgroundColor={contentBackgroundColor}>{children}</ContentBox>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default NewOrderLayout;

const StyledHeader = styled(AppBar)`
  background-color: #fff;
  box-shadow: ${colors.gray600};
  height: 56px;
`;
const CustomToolBar = styled(Toolbar)`
  justify-content: space-between;
`;

const ContentBox = styled(Box)<{ contentBackgroundColor: string }>`
  background-color: ${({ contentBackgroundColor }) => contentBackgroundColor};
  padding-top: 56px;
  min-height: calc(100vh - 56px);
`;