import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import BannerImage from '../../img/homebanner.webp';
import Image from 'next/image';
import { useAuth } from '../../lib';

interface HomeHeaderProps {}

const HomeHeader: FC<HomeHeaderProps> = () => {
  const { signup } = useAuth();

  return (
    <Background>
      <Content>
        <Header>
          <MobileSection>
            <Banner src={BannerImage} alt="bannerimage" />
          </MobileSection>
          <LeftSection>
            <Title size="3xl" fontWeight={'bold'}>
              Turn Live Selling into your top revenue stream
            </Title>
            <Paragraph size="xl" color={colorTokens.textDefault} fontWeight={'bold'} marginTop={'16px'} width={'90%'}>
              Join Jatango’s community!{' '}
            </Paragraph>
            <Paragraph size="xl" color={colorTokens.textSubtle} marginTop={'16px'} width={'90%'}>
              No matter what you’re selling, Jatango offers an end-to-end solution to manage your entire business from
              the palm of your hand.
            </Paragraph>
            <JoinTheTeam marginTop={'40px'} paddingBottom={'96px'}>
              <ContainedButton
                size="large"
                padding={'0 42px'}
                onClick={() => signup(null, `${window.location.href}signup/validate-phone?user=s`)}
              >
                Become a Seller
              </ContainedButton>
            </JoinTheTeam>
          </LeftSection>
          <RightSection>
            <Banner src={BannerImage} alt="bannerimage" />
          </RightSection>
        </Header>
      </Content>
    </Background>
  );
};

export default HomeHeader;

const Background = styled(Box)`
  background: linear-gradient(180deg, #fff 0%, #eae4fa 100%);
  width: 100%;
  display: flex;
  justify-content: center;
`;

const Content = styled(Box)`
  max-width: 1440px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Header = styled(Box)`
  padding-left: 80px;
  padding-right: 80px;
  display: flex;
  gap: 112px;
  margin: 0 auto;
  @media (max-width: 1030px) {
    display: inline;
    padding-left: 24px;
    padding-right: 24px;
    padding-top: 45px;
  }
`;

const Title = styled(Heading)`
  background: linear-gradient(180deg, #5a37bc 0%, #382276 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding-top: 96px;
  @media (max-width: 1030px) {
    font-size: 42px;
    padding-top: 24px;
    font-weight: 600;
  }
`;

const Banner = styled(Image)`
  max-width: 100%;
  height: auto;
`;

const LeftSection = styled(Box)`
  width: 50%;
  @media (max-width: 1030px) {
    width: 100%;
  }
`;

const JoinTheTeam = styled(Box)`
  @media (max-width: 820px) {
    display: flex;
    justify-content: center;
  }
`;

const RightSection = styled(Box)`
  padding-top: 60px;
  padding-bottom: 60px;
  width: 45%;
  @media (max-width: 1030px) {
    display: none;
  }
`;

const MobileSection = styled(Box)`
  display: none;
  @media (max-width: 1030px) {
    display: inline;
    width: 100%;
  }
`;
