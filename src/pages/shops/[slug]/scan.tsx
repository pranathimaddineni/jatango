import InfoSheet from '@/components/BottomSheet/bottomInfoSheet';
import { Box, Center } from '@jatango/design';
import { useCallback, useState } from 'react';
import Scanner from '../../../components/Scanner';
import { Page } from '../../../lib';
import ShopLayout from '../../../layouts/ShopLayout';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withTranslations } from '../../../ssr';
import ProductData from '../../../components/products/ProductData';
import SwipeableDrawer from '../../../components/BottomSheet/SwipeableDrawer';

const ScanProduct: Page = () => {
  const [scannedData, setScannedData] = useState<string>('');

  const onScan = useCallback((data: string) => {
    setScannedData(data);
  }, []);

  return (
    <>
      <Scanner width="100%" onScan={onScan} />
      <Center flexDirection="column" position="absolute" top="0" bottom="0" left="0" right="0">
        <Box
          height="20%"
          maxHeight="20rem"
          width="90%"
          maxWidth="30rem"
          borderStyle="solid"
          borderWidth="0.25rem"
          borderColor="white"
          borderRadius="xl"
          opacity={0.5}
          marginBottom={80}
        />
      </Center>
      {scannedData ? <SwipeableDrawer children={<ProductData details={scannedData} />} /> : <InfoSheet />}
    </>
  );
};

ScanProduct.layout = (props) => <ShopLayout lockBodyScroll={false} {...props} />;

export default ScanProduct;

export const getServerSideProps = withTranslations(withPageAuthRequired());
