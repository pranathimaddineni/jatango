import React from 'react';
import { Page } from '@/lib';
import { useRouter } from 'next/router';
// import { withShopAdminLayout } from '../../../ssr';
import ShoppingSubCategories from '../../components/shops/ShoppingSubCategories';
import LoginAndRegistrationLayout from '@/layouts/LoginAndRegistrationLayout';

const ShoppingSubCategoriesPage: Page = () => {
  const { query, push } = useRouter();

  return (
    <>
      <LoginAndRegistrationLayout
        alignItems="center"
        title="Account Creation"
        activeStep={6}
        backAction={() =>
            push({
              pathname: '/signup/shopping-categories',
              query: {
                selectedCategories: query?.selectedCategories,
                user: query.user === 's' ? 's' : 'b'
              }
            })
          }
        totalSteps={6}
        hideFooter={true}
        skipUrl={query.user === 's' ? `/shopdetails` : '/'}
      >
        <ShoppingSubCategories/>
      </LoginAndRegistrationLayout>
    </>
  );
};

export default ShoppingSubCategoriesPage;

// export const getServerSideProps = withShopAdminLayout();
