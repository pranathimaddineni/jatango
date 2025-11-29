import { withShopAdminLayout } from '@/ssr/withShopAdminLayout';

export function withCreateShow() {
  return withShopAdminLayout({
    translations: ['shows']
  });
}
