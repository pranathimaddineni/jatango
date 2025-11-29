import React, { FC, ReactElement } from 'react';
import { Button, css, flex, Flex, FlexProps, HStack, Paragraph, styled } from '@jatango/design';
import Logo from '../../../../img/logo.svg';
import { ChevronLeft, Close } from '@jatango/icons';
import { TopBarBaseProps } from '../TopBar';
import { TopBarButton } from '@/components/navigation/TopBar';

const MobileTopBarBase = styled((props: FlexProps) => <Flex as="nav" {...props} />)(
  css({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '3.5rem',
    boxShadow: '0px 0px 16px rgba(17, 17, 17, 0.1)',
    bg: 'white',
    alignItems: 'center',
    zIndex: 100
  }),
  flex
);

export type MobileTopBarProps = FlexProps &
  TopBarBaseProps & {
    buttonRight?: ReactElement;
  };

export const MobileTopBar: FC<MobileTopBarProps> = ({
  children,
  hasPrevious,
  onBack,
  previousTitle,
  title,
  buttonRight,
  ...props
}) => (
  <MobileTopBarBase pl={previousTitle ? '0rem' : '0.5rem'} pr={Boolean(buttonRight) ? '0.5rem' : '2rem'} {...props}>
    {hasPrevious ? (
      previousTitle ? (
        <Button
          ml="calc(env(safe-area-inset-left) + 0.25rem)"
          buttonSize="lg"
          variant="text"
          colorScheme="primary"
          px="0.5rem"
          height="3rem"
          iconLeft={<ChevronLeft colorScheme="primary" />}
          onPress={onBack}
        >
          {previousTitle ?? 'Back'}
        </Button>
      ) : (
        <TopBarButton flexShrink={0} onPress={onBack}>
          <Close color="gray.600" />
        </TopBarButton>
      )
    ) : (
      <Flex flex="1" mt="0.3rem" alignItems="center" ml="1rem">
        <Logo height="2rem" />
      </Flex>
    )}
    <Flex position="absolute" left="8rem" right="8rem" width="calc(100% - 16rem)" alignItems="center">
      <Paragraph bold mx="auto" flex="1" textAlign="center">
        {title}
      </Paragraph>
      <HStack alignItems="center" justifyContent="flex-end" spacing="0.25rem">
        {children}
      </HStack>
    </Flex>
    {buttonRight && <Flex marginLeft="auto">{buttonRight}</Flex>}
  </MobileTopBarBase>
);

export default MobileTopBar;
