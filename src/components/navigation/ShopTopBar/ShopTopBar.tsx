import React, { FC } from 'react';
import { useRouter } from 'next/router';
import TopBar, { TopBarProps } from '@/components/navigation/TopBar';
import { useAuth } from '@/lib';
import { Button } from '@jatango/design';

export type ShopTopBarProps = TopBarProps;

const ShopTopBar: FC<ShopTopBarProps> = (props) => {
  const { login, isLoggedIn } = useAuth();
  const { push, asPath } = useRouter();
  
  return (
    <TopBar
    buttonRight={
      props.hide ? <></> : (
        isLoggedIn ? (
          <Button colorScheme="primary" buttonSize="sm" variant="outline" onPress={() => push('/account')}>
            My Account
          </Button>
        ) : (
          <Button colorScheme="primary" buttonSize="sm" variant="solid" onPress={() => login(asPath)}>
            Sign in
          </Button>
        )
      )
    }
      {...props}
    />
  );
};

export default ShopTopBar;
