import React from 'react';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';
import SearchSellerCategories from '../../components/shops/SearchCategories';

const ShoppingCategories = () => {
  return (
    <LoginAndRegistrationLayout backUrl="/signup/demographic-info" title="Account Creation" activeStep={5} alignItems='center' hideFooter={true}>
      <SearchSellerCategories variant="shopping"/>
    </LoginAndRegistrationLayout>
  );
};

export default ShoppingCategories;
