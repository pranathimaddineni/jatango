import Box from '@mui/material/Box';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import React, { FC, useMemo } from 'react';
import Logo from '../../img/logo.svg';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Link from 'next/link';
import { colors } from '../../theme/colors';

interface HomeFooterProps {}

const HomeFooter: FC<HomeFooterProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box
        maxWidth={'1440px'}
        display={'flex'}
        flexDirection={'column'}
        justifyContent={'center'}
        flex={'1'}
        margin={'0 auto'}
      >
        <Footer
          paddingTop={'52px'}
          paddingBottom={'48px'}
          paddingLeft={'82px'}
          paddingRight={'80px'}
          alignItems={'center'}
        >
          <LogoImage>
            <Logo />
          </LogoImage>
          <Box display={'flex'} gap={'16px'} justifyContent={'center'}>
            <StyledLink href="/legal/privacy">
              <Element size="xs" color={colorTokens.textSubtle}>
                Privacy Policy
              </Element>
            </StyledLink>
            <StyledLink href="/legal/terms">
              <Element size="xs" color={colorTokens.textSubtle}>
                Terms of Service
              </Element>
            </StyledLink>
          </Box>
          <TradeMark size="md" color={colors.gray700}>
            © 2024 Jatango, LLC.
          </TradeMark>
        </Footer>
        <Heading size="md" display={'none'}></Heading>
      </Box>
    </ThemeProvider>
  );
};

export default HomeFooter;

const Element = styled(Paragraph)`
  cursor: pointer;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;

const Footer = styled(Box)`
  display: flex;
  justify-content: space-between;
  @media (max-width: 820px) {
    display: inline;
  }
`;

const LogoImage = styled(Box)`
  width: 173px;
  height: 40px;
  @media (max-width: 820px) {
    width: 100%;
    height: 40px;
    margin-bottom: 32px;
    display: flex;
    justify-content: center;
  }
`;

const TradeMark = styled(Paragraph)`
  @media (max-width: 820px) {
    padding-top: 32px;
    text-align: center;
  }
`;
