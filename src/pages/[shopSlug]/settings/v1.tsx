import React from 'react';
import Link from 'next/link';
import { Box, Heading, HeadingProps, Paragraph, ParagraphProps, VStack, css, styled } from '@jatango/design';
import { useRouter } from 'next/router';
import { ShopAdminLayout } from '@/layouts';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';

const PageTitle = styled((props: HeadingProps) => <Heading level={5} {...props} />)(
  css({
    fontWeight: '600',
    fontSize: '1.5rem',
    lineHeight: '1.75rem',
  })
);

const SettingsLink = styled((props: ParagraphProps) => <Paragraph {...props} />)(
  css({
    fontWeight: '500',
    fontSize: '1.125rem',
    paddingTop: '0.875rem',
    paddingBottom: '0.875rem',
    borderBottom: '1px solid #E1E3F4;',
  })
);

const SettingsPage: Page = () => {
  const { query } = useRouter();
  const baseShopPath = `/${query.shopSlug}`;

  // Define the links in an array
  const links = [
    { href: `${baseShopPath}/settings/general`, label: 'General Settings' },
    { href: `${baseShopPath}/settings/payments`, label: 'Payments' },
    { href: '#', label: 'Shipping' },
    { href: '#', label: 'Taxes' },
    { href: '#', label: 'Shows' },
    { href: '#', label: 'Notifications' },
    { href: '#', label: 'My Account' },
    { href: '/api/auth/logout', label: 'Logout' },
  ];

  return (
    <>
      <Box>
        <VStack alignItems="center" p="1rem">
          <PageTitle>Shop Settings</PageTitle>
          {links.map((link, index) => (
            <Link key={index} href={link.href}>
              <SettingsLink>{link.label}</SettingsLink>
            </Link>
          ))}
        </VStack>
      </Box>
    </>
  );
};

SettingsPage.layout = ShopAdminLayout;

export default SettingsPage;

export const getServerSideProps = withShopAdminLayout();
