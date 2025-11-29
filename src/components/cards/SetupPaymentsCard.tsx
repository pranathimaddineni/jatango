import React, { FC } from 'react';
import { Flex, Paragraph, Body1, FlexProps, HStack, VStack, Button } from '@jatango/design';
import { Payment } from '@jatango/icons';
import { useTranslation } from 'next-i18next';

export type SetupPaymentsCardProps = FlexProps & {
  onSetup?: () => void;
};

const SetupPaymentsCard: FC<SetupPaymentsCardProps> = ({ onSetup, ...props }) => {
  const { t } = useTranslation('cards');
  return (
    <Flex
      bg="white"
      maxWidth="21rem"
      flexDirection="column"
      alignItems="left"
      padding="1rem"
      border="1px"
      borderColor="gray.300"
      borderRadius="md"
      id="features"
      {...props}
    >
      <VStack>
        <HStack alignItems="center">
          <Payment color="primary.500" size="2rem" />
          <Paragraph bold>{t('setupPayments.title')}</Paragraph>
        </HStack>
        <Body1 color="gray.800" mb="1rem">
          {t('setupPayments.description')}
        </Body1>
        <Button variant="solid" colorScheme="primary" onPress={onSetup}>
          Setup payments
        </Button>
      </VStack>
    </Flex>
  );
};

export default SetupPaymentsCard;
