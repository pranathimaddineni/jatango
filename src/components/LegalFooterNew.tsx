import { Box, Stack, styled } from '@mui/material';
import React from 'react';
import { Paragraph } from '../theme/text-variants';
import Link from 'next/link';
import { colors } from '../theme/colors';
import Logo from '@/img/logo.svg';

const LegalFooterNew = () => {
  return (
    <Container>
      <LogoContainer>
        <Logo height="40px" />
      </LogoContainer>
      <Stack direction="row" columnGap="16px" justifyContent="center">
        <Link href="/legal/privacy">
          <Paragraph size="xs">Privacy Policy</Paragraph>
        </Link>
        <Link href="/legal/terms">
          <Paragraph size="xs">Terms of Service</Paragraph>
        </Link>
      </Stack>
      <Paragraph size="md" color={colors.gray700}>
        © 2024 Jatango, LLC.
      </Paragraph>
    </Container>
  );
};

export default LegalFooterNew;

const Container = styled(Box)`
  width: 100%;
  display: flex;
  box-sizing: border-box;
  justify-content: space-between;
  align-items: center;
  padding: 16px 80px;
  text-align: center;
  margin-top: 48px;
  background-color: #fff;
  a {
    text-decoration: none;
  }

  @media (max-width: 1030px) {
    position: static;
    display: grid;
    justify-content: center;
    row-gap: 24px;
    margin-top: 24px;
      padding: 16px;
  } ;
`;

const LogoContainer = styled(Box)`
  @media (max-width: 1030px) {
    display: none;
  } ;
`;