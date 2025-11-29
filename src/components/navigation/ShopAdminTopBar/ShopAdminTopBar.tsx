import React, { FC } from 'react';
import { useViewer } from '@/api';
import { useRouter } from 'next/router';
import ShopAdminTopBarButtons from './components/ShopAdminTopBarButtons';
import TopBar, { TopBarProps } from '../TopBar';
import { Button } from '@jatango/design';

export type ShopAdminTopBarProps = TopBarProps & {
  onSearch?: () => void;
  onScan?: () => void;
};

const ShopAdminTopBar: FC<ShopAdminTopBarProps> = ({ onSearch, onScan, ...props }) => {
  const { viewer, loading } = useViewer();
  const { push } = useRouter();

  return (
    <TopBar
      buttonRight={
        <Button
          variant="outline"
          colorScheme="primary"
          width="inherit"
          buttonSize="sm"
          isLoading={loading}
          onPress={() => push('/account')}
        >
          My Account
        </Button>
      }
      {...props}
    ></TopBar>
  );
};

export default ShopAdminTopBar;
