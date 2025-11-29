import React, { FC } from 'react';
import { Box, VStack, Body, BodyProps, HeadingProps, Heading, styled, css, FlexProps } from '@jatango/design';
import Logo from '../../img/logo.svg';
import { useTranslation } from 'next-i18next';

const Title = styled((props: HeadingProps) => <Heading level={3} {...props} />)(
  css({
    fontSize: '2.25rem',
    lineHeight: '2.75rem',
    fontWeight: 'semibold',
    color: 'purple.500'
  })
);

const Subtitle = styled((props: HeadingProps) => <Body bold {...props} />)(
  css({
    color: 'gray.800'
  })
);

const Description = styled((props: BodyProps) => <Body variant={2} {...props} />)(
  css({
    color: 'gray.800'
  })
);

export type SellerWelcomeCardProps = FlexProps;

const SellerWelcomeCard: FC<SellerWelcomeCardProps> = ({ ...props }) => {
  const { t } = useTranslation('cards');
  return (
    <VStack
      border="1px"
      borderColor="gray.300"
      borderRadius="1rem"
      bg="white"
      spacing="1rem"
      alignItems="center"
      justifyContent="center"
      maxWidth="21rem"
      padding="1rem"
      {...props}
    >
      <VStack spacing="0.25rem" alignItems="flex-start" width="100%">
        <Title>{t('welcome.title')}</Title>
        <Box>
          <Logo height="2.5rem" />
        </Box>
      </VStack>
      <Subtitle>{t('welcome.subtitle')}</Subtitle>
      <Description>{t('welcome.description')}</Description>
    </VStack>
  );
};

export default SellerWelcomeCard;
