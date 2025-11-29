// import the original type declarations
import 'react-i18next';
// import all namespaces (for the default language, only)
import common from 'public/locales/en/common.json';
import navigation from 'public/locales/en/navigation.json';
import products from 'public/locales/en/products.json';
import categories from 'public/locales/en/categories.json';
import accounts from 'public/locales/en/accounts.json';
import createShop from 'public/locales/en/create-shop.json';
import cards from 'public/locales/en/cards.json';
import shows from 'public/locales/en/shows.json';

declare module 'react-i18next' {
  // and extend them!
  interface CustomTypeOptions {
    defaultNS: 'common';
    returnNull: false;
    returnEmptyString: false;
    resources: {
      common: typeof common;
      navigation: typeof navigation;
      products: typeof products;
      categories: typeof categories;
      accounts: typeof accounts;
      'create-shop': typeof createShop;
      cards: typeof cards;
      shows: typeof shows;
    };
  }
}
