import React, { FC } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import { useOverlayTriggerState } from '@react-stately/overlays';
import { Box } from '@jatango/design';
import ShopAdminBottomBar from '@/components/navigation/ShopAdminBottomBar';
import { RemoveScroll } from 'react-remove-scroll';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';
import TopBar from '../componentsV2/homepage/TopBar';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Icons
import HomeOutlinedIcon from '@/img/home-outlined.svg';
import HomeFilledIcon from '@/img/home-filled.svg';
import ShowsOutlinedIcon from '@/img/shows-outlined.svg';
import ShowsFilledIcon from '@/img/shows-filled.svg';
import OrdersOutlinedIcon from '@/img/shop-outlined.svg';
import OrdersFilledIcon from '@/img/orders-filled.svg';
import ProductsOutlinedIcon from '@/img/products-outlined.svg';
import ProductsFilledIcon from '@/img/products-filled.svg';
import Stack from '@mui/material/Stack';

const ScannerSheet = dynamic(() => import('../components/ScannerSheet'), { ssr: false });

export type ShopAdminLayoutProps = {
  lockBodyScroll?: boolean;
  disableRoutingLoader?: boolean;
};

const theme = createTheme({});

export const ShopAdminLayout: FC<ShopAdminLayoutProps> = ({
  children,
  lockBodyScroll = false,
  disableRoutingLoader = false
}) => {


  const { query, push, pathname } = useRouter();
  const { isOpen: scanOpen, open: openScan, close: closeScan } = useOverlayTriggerState({});
  const { isOpen: addOpen, open: openAdd, close: closeAdd } = useOverlayTriggerState({});

  const baseShopPath = `/${query.shopSlug}`;

  const NavItems = [
    {
      label: 'Home',
      icon: pathname === '/[shopSlug]' ? <HomeFilledIcon /> : <HomeOutlinedIcon />,
      url: baseShopPath,
      active: pathname === '/[shopSlug]' ? true : false
    },
    {
      label: 'Products',
      icon: pathname.includes('products') ? <ProductsFilledIcon /> : <ProductsOutlinedIcon />,
      url: `${baseShopPath}/products`,
      active: pathname.includes('products')
    },
    {
      label: 'Shows',
      icon: pathname.includes('shows') ? <ShowsFilledIcon /> : <ShowsOutlinedIcon />,
      url: `${baseShopPath}/shows`,
      active: pathname.includes('shows')
    },
    {
      label: 'Sales',
      icon: pathname.includes('sales') ? <OrdersFilledIcon /> : <OrdersOutlinedIcon />,
      url: `${baseShopPath}/sales`,
      active: pathname.includes('sales')
    }
  ];

  const activeIndex = NavItems.findIndex((item) => item.active === true);

  let topBarTitle = '';

  switch (true) {
    case pathname === '/[shopSlug]':
      topBarTitle = 'Home';
      break;
    case pathname.includes('shows'):
      topBarTitle = 'Shows';
      break;
    case pathname.includes('products'):
      topBarTitle = 'Products';
      break;
    case pathname.includes('sales'):
      topBarTitle = 'Sales';
      break;
    default:
      topBarTitle = '';
      break;
  }

  let hideTopbar: boolean = false;

  if (pathname === "/[shopSlug]/shows/[showSlug]") {
    hideTopbar = true
  }

  const layoutContent = (
    <RemoveScroll removeScrollBar={lockBodyScroll} enabled={lockBodyScroll}>
      <ScannerSheet
        isOpen={scanOpen}
        onClose={closeScan}
        onScan={(barcode) => {
          console.log(barcode);
          closeScan();
        }}
      />
      {/* <ShopAdminTopBar onScan={openScan} /> */}


      <ThemeProvider theme={theme}>
        {
          !hideTopbar && (
            <Stack position="fixed" width="100%" zIndex="0">
              <TopBar title={topBarTitle} />
            </Stack>
          )
        }
      </ThemeProvider>
      <Box
        as="main"
        height={lockBodyScroll ? 'calc(100vh - 7rem)' : undefined}
        minHeight="calc(100vh - 7rem)"
        // py="3.5rem"
        bg="gray.50"
        pt={hideTopbar ? "0px" : "48px"}
      >
        {children}
      </Box>
      <ShopAdminBottomBar
        shopSlug={query.shopSlug as string}
        onAdd={openAdd}
        navItems={NavItems}
        activeIndex={activeIndex}
      />
    </RemoveScroll>
  );

  return disableRoutingLoader ? layoutContent : <RoutingLoaderLayout>{layoutContent}</RoutingLoaderLayout>;

};
