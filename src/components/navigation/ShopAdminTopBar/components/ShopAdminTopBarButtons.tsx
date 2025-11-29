import React, { FC } from 'react';
import { HStack, FlexProps } from '@jatango/design';
import { UserFragment } from '@/api';

export type ShopAdminTopBarButtonsProps = FlexProps & {
  onScan?: () => void;
  onSearch?: () => void;
  onAccount?: () => void;
  loading?: boolean;
  viewer?: UserFragment | null;
};

const ShopAdminTopBarButtons: FC<ShopAdminTopBarButtonsProps> = ({ onAccount, loading }) => {
  return (
    <HStack justifyContent="flex-end" flex="1" spacing="0.25rem">
      {/*<TopBarButton aria-label={t('actions.search')} onPress={onSearch}>*/}
      {/*  <Search color="gray.700" />*/}
      {/*</TopBarButton>*/}
      {/*<TopBarButton aria-label={t('actions.scan')} onPress={onScan}>*/}
      {/*  <Scan color="gray.700" />*/}
      {/*</TopBarButton>*/}
    </HStack>
  );
};

export default ShopAdminTopBarButtons;
