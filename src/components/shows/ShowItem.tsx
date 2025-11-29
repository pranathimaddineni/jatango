import React, { FC } from 'react';
import { Body1, Caption2, Flex, FlexProps, Heading6, Overline, Paragraph, VStack } from '@jatango/design';
import { ShowFragment } from '@/api';
import { format } from 'date-fns';

export type ShowItemProps = FlexProps & {
  show: ShowFragment;
};

const ShowItem: FC<ShowItemProps> = ({ show, ...props }) => {
  return (
    <VStack
      py="0.5rem"
      px="1rem"
      height="5rem"
      minWidth="20rem"
      borderRadius="md"
      bg="white"
      mr={'16px'}
      boxShadow="sm"
      cursor="pointer"
      justifyContent="center"
      spacing="0.4rem"
      {...props}
    >
      <Paragraph bold whiteSpace="nowrap" textOverflow="ellipsis">
        {show.name}
      </Paragraph>
      <Body1>{show.slug}</Body1>
      <Caption2>{format(new Date(show.createdAt), 'MM/dd/yyyy h:mm a')}</Caption2>
      <Flex position="fixed" right="1rem">
        <VStack spacing="0.5rem" px="1rem" py="1rem">
          {show?.affiliateShop && (
            <Body1 ml="auto" bold color={show?.inviteAccepted ? 'green.500' : 'primary.500'}>
              {show?.inviteAccepted ? 'Invite Accepted' : 'Invite Pending'}
            </Body1>
          )}
          <VStack spacing="0" alignItems="flex-end" ml="0.5rem">
            <Overline variant="sm">Total</Overline>
            <Heading6>${show?.totalSales?.amount}</Heading6>
          </VStack>
        </VStack>
      </Flex>
    </VStack>
  );
};

export default ShowItem;
