import React, { FC } from 'react';
import { Button } from '@jatango/design';
import TopBar, { TopBarProps } from './TopBar';
import { useAuth } from '@/lib';

export type AccountTopBarProps = TopBarProps;

const AccountTopBar: FC<AccountTopBarProps> = (props) => {
  const { logout } = useAuth();

  return (
    <TopBar
      buttonRight={
        <Button variant="outline" colorScheme="primary" width="inherit" buttonSize="sm" onPress={logout}>
          Logout
        </Button>
      }
      {...props}
    />
  );
};

export default AccountTopBar;
