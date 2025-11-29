import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import React, { FC, ReactElement, useMemo } from 'react';
import { colors } from '../theme/colors';
import RoutingLoaderLayout from './RoutingLoaderLayout';
import { Heading } from '../theme/text-variants';

export type ProductLayoutProps = {
  title?: string;
  lockBodyScroll?: boolean;
  buttonRight?: ReactElement;
  onClose?: () => void;
  isMenuEnabled?: boolean;
  handleMenu?: () => void;
  Icon?: ReactElement;
  contentBackgroundColor?: string;
  RightIcon?: ReactElement|null;
  CustomToolBarContent?:ReactElement|null;
};

const ProductLayout: FC<ProductLayoutProps> = ({
  children,
  title,
  onClose,
  isMenuEnabled,
  handleMenu,
  Icon,
  contentBackgroundColor = colors.gray50,
  RightIcon,
  CustomToolBarContent
}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <StyledHeader>
        <CustomToolBar>
            <Box display="flex" alignItems="center" justifyContent="space-between" width="100%" height={'56px'}>
              <IconButton edge="start" aria-label="back" onClick={onClose}>
                {Icon}
              </IconButton>
              <Heading size="sm" color="black" >
                {title}
              </Heading>
              <Box width="68px">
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
            </Box>
            {!RightIcon && CustomToolBarContent && 
                CustomToolBarContent
            }
          </CustomToolBar>
        </StyledHeader>
        <ContentBox contentBackgroundColor={contentBackgroundColor} CustomToolBarContent={CustomToolBarContent?true:false}>{children}</ContentBox>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default ProductLayout;

const StyledHeader = styled(AppBar)`
  background-color: #fff;
  box-shadow: ${colors.gray600};
  height: auto;`
;

const CustomToolBar = styled(Toolbar)`
flex-direction: column;
  width: 100%;
  `;

  const ContentBox = styled(Box)<{ contentBackgroundColor: string; CustomToolBarContent: boolean }>`
  padding-top: ${({ CustomToolBarContent }) => (CustomToolBarContent ? '56px' : '0px')};
  min-height: calc(100vh - ${({ CustomToolBarContent }) => (CustomToolBarContent ? '56px' : '0px')});
`;

