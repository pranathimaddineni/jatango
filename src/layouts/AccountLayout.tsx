import React, { FC } from 'react';
import { Box } from '@jatango/design';
import AccountTopBar from '@/components/navigation/AccountTopBar';
import AccountBottomBar from '@/components/navigation/AccountBottomBar';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';

export type AccountLayoutProps = {};

export const AccountLayout: FC<AccountLayoutProps> = ({ children }) => {
  return (
    <RoutingLoaderLayout>
      <AccountTopBar />
      <Box as="main" minHeight="calc(100vh - 7rem)" py="3.5rem" bg="gray.50">
        {children}
      </Box>
      <AccountBottomBar />
    </RoutingLoaderLayout>
  );
};
