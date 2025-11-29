import React, { useEffect } from 'react';
import { Page } from '../../../lib';
import ShopLayout from '../../../layouts/ShopLayout';
import { withTranslations } from '@/ssr';
import { useUser, withPageAuthRequired } from '@auth0/nextjs-auth0';
import { Box, Button, Heading, Heading3, Heading4, Paragraph, VStack } from '@jatango/design';
import ScanItem from '@/img/scan-item.svg';
import { Scan } from '@jatango/icons';
import { useRouter } from 'next/router';
import { useShopBySlug } from '../../../api';

const ScanShop: Page = () => {
  const { push, query } = useRouter();
  const { slug } = query;
  const { shop } = useShopBySlug(slug as string);
  const { user } = useUser();

  useEffect(() => {
    if (shop === null) {
      push('/404');
    }
  }, [shop]);

  return (
    <VStack alignItems="center" p="2rem" marginTop="10px">
      <Heading3 textAlign="center" color="primary.500" marginBottom="10px">
        {shop?.name?.toUpperCase()}
      </Heading3>
      <Heading4 textAlign="center" color="primary.500" marginBottom="10px">
        Hey {user?.given_name},
      </Heading4>
      <Heading level={6} color="black" textAlign="center" marginBottom="30px">
        Scan product barcodes to see pricing and then add to cart
      </Heading>
      <Box marginBottom="30px">
        <ScanItem />
      </Box>
      <Button
        width="60%"
        backgroundColor="primary.500"
        buttonSize="md"
        borderRadius="32px"
        height="56px"
        fontSize="16px"
        marginBottom="20px"
        iconLeft={<Scan color="white" />}
        boxShadow={'0 3px 6px 0 rgba(5, 0, 0, 0.25)'}
        onPress={() => push(`/shops/${slug}/scan`)}
      >
        Scan products
      </Button>
      <Paragraph fontSize="12px" textAlign="center">
        If you have any troubles and need assistance see the store clerk or call{' '}
        <a href="tel:+14405545304">(440) 554-5304</a>.
      </Paragraph>
    </VStack>
  );
};

ScanShop.layout = (props) => <ShopLayout lockBodyScroll={false} {...props} />;

export default ScanShop;

export const getServerSideProps = withTranslations(withPageAuthRequired());
