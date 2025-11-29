import React, { useEffect } from 'react';
import { Page, useAuth } from '../../../lib';
import ShopLayout from '../../../layouts/ShopLayout';
import { Box, Button, Heading3, Heading5, Paragraph, VStack } from '@jatango/design';
import ShoppingCart from '@/img/shopping-cart.svg';
import { useRouter } from 'next/router';
import { useShopBySlug } from '../../../api';

const ShopWelcomePage: Page = () => {
  const { signup, login, isLoggedIn } = useAuth();
  const { query, push } = useRouter();
  const { slug } = query;
  const { shop } = useShopBySlug(slug as string);

  useEffect(() => {
    if (isLoggedIn && slug) {
      push(`/shops/${slug}/welcome`);
    } else if (shop === null) {
      push('/404');
    }
  }, [isLoggedIn, slug, shop]);

  return (
    <VStack alignItems="center" p="1rem">
      <Paragraph marginTop={'30px'}>Welcome to...</Paragraph>
      <Heading3 textAlign="center" color="primary.500" marginBottom="10px">
        {shop?.name?.toUpperCase()}
      </Heading3>
      <Heading5 textAlign="center" color="primary.500" marginBottom="30px">
        Log or sign up to start shopping
      </Heading5>
      <Box marginBottom="30px">
        <ShoppingCart />
      </Box>
      <Button
        width="100%"
        backgroundColor="white"
        color="primary.500"
        borderStyle="solid"
        borderWidth="0.1rem"
        borderColor="primary.500"
        buttonSize="lg"
        onPress={() => {
          signup(null, `/shops/${slug}/welcome`);
        }}
      >
        Sign Up
      </Button>
      <Button
        width="100%"
        backgroundColor="primary.500"
        buttonSize="lg"
        onPress={() => {
          login(`/shops/${slug}/welcome`);
        }}
      >
        Log In
      </Button>
    </VStack>
  );
};

ShopWelcomePage.layout = (props) => <ShopLayout lockBodyScroll={false} hide={true} {...props} />;

export default ShopWelcomePage;
