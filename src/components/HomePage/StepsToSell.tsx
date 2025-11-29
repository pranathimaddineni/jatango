import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';

import React, { FC } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Decorator1 from '../../img/decorator1.svg';
import Step1 from '../../img/step1.webp';
import Step2 from '../../img/step2.webp';
import Step3 from '../../img/step3.webp';
import Step4 from '../../img/step4.webp';
import Image from 'next/image';

interface StepsToSellProps {}
const StepsToSell: FC<StepsToSellProps> = ({}) => {
  const StepsComponent = () => {
    return (
      <Grid container justifyContent="center" marginTop={'48px'}>
        <Section xs={12} sm={4} md={3} display="flex" flexDirection="column" alignItems="center">
          <Steps src={Step1} alt="step1" />
          <Box display="flex" justifyContent="center" gap="8px" marginTop="16px" marginLeft={'32px'}>
            <StepNumber size="2xl" component="span" gradient="linear-gradient(180deg, #D21FFF 0%, #9300B8 100%)">
              1.
            </StepNumber>
            <Box marginLeft="8px">
              <Paragraph size="2xl" fontWeight="bold" marginBottom={'8px'}>
                Sign Up for Free
              </Paragraph>
              <Paragraph size="md" color={colorTokens.textSubtle} marginTop="4px">
                Create your account and tell us about your shop and what you'll be selling.
              </Paragraph>
            </Box>
          </Box>
        </Section>

        <Section xs={12} sm={6} md={3} display="flex" flexDirection="column" alignItems="center">
          <Steps src={Step2} alt="step2" />
          <Box display="flex" justifyContent="center" gap="8px" marginTop="16px" marginLeft={'32px'}>
            <StepNumber size="2xl" component="span" gradient="linear-gradient(180deg, #1FBCFF 0%, #0081B8 100%)">
              2.
            </StepNumber>
            <Box marginLeft="8px">
              <Paragraph size="2xl" fontWeight="bold">
                Upload Products
              </Paragraph>
              <Paragraph size="md" color={colorTokens.textSubtle} marginTop="4px">
                Add your inventory to Jatango using our speedy upload system.
              </Paragraph>
            </Box>
          </Box>
        </Section>

        <Section xs={12} sm={6} md={3} display="flex" flexDirection="column" alignItems="center">
          <Steps src={Step3} alt="step3" />

          <Box display="flex" justifyContent="center" gap="8px" marginTop="16px" marginLeft={'32px'}>
            <StepNumber size="2xl" component="span" gradient="linear-gradient(180deg, #6BD425 0%, #468B18 100%)">
              3.
            </StepNumber>
            <Box marginLeft="8px">
              <Paragraph size="2xl" fontWeight="bold">
                Go Live
              </Paragraph>
              <Paragraph size="md" color={colorTokens.textSubtle} marginTop="4px">
                Create a show link and pin it to your live show on Facebook, tapping into your social media community.
              </Paragraph>
            </Box>
          </Box>
        </Section>

        <Section xs={12} sm={6} md={3} display="flex" flexDirection="column" alignItems="center">
          <Steps src={Step4} alt="step4" />
          <Box display="flex" justifyContent="center" gap="8px" marginTop="10px" marginLeft={'32px'}>
            <StepNumber size="2xl" component="span" gradient="linear-gradient(180deg, #FFC542 0%, #CC9C00 100%)">
              4.
            </StepNumber>
            <Box marginLeft="8px">
              <Paragraph size="2xl" fontWeight="bold">
                Show products
              </Paragraph>
              <Paragraph size="md" color={colorTokens.textSubtle} marginTop="4px">
                When a viewer clicks the pinned link, the screen will split displaying your products for purchase.
              </Paragraph>
            </Box>
          </Box>
        </Section>
      </Grid>
    );
  };
  return (
    <Box
      maxWidth={'1440px'}
      display={'flex'}
      flexDirection={'column'}
      justifyContent={'center'}
      flex={'1'}
      margin={'0 auto'}
    >
      <Body>
        <Box display={'flex'} justifyContent={'center'}>
          <Title size="3xl" fontWeight={'bold'} color={colorTokens.textSubtle} textAlign={'center'} width={'82%'}>
            Currently, Jatango allows you to sell your own products by going live on your social media.
          </Title>
        </Box>
        <SubTitle
          size="2xl"
          fontWeight={'regular'}
          color={colorTokens.textPrimary}
          textAlign={'center'}
          marginTop={'12px'}
        >
          As easy as{' '}
          <StepNumber size="2xl" component={'span'} gradient={'linear-gradient(180deg, #D21FFF 0%, #9300B8 100%)'}>
            1
          </StepNumber>
          ,{' '}
          <StepNumber size="2xl" component={'span'} gradient={'linear-gradient(180deg, #1FBCFF 0%, #0081B8 100%)'}>
            2
          </StepNumber>
          ,{' '}
          <StepNumber size="2xl" component={'span'} gradient={'linear-gradient(180deg, #6BD425 0%, #468B18 100%)'}>
            3
          </StepNumber>
          ,{' '}
          <StepNumber size="2xl" component={'span'} gradient={'linear-gradient(180deg, #FFC542 0%, #CC9C00 100%)'}>
            4
          </StepNumber>{' '}
          and it’s free! <Spark />
        </SubTitle>
        <StepsComponent />
      </Body>
    </Box>
  );
};

export default StepsToSell;

const StepNumber = styled(Heading)<{ gradient: string }>(({ gradient }) => ({
  background: gradient,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
}));

const Spark = styled(Decorator1)({
  position: 'relative',
  width: '101px',
  height: '89px',
  marginBottom: '-60px',
  marginLeft: '-45px'
});

const Steps = styled(Image)({
  height: 'auto',
  width: '100%'
});

const Title = styled(Paragraph)`
  width: 82%;
  @media (max-width: 820px) {
    font-size: 20px;
    width: 90%;
    margin-bottom: 12px;
  }
`;

const Body = styled(Box)`
  padding: 80px;
  @media (max-width: 820px) {
    padding-top: 64px;
    padding-left: 24px;
    padding-right: 24px;
  }
`;

const Section = styled(Grid)`
  @media (max-width: 820px) {
    margin-bottom: 24px;
  }
`;

const SubTitle = styled(Heading)`
  padding-left: 30px;
  @media (max-width: 820px) {
    margin-bottom: 24px;
    padding-left: 0px;
  }
`;
