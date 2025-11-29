import React from 'react';
import { Box } from '@jatango/design';
import { ShopAdminLayout } from '@/layouts';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';

const SettingsGeneralPage: Page = () => {
  return <Box>General</Box>;
};

SettingsGeneralPage.layout = ShopAdminLayout;

export default SettingsGeneralPage;

export const getServerSideProps = withShopAdminLayout();
