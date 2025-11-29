import { Box } from '@mui/material';
import React, { FC } from 'react';
import OurStoryBackground from '../../img/ourstorybackground.png';
import { styled } from '@mui/system';
import { Heading, Paragraph } from '../../theme/text-variants';
import OutlineButton from '../../componentsV2/buttons/OutlineButton';

interface OurStoryProps {}

const OurStory: FC<OurStoryProps> = ({}) => {
  return (
    <Background>
      <Content>
        <Heading size="2xl" fontWeight={'bold'} textAlign={'center'} paddingTop={'80px'}>
          Our Story
        </Heading>
        <Body gap={'48px'}>
          <MobileBox borderRadius={'16px'}></MobileBox>
          <Story>
            <Paragraph size="lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam lacinia tincidunt nisl, vel rutrum dui
              bibendum at. Nulla tristique euismod risus, eget facilisis ligula commodo vehicula. Aenean at ante tellus.
              Nunc eu elit risus. Fusce et quam gravida, sagittis orci a, venenatis odio. Duis euismod aliquet velit, et
              dignissim dolor. Vestibulum luctus metus a rhoncus vestibulum. Morbi et gravida erat, eget cursus purus.
              Donec commodo ullamcorper hendrerit. Nam mollis pharetra odio eu condimentum.
            </Paragraph>
            <Paragraph size="lg" marginTop={'16px'}>
              Integer hendrerit posuere ultricies. In arcu turpis, tincidunt ut eleifend ac, lacinia maximus sem. Sed
              fermentum laoreet pulvinar. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
              cubilia curae; Nulla eleifend, metus sit amet faucibus viverra, leo nisl consectetur arcu, at dictum
              tellus ipsum nec felis. Nulla sit amet gravida eros. Nullam consectetur elit et lorem.
            </Paragraph>
            <Box marginTop={'40px'} display={'flex'} justifyContent={'center'}>
              <OutlineButton size="large">Connect with us</OutlineButton>
            </Box>
          </Story>
          <DeskTopBox borderRadius={'16px'} bgcolor={'#A4A4A4'}></DeskTopBox>
        </Body>
      </Content>
    </Background>
  );
};

export default OurStory;

const Background = styled(Box)({
  backgroundImage: `url(${OurStoryBackground.src})`,
  width: '100%',
  display: 'flex',
  justifyContent: 'center'
});

const Content = styled(Box)({
  maxWidth: '1440px',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
});

const MobileBox = styled(Box)`
  display: none;
  @media (max-width: 1030px) {
    display: flex;
    width: 100%;
    height: 294px;
    background-color: #a4a4a4;
    margin-bottom: 48px;
  }
`;

const DeskTopBox = styled(Box)`
  display: inline;
  height: 500px;
  width: 600px;
  @media (max-width: 1030px) {
    display: none;
  }
`;

const Story = styled(Box)`
  width: 50%;
  @media (max-width: 1030px) {
    width: 100%;
  }
`;

const Body = styled(Box)`
  display: flex;
  margin-top: 48.5px;
  padding-left: 80px;
  padding-right: 80px;
  padding-bottom: 80px;
  @media (max-width: 1030px) {
    display: inline;
    padding-left: 24px;
    padding-right: 24px;
  }
`;
