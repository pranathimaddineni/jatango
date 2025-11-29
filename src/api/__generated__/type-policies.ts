import { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AcceptAffiliateInvitePayloadKeySpecifier = ('errors' | 'show' | AcceptAffiliateInvitePayloadKeySpecifier)[];
export type AcceptAffiliateInvitePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddCartItemCustomizationPayloadKeySpecifier = (
  | 'cartItemCustomization'
  | AddCartItemCustomizationPayloadKeySpecifier
)[];
export type AddCartItemCustomizationPayloadFieldPolicy = {
  cartItemCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddLocationInventoryPayloadKeySpecifier = (
  | 'errors'
  | 'locationInventory'
  | AddLocationInventoryPayloadKeySpecifier
)[];
export type AddLocationInventoryPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddOptionValuePayloadKeySpecifier = ('errors' | 'optionValue' | AddOptionValuePayloadKeySpecifier)[];
export type AddOptionValuePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValue?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddOrUpdateUserShoppingCategoriesPayloadKeySpecifier = (
  | 'userShoppingCategory'
  | AddOrUpdateUserShoppingCategoriesPayloadKeySpecifier
)[];
export type AddOrUpdateUserShoppingCategoriesPayloadFieldPolicy = {
  userShoppingCategory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddOrUpdateUserShoppingSubcategoriesPayloadKeySpecifier = (
  | 'userShoppingSubcategory'
  | AddOrUpdateUserShoppingSubcategoriesPayloadKeySpecifier
)[];
export type AddOrUpdateUserShoppingSubcategoriesPayloadFieldPolicy = {
  userShoppingSubcategory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddProductImagesPayloadKeySpecifier = ('productImages' | AddProductImagesPayloadKeySpecifier)[];
export type AddProductImagesPayloadFieldPolicy = {
  productImages?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddressKeySpecifier = (
  | 'cityLocality'
  | 'companyName'
  | 'countryCode'
  | 'formatted'
  | 'line1'
  | 'line2'
  | 'line3'
  | 'name'
  | 'phone'
  | 'postalCode'
  | 'residential'
  | 'stateProvince'
  | AddressKeySpecifier
)[];
export type AddressFieldPolicy = {
  cityLocality?: FieldPolicy<any> | FieldReadFunction<any>;
  companyName?: FieldPolicy<any> | FieldReadFunction<any>;
  countryCode?: FieldPolicy<any> | FieldReadFunction<any>;
  formatted?: FieldPolicy<any> | FieldReadFunction<any>;
  line1?: FieldPolicy<any> | FieldReadFunction<any>;
  line2?: FieldPolicy<any> | FieldReadFunction<any>;
  line3?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  postalCode?: FieldPolicy<any> | FieldReadFunction<any>;
  residential?: FieldPolicy<any> | FieldReadFunction<any>;
  stateProvince?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddressValidationErrorKeySpecifier = ('code' | 'field' | 'message' | AddressValidationErrorKeySpecifier)[];
export type AddressValidationErrorFieldPolicy = {
  code?: FieldPolicy<any> | FieldReadFunction<any>;
  field?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddressValidationResultKeySpecifier = (
  | 'address'
  | 'errors'
  | 'matchedAddress'
  | 'modified'
  | 'status'
  | AddressValidationResultKeySpecifier
)[];
export type AddressValidationResultFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  matchedAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  modified?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddShopImagesPayloadKeySpecifier = ('shopImages' | AddShopImagesPayloadKeySpecifier)[];
export type AddShopImagesPayloadFieldPolicy = {
  shopImages?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddShowImagePayloadKeySpecifier = ('showImage' | AddShowImagePayloadKeySpecifier)[];
export type AddShowImagePayloadFieldPolicy = {
  showImage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddUserImagesPayloadKeySpecifier = ('userImage' | AddUserImagesPayloadKeySpecifier)[];
export type AddUserImagesPayloadFieldPolicy = {
  userImage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddVariantCardToShowPayloadKeySpecifier = (
  | 'errors'
  | 'variantShowCard'
  | AddVariantCardToShowPayloadKeySpecifier
)[];
export type AddVariantCardToShowPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  variantShowCard?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddVariantImagesPayloadKeySpecifier = ('variantImages' | AddVariantImagesPayloadKeySpecifier)[];
export type AddVariantImagesPayloadFieldPolicy = {
  variantImages?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddVariantOptionValuePayloadKeySpecifier = ('variant' | AddVariantOptionValuePayloadKeySpecifier)[];
export type AddVariantOptionValuePayloadFieldPolicy = {
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddVariantToCartPayloadKeySpecifier = ('cartItem' | 'errors' | AddVariantToCartPayloadKeySpecifier)[];
export type AddVariantToCartPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddVariantToCartPOSPayloadKeySpecifier = ('cartItem' | 'errors' | AddVariantToCartPOSPayloadKeySpecifier)[];
export type AddVariantToCartPOSPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AffiliateAlreadyInvitedErrorKeySpecifier = ('message' | AffiliateAlreadyInvitedErrorKeySpecifier)[];
export type AffiliateAlreadyInvitedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AffiliateInviteAlreadyAcceptedErrorKeySpecifier = (
  | 'message'
  | AffiliateInviteAlreadyAcceptedErrorKeySpecifier
)[];
export type AffiliateInviteAlreadyAcceptedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArchiveProductPayloadKeySpecifier = ('errors' | 'product' | ArchiveProductPayloadKeySpecifier)[];
export type ArchiveProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArchiveProductVariantPayloadKeySpecifier = ('variant' | ArchiveProductVariantPayloadKeySpecifier)[];
export type ArchiveProductVariantPayloadFieldPolicy = {
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BankAccountExternalAccountKeySpecifier = (
  | 'bankName'
  | 'country'
  | 'createdAt'
  | 'currency'
  | 'defaultForCurrency'
  | 'id'
  | 'last4'
  | 'paymentAccount'
  | 'paymentAccountId'
  | 'paymentProvider'
  | 'routingNumber'
  | 'status'
  | BankAccountExternalAccountKeySpecifier
)[];
export type BankAccountExternalAccountFieldPolicy = {
  bankName?: FieldPolicy<any> | FieldReadFunction<any>;
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultForCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  last4?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProvider?: FieldPolicy<any> | FieldReadFunction<any>;
  routingNumber?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BarcodeValidationResultKeySpecifier = (
  | 'barcode'
  | 'type'
  | 'valid'
  | BarcodeValidationResultKeySpecifier
)[];
export type BarcodeValidationResultFieldPolicy = {
  barcode?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
  valid?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BillingCustomerAddressNotFoundErrorKeySpecifier = (
  | 'message'
  | BillingCustomerAddressNotFoundErrorKeySpecifier
)[];
export type BillingCustomerAddressNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CancelCardReaderActionPayloadKeySpecifier = ('payment' | CancelCardReaderActionPayloadKeySpecifier)[];
export type CancelCardReaderActionPayloadFieldPolicy = {
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CancelOrderLineItemsPayloadKeySpecifier = ('order' | CancelOrderLineItemsPayloadKeySpecifier)[];
export type CancelOrderLineItemsPayloadFieldPolicy = {
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CancelOrderPayloadKeySpecifier = ('order' | CancelOrderPayloadKeySpecifier)[];
export type CancelOrderPayloadFieldPolicy = {
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CannotFulfillQuantityErrorKeySpecifier = ('message' | CannotFulfillQuantityErrorKeySpecifier)[];
export type CannotFulfillQuantityErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CannotUnfulfillQuantityErrorKeySpecifier = ('message' | CannotUnfulfillQuantityErrorKeySpecifier)[];
export type CannotUnfulfillQuantityErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CaptureOrUpdateUserDemographicPayloadKeySpecifier = (
  | 'userDemographic'
  | CaptureOrUpdateUserDemographicPayloadKeySpecifier
)[];
export type CaptureOrUpdateUserDemographicPayloadFieldPolicy = {
  userDemographic?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CardExternalAccountKeySpecifier = (
  | 'brand'
  | 'country'
  | 'createdAt'
  | 'currency'
  | 'defaultForCurrency'
  | 'expMonth'
  | 'expYear'
  | 'id'
  | 'last4'
  | 'paymentAccount'
  | 'paymentAccountId'
  | 'paymentProvider'
  | CardExternalAccountKeySpecifier
)[];
export type CardExternalAccountFieldPolicy = {
  brand?: FieldPolicy<any> | FieldReadFunction<any>;
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultForCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  expMonth?: FieldPolicy<any> | FieldReadFunction<any>;
  expYear?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  last4?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProvider?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CarrierShippingRateKeySpecifier = (
  | 'defaultShippingCarrierPackage'
  | 'defaultShippingCarrierPackageId'
  | 'defaultShippingCarrierPackageService'
  | 'handlingFee'
  | 'handlingFeePercent'
  | 'id'
  | 'shippingCarrierService'
  | 'shippingCarrierServiceId'
  | 'shop'
  | 'shopId'
  | CarrierShippingRateKeySpecifier
)[];
export type CarrierShippingRateFieldPolicy = {
  defaultShippingCarrierPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShippingCarrierPackageId?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShippingCarrierPackageService?: FieldPolicy<any> | FieldReadFunction<any>;
  handlingFee?: FieldPolicy<any> | FieldReadFunction<any>;
  handlingFeePercent?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierService?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierServiceId?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartKeySpecifier = (
  | 'cartItems'
  | 'customer'
  | 'customerId'
  | 'id'
  | 'shop'
  | 'shopId'
  | CartKeySpecifier
)[];
export type CartFieldPolicy = {
  cartItems?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemKeySpecifier = (
  | 'cart'
  | 'cartId'
  | 'customizations'
  | 'expiresAt'
  | 'id'
  | 'quantity'
  | 'reservationId'
  | 'show'
  | 'showId'
  | 'variant'
  | 'variantId'
  | CartItemKeySpecifier
)[];
export type CartItemFieldPolicy = {
  cart?: FieldPolicy<any> | FieldReadFunction<any>;
  cartId?: FieldPolicy<any> | FieldReadFunction<any>;
  customizations?: FieldPolicy<any> | FieldReadFunction<any>;
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  reservationId?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemCustomizationKeySpecifier = (
  | 'cartItem'
  | 'cartItemId'
  | 'customizationOption'
  | 'customizationOptionId'
  | 'index'
  | 'value'
  | CartItemCustomizationKeySpecifier
)[];
export type CartItemCustomizationFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  cartItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  customizationOption?: FieldPolicy<any> | FieldReadFunction<any>;
  customizationOptionId?: FieldPolicy<any> | FieldReadFunction<any>;
  index?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemCustomizationsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CartItemCustomizationsConnectionKeySpecifier
)[];
export type CartItemCustomizationsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemCustomizationsConnectionConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CartItemCustomizationsConnectionConnectionKeySpecifier
)[];
export type CartItemCustomizationsConnectionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemCustomizationsConnectionEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CartItemCustomizationsConnectionEdgeKeySpecifier
)[];
export type CartItemCustomizationsConnectionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemCustomizationsEdgeKeySpecifier = ('cursor' | 'node' | CartItemCustomizationsEdgeKeySpecifier)[];
export type CartItemCustomizationsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemsByCartConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CartItemsByCartConnectionKeySpecifier
)[];
export type CartItemsByCartConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemsByCartEdgeKeySpecifier = ('cursor' | 'node' | CartItemsByCartEdgeKeySpecifier)[];
export type CartItemsByCartEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | CartItemsConnectionKeySpecifier)[];
export type CartItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartItemsEdgeKeySpecifier = ('cursor' | 'node' | CartItemsEdgeKeySpecifier)[];
export type CartItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartNotFoundErrorKeySpecifier = ('message' | CartNotFoundErrorKeySpecifier)[];
export type CartNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartsByCustomerConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CartsByCustomerConnectionKeySpecifier
)[];
export type CartsByCustomerConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartsByCustomerEdgeKeySpecifier = ('cursor' | 'node' | CartsByCustomerEdgeKeySpecifier)[];
export type CartsByCustomerEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | CartsConnectionKeySpecifier)[];
export type CartsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CartsEdgeKeySpecifier = ('cursor' | 'node' | CartsEdgeKeySpecifier)[];
export type CartsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CashPaymentKeySpecifier = (
  | 'amount'
  | 'amountPaid'
  | 'applicationFee'
  | 'cardDeclineCode'
  | 'changeDue'
  | 'createdAt'
  | 'currency'
  | 'customer'
  | 'customerId'
  | 'customerPaymentMethod'
  | 'customerPaymentMethodId'
  | 'errorCode'
  | 'id'
  | 'orders'
  | 'paymentProviderFee'
  | 'refunds'
  | 'salesTaxAmount'
  | 'shippingAmount'
  | 'shopPayments'
  | 'status'
  | CashPaymentKeySpecifier
)[];
export type CashPaymentFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  amountPaid?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  cardDeclineCode?: FieldPolicy<any> | FieldReadFunction<any>;
  changeDue?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  orders?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  refunds?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayments?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CashShopPaymentKeySpecifier = (
  | 'affiliateShop'
  | 'affiliateShopId'
  | 'amount'
  | 'amountPaid'
  | 'applicationFeeMoney'
  | 'changeDue'
  | 'commissionPercent'
  | 'createdAt'
  | 'currency'
  | 'errorCode'
  | 'id'
  | 'netAffiliateAmount'
  | 'netAmountMoney'
  | 'payment'
  | 'paymentCaptureDate'
  | 'paymentId'
  | 'paymentProviderFee'
  | 'paymentProviderFeeMoney'
  | 'shippingAmountMoney'
  | 'shop'
  | 'shopId'
  | 'shopOrders'
  | 'shopRefunds'
  | 'shopTransactions'
  | 'show'
  | 'showId'
  | 'status'
  | 'type'
  | CashShopPaymentKeySpecifier
)[];
export type CashShopPaymentFieldPolicy = {
  affiliateShop?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShopId?: FieldPolicy<any> | FieldReadFunction<any>;
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  amountPaid?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  changeDue?: FieldPolicy<any> | FieldReadFunction<any>;
  commissionPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  netAffiliateAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentCaptureDate?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  shopRefunds?: FieldPolicy<any> | FieldReadFunction<any>;
  shopTransactions?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoriesConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | CategoriesConnectionKeySpecifier)[];
export type CategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoriesEdgeKeySpecifier = ('cursor' | 'node' | CategoriesEdgeKeySpecifier)[];
export type CategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryKeySpecifier = (
  | 'children'
  | 'description'
  | 'id'
  | 'isArchived'
  | 'name'
  | 'path'
  | 'products'
  | 'productsByShop'
  | 'shopCategories'
  | 'shops'
  | 'slug'
  | 'taxCategories'
  | CategoryKeySpecifier
)[];
export type CategoryFieldPolicy = {
  children?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isArchived?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  path?: FieldPolicy<any> | FieldReadFunction<any>;
  products?: FieldPolicy<any> | FieldReadFunction<any>;
  productsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  shops?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategories?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryGroupedResponseKeySpecifier = ('categories' | 'name' | CategoryGroupedResponseKeySpecifier)[];
export type CategoryGroupedResponseFieldPolicy = {
  categories?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryNotFoundErrorKeySpecifier = ('message' | CategoryNotFoundErrorKeySpecifier)[];
export type CategoryNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryTreeConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CategoryTreeConnectionKeySpecifier
)[];
export type CategoryTreeConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryTreeEdgeKeySpecifier = ('cursor' | 'node' | CategoryTreeEdgeKeySpecifier)[];
export type CategoryTreeEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutKeySpecifier = (
  | 'billingAddress'
  | 'billingCustomerAddress'
  | 'billingCustomerAddressId'
  | 'carts'
  | 'checkoutLineItems'
  | 'checkoutShipments'
  | 'createdAt'
  | 'currency'
  | 'customer'
  | 'customerId'
  | 'customerPaymentMethod'
  | 'customerPaymentMethodId'
  | 'id'
  | 'salesTaxTotal'
  | 'shippingAddress'
  | 'shippingCustomerAddress'
  | 'shippingCustomerAddressId'
  | 'shippingTotal'
  | 'subtotal'
  | 'total'
  | 'updatedAt'
  | CheckoutKeySpecifier
)[];
export type CheckoutFieldPolicy = {
  billingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  billingCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  billingCustomerAddressId?: FieldPolicy<any> | FieldReadFunction<any>;
  carts?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipments?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCustomerAddressId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  subtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  total?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemKeySpecifier = (
  | 'cartItem'
  | 'cartItemId'
  | 'checkout'
  | 'checkoutId'
  | 'checkoutShipmentLineItems'
  | 'currency'
  | 'customizations'
  | 'id'
  | 'totalQuantity'
  | 'unitPrice'
  | 'variant'
  | 'variantId'
  | CheckoutLineItemKeySpecifier
)[];
export type CheckoutLineItemFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  cartItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutId?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipmentLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  customizations?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  totalQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  unitPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemCustomizationKeySpecifier = (
  | 'checkoutLineItem'
  | 'checkoutLineItemId'
  | 'customizationOption'
  | 'customizationOptionId'
  | 'index'
  | 'value'
  | CheckoutLineItemCustomizationKeySpecifier
)[];
export type CheckoutLineItemCustomizationFieldPolicy = {
  checkoutLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  customizationOption?: FieldPolicy<any> | FieldReadFunction<any>;
  customizationOptionId?: FieldPolicy<any> | FieldReadFunction<any>;
  index?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemCustomizationsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutLineItemCustomizationsConnectionKeySpecifier
)[];
export type CheckoutLineItemCustomizationsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemCustomizationsConnectionConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutLineItemCustomizationsConnectionConnectionKeySpecifier
)[];
export type CheckoutLineItemCustomizationsConnectionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemCustomizationsConnectionEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CheckoutLineItemCustomizationsConnectionEdgeKeySpecifier
)[];
export type CheckoutLineItemCustomizationsConnectionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemCustomizationsEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CheckoutLineItemCustomizationsEdgeKeySpecifier
)[];
export type CheckoutLineItemCustomizationsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutLineItemsConnectionKeySpecifier
)[];
export type CheckoutLineItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutLineItemsEdgeKeySpecifier = ('cursor' | 'node' | CheckoutLineItemsEdgeKeySpecifier)[];
export type CheckoutLineItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutNotFoundErrorKeySpecifier = ('message' | CheckoutNotFoundErrorKeySpecifier)[];
export type CheckoutNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutsByCartConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutsByCartConnectionKeySpecifier
)[];
export type CheckoutsByCartConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutsByCartEdgeKeySpecifier = ('cursor' | 'node' | CheckoutsByCartEdgeKeySpecifier)[];
export type CheckoutsByCartEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | CheckoutsConnectionKeySpecifier)[];
export type CheckoutsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutsEdgeKeySpecifier = ('cursor' | 'node' | CheckoutsEdgeKeySpecifier)[];
export type CheckoutsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentKeySpecifier = (
  | 'checkout'
  | 'checkoutId'
  | 'checkoutShipmentLineItems'
  | 'checkoutShippingRates'
  | 'currency'
  | 'id'
  | 'selectedCheckoutShippingRate'
  | 'selectedCheckoutShippingRateId'
  | 'shippingTax'
  | 'shippingTotal'
  | 'shop'
  | 'shopId'
  | 'sourceShopLocation'
  | 'sourceShopLocationId'
  | 'subtotal'
  | 'taxCollectable'
  | 'total'
  | CheckoutShipmentKeySpecifier
)[];
export type CheckoutShipmentFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutId?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipmentLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShippingRates?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  selectedCheckoutShippingRate?: FieldPolicy<any> | FieldReadFunction<any>;
  selectedCheckoutShippingRateId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTax?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceShopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceShopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
  subtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCollectable?: FieldPolicy<any> | FieldReadFunction<any>;
  total?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentLineItemKeySpecifier = (
  | 'checkoutLineItem'
  | 'checkoutLineItemId'
  | 'checkoutShipment'
  | 'checkoutShipmentId'
  | 'currency'
  | 'id'
  | 'quantity'
  | 'taxableAmount'
  | 'taxCollectable'
  | CheckoutShipmentLineItemKeySpecifier
)[];
export type CheckoutShipmentLineItemFieldPolicy = {
  checkoutLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipment?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipmentId?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  taxableAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCollectable?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentLineItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutShipmentLineItemsConnectionKeySpecifier
)[];
export type CheckoutShipmentLineItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentLineItemsEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CheckoutShipmentLineItemsEdgeKeySpecifier
)[];
export type CheckoutShipmentLineItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentNotFoundErrorKeySpecifier = ('message' | CheckoutShipmentNotFoundErrorKeySpecifier)[];
export type CheckoutShipmentNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutShipmentsConnectionKeySpecifier
)[];
export type CheckoutShipmentsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShipmentsEdgeKeySpecifier = ('cursor' | 'node' | CheckoutShipmentsEdgeKeySpecifier)[];
export type CheckoutShipmentsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShippingRateKeySpecifier = (
  | 'checkoutShipment'
  | 'checkoutShipmentId'
  | 'deliveryDays'
  | 'estimatedDeliveryDate'
  | 'id'
  | 'price'
  | 'selected'
  | 'shippingMethod'
  | 'shippingMethodId'
  | CheckoutShippingRateKeySpecifier
)[];
export type CheckoutShippingRateFieldPolicy = {
  checkoutShipment?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutShipmentId?: FieldPolicy<any> | FieldReadFunction<any>;
  deliveryDays?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedDeliveryDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  selected?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShippingRateNotFoundErrorKeySpecifier = (
  | 'message'
  | CheckoutShippingRateNotFoundErrorKeySpecifier
)[];
export type CheckoutShippingRateNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShippingRatesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CheckoutShippingRatesConnectionKeySpecifier
)[];
export type CheckoutShippingRatesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckoutShippingRatesEdgeKeySpecifier = ('cursor' | 'node' | CheckoutShippingRatesEdgeKeySpecifier)[];
export type CheckoutShippingRatesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectCashPaymentForOrderPayloadKeySpecifier = ('order' | CollectCashPaymentForOrderPayloadKeySpecifier)[];
export type CollectCashPaymentForOrderPayloadFieldPolicy = {
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ColorOptionValueKeySpecifier = (
  | 'color'
  | 'id'
  | 'label'
  | 'option'
  | 'optionId'
  | 'order'
  | 'variants'
  | ColorOptionValueKeySpecifier
)[];
export type ColorOptionValueFieldPolicy = {
  color?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  option?: FieldPolicy<any> | FieldReadFunction<any>;
  optionId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CommentsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | CommentsConnectionKeySpecifier)[];
export type CommentsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CommentsEdgeKeySpecifier = ('cursor' | 'node' | CommentsEdgeKeySpecifier)[];
export type CommentsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ConnectFbBusinessAccountPayloadKeySpecifier = (
  | 'errors'
  | 'fbBusinessAccount'
  | ConnectFbBusinessAccountPayloadKeySpecifier
)[];
export type ConnectFbBusinessAccountPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCheckoutFromCartPayloadKeySpecifier = (
  | 'checkout'
  | 'errors'
  | CreateCheckoutFromCartPayloadKeySpecifier
)[];
export type CreateCheckoutFromCartPayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCheckoutFromCartPosPayloadKeySpecifier = (
  | 'checkout'
  | 'errors'
  | CreateCheckoutFromCartPosPayloadKeySpecifier
)[];
export type CreateCheckoutFromCartPosPayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCustomerAddressPayloadKeySpecifier = (
  | 'customerAddress'
  | 'errors'
  | CreateCustomerAddressPayloadKeySpecifier
)[];
export type CreateCustomerAddressPayloadFieldPolicy = {
  customerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCustomerAddressPosPayloadKeySpecifier = (
  | 'customerAddress'
  | 'errors'
  | CreateCustomerAddressPosPayloadKeySpecifier
)[];
export type CreateCustomerAddressPosPayloadFieldPolicy = {
  customerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCustomerCardPayloadKeySpecifier = ('customerCard' | CreateCustomerCardPayloadKeySpecifier)[];
export type CreateCustomerCardPayloadFieldPolicy = {
  customerCard?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCustomPackagePayloadKeySpecifier = (
  | 'errors'
  | 'shippingUserPackage'
  | CreateCustomPackagePayloadKeySpecifier
)[];
export type CreateCustomPackagePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingUserPackage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateExternalAccountPayloadKeySpecifier = (
  | 'errors'
  | 'externalAccount'
  | CreateExternalAccountPayloadKeySpecifier
)[];
export type CreateExternalAccountPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  externalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateExternalAccountWithDetailsPayloadKeySpecifier = (
  | 'errors'
  | 'externalAccount'
  | CreateExternalAccountWithDetailsPayloadKeySpecifier
)[];
export type CreateExternalAccountWithDetailsPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  externalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateImageUploadsPayloadKeySpecifier = ('imageUploads' | CreateImageUploadsPayloadKeySpecifier)[];
export type CreateImageUploadsPayloadFieldPolicy = {
  imageUploads?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateInventoryItemPayloadKeySpecifier = (
  | 'errors'
  | 'inventoryItem'
  | CreateInventoryItemPayloadKeySpecifier
)[];
export type CreateInventoryItemPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateLinkTokenPayloadKeySpecifier = ('string' | CreateLinkTokenPayloadKeySpecifier)[];
export type CreateLinkTokenPayloadFieldPolicy = {
  string?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateOptionPayloadKeySpecifier = ('errors' | 'option' | CreateOptionPayloadKeySpecifier)[];
export type CreateOptionPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  option?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateOrderFromCheckoutPayloadKeySpecifier = (
  | 'errors'
  | 'order'
  | CreateOrderFromCheckoutPayloadKeySpecifier
)[];
export type CreateOrderFromCheckoutPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateOrderFromCheckoutPosPayloadKeySpecifier = (
  | 'errors'
  | 'order'
  | CreateOrderFromCheckoutPosPayloadKeySpecifier
)[];
export type CreateOrderFromCheckoutPosPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateOrGetGuestCustomerPayloadKeySpecifier = ('customer' | CreateOrGetGuestCustomerPayloadKeySpecifier)[];
export type CreateOrGetGuestCustomerPayloadFieldPolicy = {
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreatePackagePayloadKeySpecifier = ('errors' | 'orderPackage' | CreatePackagePayloadKeySpecifier)[];
export type CreatePackagePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreatePaymentAccountOnboardingLinkPayloadKeySpecifier = (
  | 'errors'
  | 'paymentAccountLink'
  | CreatePaymentAccountOnboardingLinkPayloadKeySpecifier
)[];
export type CreatePaymentAccountOnboardingLinkPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountLink?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreatePaymentAccountPayloadKeySpecifier = (
  | 'errors'
  | 'paymentAccount'
  | CreatePaymentAccountPayloadKeySpecifier
)[];
export type CreatePaymentAccountPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreatePaymentAccountUpdateLinkPayloadKeySpecifier = (
  | 'paymentAccountLink'
  | CreatePaymentAccountUpdateLinkPayloadKeySpecifier
)[];
export type CreatePaymentAccountUpdateLinkPayloadFieldPolicy = {
  paymentAccountLink?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateProductPayloadKeySpecifier = ('errors' | 'product' | CreateProductPayloadKeySpecifier)[];
export type CreateProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateProfileImageUploadsPayloadKeySpecifier = (
  | 'profileImageUploads'
  | CreateProfileImageUploadsPayloadKeySpecifier
)[];
export type CreateProfileImageUploadsPayloadFieldPolicy = {
  profileImageUploads?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateShopCustomizationPayloadKeySpecifier = (
  | 'errors'
  | 'shopCustomization'
  | CreateShopCustomizationPayloadKeySpecifier
)[];
export type CreateShopCustomizationPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateShopPayloadKeySpecifier = ('errors' | 'shop' | CreateShopPayloadKeySpecifier)[];
export type CreateShopPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateShowPayloadKeySpecifier = ('errors' | 'show' | CreateShowPayloadKeySpecifier)[];
export type CreateShowPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateStreamPayloadKeySpecifier = ('errors' | 'stream' | CreateStreamPayloadKeySpecifier)[];
export type CreateStreamPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  stream?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateStripeBankAccountTokenPayloadKeySpecifier = (
  | 'string'
  | CreateStripeBankAccountTokenPayloadKeySpecifier
)[];
export type CreateStripeBankAccountTokenPayloadFieldPolicy = {
  string?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateVariantPayloadKeySpecifier = ('errors' | 'variant' | CreateVariantPayloadKeySpecifier)[];
export type CreateVariantPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerKeySpecifier = (
  | 'carts'
  | 'checkouts'
  | 'createdAt'
  | 'customerAddresses'
  | 'customerPaymentMethods'
  | 'defaultCustomerAddress'
  | 'defaultCustomerAddressId'
  | 'defaultCustomerPaymentMethod'
  | 'defaultCustomerPaymentMethodId'
  | 'email'
  | 'id'
  | 'name'
  | 'phone'
  | 'user'
  | CustomerKeySpecifier
)[];
export type CustomerFieldPolicy = {
  carts?: FieldPolicy<any> | FieldReadFunction<any>;
  checkouts?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  customerAddresses?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethods?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultCustomerAddressId?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultCustomerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultCustomerPaymentMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  email?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerAddressKeySpecifier = (
  | 'address'
  | 'createdAt'
  | 'customer'
  | 'customerId'
  | 'default'
  | 'id'
  | 'updatedAt'
  | CustomerAddressKeySpecifier
)[];
export type CustomerAddressFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerAddressesByCustomerConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CustomerAddressesByCustomerConnectionKeySpecifier
)[];
export type CustomerAddressesByCustomerConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerAddressesByCustomerEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CustomerAddressesByCustomerEdgeKeySpecifier
)[];
export type CustomerAddressesByCustomerEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerAddressesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CustomerAddressesConnectionKeySpecifier
)[];
export type CustomerAddressesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerAddressesEdgeKeySpecifier = ('cursor' | 'node' | CustomerAddressesEdgeKeySpecifier)[];
export type CustomerAddressesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerCardKeySpecifier = (
  | 'brand'
  | 'country'
  | 'createdAt'
  | 'customer'
  | 'customerId'
  | 'default'
  | 'expMonth'
  | 'expYear'
  | 'funding'
  | 'id'
  | 'last4'
  | 'name'
  | 'setupSecret'
  | 'status'
  | CustomerCardKeySpecifier
)[];
export type CustomerCardFieldPolicy = {
  brand?: FieldPolicy<any> | FieldReadFunction<any>;
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  expMonth?: FieldPolicy<any> | FieldReadFunction<any>;
  expYear?: FieldPolicy<any> | FieldReadFunction<any>;
  funding?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  last4?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  setupSecret?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerEmailRequiredErrorKeySpecifier = ('message' | CustomerEmailRequiredErrorKeySpecifier)[];
export type CustomerEmailRequiredErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerNotFoundErrorKeySpecifier = ('message' | CustomerNotFoundErrorKeySpecifier)[];
export type CustomerNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodKeySpecifier = (
  | 'createdAt'
  | 'customerId'
  | 'default'
  | 'id'
  | 'setupSecret'
  | 'status'
  | CustomerPaymentMethodKeySpecifier
)[];
export type CustomerPaymentMethodFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  setupSecret?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodNotFoundErrorKeySpecifier = (
  | 'message'
  | CustomerPaymentMethodNotFoundErrorKeySpecifier
)[];
export type CustomerPaymentMethodNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodsByCustomerConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CustomerPaymentMethodsByCustomerConnectionKeySpecifier
)[];
export type CustomerPaymentMethodsByCustomerConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodsByCustomerEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | CustomerPaymentMethodsByCustomerEdgeKeySpecifier
)[];
export type CustomerPaymentMethodsByCustomerEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | CustomerPaymentMethodsConnectionKeySpecifier
)[];
export type CustomerPaymentMethodsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomerPaymentMethodsEdgeKeySpecifier = ('cursor' | 'node' | CustomerPaymentMethodsEdgeKeySpecifier)[];
export type CustomerPaymentMethodsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomizationOptionKeySpecifier = (
  | 'cartItemCustomizations'
  | 'checkoutLineItemCustomizations'
  | 'enableEmojis'
  | 'enableLetters'
  | 'enableNumbers'
  | 'id'
  | 'maxLength'
  | 'minLength'
  | 'name'
  | 'optionValues'
  | 'order'
  | 'orderLineItemCustomizations'
  | 'product'
  | 'productId'
  | 'required'
  | 'uppercaseOnly'
  | CustomizationOptionKeySpecifier
)[];
export type CustomizationOptionFieldPolicy = {
  cartItemCustomizations?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutLineItemCustomizations?: FieldPolicy<any> | FieldReadFunction<any>;
  enableEmojis?: FieldPolicy<any> | FieldReadFunction<any>;
  enableLetters?: FieldPolicy<any> | FieldReadFunction<any>;
  enableNumbers?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maxLength?: FieldPolicy<any> | FieldReadFunction<any>;
  minLength?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValues?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItemCustomizations?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  required?: FieldPolicy<any> | FieldReadFunction<any>;
  uppercaseOnly?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomizationOptionValueKeySpecifier = (
  | 'enabled'
  | 'id'
  | 'label'
  | 'option'
  | 'optionId'
  | 'order'
  | 'variantOptionValues'
  | 'variants'
  | CustomizationOptionValueKeySpecifier
)[];
export type CustomizationOptionValueFieldPolicy = {
  enabled?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  option?: FieldPolicy<any> | FieldReadFunction<any>;
  optionId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  variantOptionValues?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeclineAffiliateInvitePayloadKeySpecifier = (
  | 'errors'
  | 'show'
  | DeclineAffiliateInvitePayloadKeySpecifier
)[];
export type DeclineAffiliateInvitePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCheckoutPayloadKeySpecifier = ('checkout' | 'errors' | DeleteCheckoutPayloadKeySpecifier)[];
export type DeleteCheckoutPayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCustomerAddressPayloadKeySpecifier = ('customerAddress' | DeleteCustomerAddressPayloadKeySpecifier)[];
export type DeleteCustomerAddressPayloadFieldPolicy = {
  customerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCustomerPaymentMethodPayloadKeySpecifier = (
  | 'customerPaymentMethod'
  | DeleteCustomerPaymentMethodPayloadKeySpecifier
)[];
export type DeleteCustomerPaymentMethodPayloadFieldPolicy = {
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteExternalAccountPayloadKeySpecifier = ('externalAccount' | DeleteExternalAccountPayloadKeySpecifier)[];
export type DeleteExternalAccountPayloadFieldPolicy = {
  externalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteInventoryItemPayloadKeySpecifier = (
  | 'errors'
  | 'inventoryItem'
  | DeleteInventoryItemPayloadKeySpecifier
)[];
export type DeleteInventoryItemPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteOptionPayloadKeySpecifier = ('option' | DeleteOptionPayloadKeySpecifier)[];
export type DeleteOptionPayloadFieldPolicy = {
  option?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeletePackagePayloadKeySpecifier = ('errors' | 'shopOrder' | DeletePackagePayloadKeySpecifier)[];
export type DeletePackagePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteProductImagePayloadKeySpecifier = ('productImage' | DeleteProductImagePayloadKeySpecifier)[];
export type DeleteProductImagePayloadFieldPolicy = {
  productImage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteProductPayloadKeySpecifier = ('errors' | 'product' | DeleteProductPayloadKeySpecifier)[];
export type DeleteProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteVariantImagePayloadKeySpecifier = ('variantImage' | DeleteVariantImagePayloadKeySpecifier)[];
export type DeleteVariantImagePayloadFieldPolicy = {
  variantImage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteVariantPayloadKeySpecifier = ('variant' | DeleteVariantPayloadKeySpecifier)[];
export type DeleteVariantPayloadFieldPolicy = {
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DimensionsKeySpecifier = ('height' | 'length' | 'unit' | 'width' | DimensionsKeySpecifier)[];
export type DimensionsFieldPolicy = {
  height?: FieldPolicy<any> | FieldReadFunction<any>;
  length?: FieldPolicy<any> | FieldReadFunction<any>;
  unit?: FieldPolicy<any> | FieldReadFunction<any>;
  width?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DisableFbCommentsPayloadKeySpecifier = (
  | 'errors'
  | 'fbCommentsSession'
  | DisableFbCommentsPayloadKeySpecifier
)[];
export type DisableFbCommentsPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSession?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DisconnectFbBusinessAccountPayloadKeySpecifier = (
  | 'errors'
  | 'fbBusinessAccount'
  | DisconnectFbBusinessAccountPayloadKeySpecifier
)[];
export type DisconnectFbBusinessAccountPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DuplicateVariantOptionErrorKeySpecifier = (
  | 'message'
  | 'variantOptionId'
  | DuplicateVariantOptionErrorKeySpecifier
)[];
export type DuplicateVariantOptionErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  variantOptionId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EmailVerificationResponseKeySpecifier = ('message' | 'success' | EmailVerificationResponseKeySpecifier)[];
export type EmailVerificationResponseFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EnableFbCommentsPayloadKeySpecifier = (
  | 'errors'
  | 'fbCommentsSession'
  | EnableFbCommentsPayloadKeySpecifier
)[];
export type EnableFbCommentsPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSession?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ErrorKeySpecifier = ('message' | ErrorKeySpecifier)[];
export type ErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExchangePublicTokenPayloadKeySpecifier = ('string' | ExchangePublicTokenPayloadKeySpecifier)[];
export type ExchangePublicTokenPayloadFieldPolicy = {
  string?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExternalAccountKeySpecifier = (
  | 'country'
  | 'createdAt'
  | 'currency'
  | 'defaultForCurrency'
  | 'id'
  | 'last4'
  | 'paymentAccountId'
  | 'paymentProvider'
  | ExternalAccountKeySpecifier
)[];
export type ExternalAccountFieldPolicy = {
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultForCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  last4?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProvider?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExternalAccountsByPaymentAccountConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ExternalAccountsByPaymentAccountConnectionKeySpecifier
)[];
export type ExternalAccountsByPaymentAccountConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExternalAccountsByPaymentAccountEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ExternalAccountsByPaymentAccountEdgeKeySpecifier
)[];
export type ExternalAccountsByPaymentAccountEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExternalAccountsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ExternalAccountsConnectionKeySpecifier
)[];
export type ExternalAccountsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExternalAccountsEdgeKeySpecifier = ('cursor' | 'node' | ExternalAccountsEdgeKeySpecifier)[];
export type ExternalAccountsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbApiErrorKeySpecifier = ('message' | FbApiErrorKeySpecifier)[];
export type FbApiErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbBusinessAccountKeySpecifier = (
  | 'connectedAt'
  | 'id'
  | 'pages'
  | 'scopes'
  | 'shopId'
  | 'systemUserId'
  | FbBusinessAccountKeySpecifier
)[];
export type FbBusinessAccountFieldPolicy = {
  connectedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  pages?: FieldPolicy<any> | FieldReadFunction<any>;
  scopes?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  systemUserId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbBusinessAccountAlreadyConnectedErrorKeySpecifier = (
  | 'message'
  | 'shopId'
  | FbBusinessAccountAlreadyConnectedErrorKeySpecifier
)[];
export type FbBusinessAccountAlreadyConnectedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbBusinessAccountNotFoundErrorKeySpecifier = (
  | 'businessAccountId'
  | 'message'
  | 'pageId'
  | 'shopId'
  | FbBusinessAccountNotFoundErrorKeySpecifier
)[];
export type FbBusinessAccountNotFoundErrorFieldPolicy = {
  businessAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbCommentKeySpecifier = ('createdAt' | 'id' | 'liveId' | 'message' | 'userId' | FbCommentKeySpecifier)[];
export type FbCommentFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  liveId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbCommentsSessionKeySpecifier = (
  | 'businessAccountId'
  | 'error'
  | 'id'
  | 'lastUpdatedAt'
  | 'live'
  | 'liveId'
  | 'message'
  | 'page'
  | 'pageId'
  | 'shopId'
  | 'showId'
  | 'status'
  | FbCommentsSessionKeySpecifier
)[];
export type FbCommentsSessionFieldPolicy = {
  businessAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  error?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lastUpdatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  live?: FieldPolicy<any> | FieldReadFunction<any>;
  liveId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  page?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbCommentsSessionAlreadyStartedErrorKeySpecifier = (
  | 'message'
  | FbCommentsSessionAlreadyStartedErrorKeySpecifier
)[];
export type FbCommentsSessionAlreadyStartedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbCommentsSessionNotFoundErrorKeySpecifier = (
  | 'message'
  | 'sessionId'
  | FbCommentsSessionNotFoundErrorKeySpecifier
)[];
export type FbCommentsSessionNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  sessionId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbCommentsSessionStatusEventKeySpecifier = (
  | 'businessAccountId'
  | 'error'
  | 'lastUpdatedAt'
  | 'liveId'
  | 'message'
  | 'pageId'
  | 'sessionId'
  | 'shopId'
  | 'showId'
  | 'status'
  | FbCommentsSessionStatusEventKeySpecifier
)[];
export type FbCommentsSessionStatusEventFieldPolicy = {
  businessAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  error?: FieldPolicy<any> | FieldReadFunction<any>;
  lastUpdatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  liveId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  sessionId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbLiveKeySpecifier = (
  | 'comments'
  | 'createdAt'
  | 'description'
  | 'id'
  | 'pageId'
  | 'startedAt'
  | 'status'
  | FbLiveKeySpecifier
)[];
export type FbLiveFieldPolicy = {
  comments?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  startedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbLiveNotFoundErrorKeySpecifier = ('liveId' | 'message' | FbLiveNotFoundErrorKeySpecifier)[];
export type FbLiveNotFoundErrorFieldPolicy = {
  liveId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPageKeySpecifier = ('category' | 'id' | 'lives' | 'name' | FbPageKeySpecifier)[];
export type FbPageFieldPolicy = {
  category?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lives?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPageNotFoundErrorKeySpecifier = ('message' | 'pageId' | FbPageNotFoundErrorKeySpecifier)[];
export type FbPageNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPagesByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | FbPagesByShopConnectionKeySpecifier
)[];
export type FbPagesByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPagesByShopEdgeKeySpecifier = ('cursor' | 'node' | FbPagesByShopEdgeKeySpecifier)[];
export type FbPagesByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPagesConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | FbPagesConnectionKeySpecifier)[];
export type FbPagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPagesEdgeKeySpecifier = ('cursor' | 'node' | FbPagesEdgeKeySpecifier)[];
export type FbPagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPageUserKeySpecifier = (
  | 'businessAccountId'
  | 'pageId'
  | 'pageScopedUserId'
  | 'userId'
  | FbPageUserKeySpecifier
)[];
export type FbPageUserFieldPolicy = {
  businessAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  pageScopedUserId?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FbPageUserNotFoundErrorKeySpecifier = (
  | 'message'
  | 'pageId'
  | 'pageScopedUserId'
  | FbPageUserNotFoundErrorKeySpecifier
)[];
export type FbPageUserNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  pageId?: FieldPolicy<any> | FieldReadFunction<any>;
  pageScopedUserId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FixedShippingRateKeySpecifier = ('id' | 'price' | 'shop' | 'shopId' | FixedShippingRateKeySpecifier)[];
export type FixedShippingRateFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FulfillOrderShipmentLineItemPayloadKeySpecifier = (
  | 'errors'
  | 'orderShipmentLineItem'
  | FulfillOrderShipmentLineItemPayloadKeySpecifier
)[];
export type FulfillOrderShipmentLineItemPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type IdentityKeySpecifier = (
  | 'accessToken'
  | 'provider'
  | 'refreshToken'
  | 'social'
  | 'userId'
  | IdentityKeySpecifier
)[];
export type IdentityFieldPolicy = {
  accessToken?: FieldPolicy<any> | FieldReadFunction<any>;
  provider?: FieldPolicy<any> | FieldReadFunction<any>;
  refreshToken?: FieldPolicy<any> | FieldReadFunction<any>;
  social?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImageKeySpecifier = (
  | 'createdAt'
  | 'focusRegion'
  | 'format'
  | 'height'
  | 'id'
  | 'originalSrc'
  | 'shop'
  | 'shopId'
  | 'shopImages'
  | 'showImages'
  | 'thumbnailSrc'
  | 'transformedSrc'
  | 'updatedAt'
  | 'width'
  | ImageKeySpecifier
)[];
export type ImageFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  focusRegion?: FieldPolicy<any> | FieldReadFunction<any>;
  format?: FieldPolicy<any> | FieldReadFunction<any>;
  height?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  originalSrc?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopImages?: FieldPolicy<any> | FieldReadFunction<any>;
  showImages?: FieldPolicy<any> | FieldReadFunction<any>;
  thumbnailSrc?: FieldPolicy<any> | FieldReadFunction<any>;
  transformedSrc?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  width?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImageNotFoundErrorKeySpecifier = ('message' | ImageNotFoundErrorKeySpecifier)[];
export type ImageNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImageRegionKeySpecifier = ('height' | 'width' | 'x' | 'y' | ImageRegionKeySpecifier)[];
export type ImageRegionFieldPolicy = {
  height?: FieldPolicy<any> | FieldReadFunction<any>;
  width?: FieldPolicy<any> | FieldReadFunction<any>;
  x?: FieldPolicy<any> | FieldReadFunction<any>;
  y?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImageUploadKeySpecifier = (
  | 'filename'
  | 'focusRegion'
  | 'imageId'
  | 'uploadUrl'
  | ImageUploadKeySpecifier
)[];
export type ImageUploadFieldPolicy = {
  filename?: FieldPolicy<any> | FieldReadFunction<any>;
  focusRegion?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  uploadUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidAddressErrorKeySpecifier = (
  | 'address'
  | 'errors'
  | 'matchedAddress'
  | 'message'
  | InvalidAddressErrorKeySpecifier
)[];
export type InvalidAddressErrorFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  matchedAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidMaxReservableQuantityErrorKeySpecifier = (
  | 'message'
  | InvalidMaxReservableQuantityErrorKeySpecifier
)[];
export type InvalidMaxReservableQuantityErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidQuantityErrorKeySpecifier = ('message' | InvalidQuantityErrorKeySpecifier)[];
export type InvalidQuantityErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidReservationExpirationErrorKeySpecifier = (
  | 'expiresAt'
  | 'message'
  | InvalidReservationExpirationErrorKeySpecifier
)[];
export type InvalidReservationExpirationErrorFieldPolicy = {
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidReservationQuantityErrorKeySpecifier = (
  | 'message'
  | 'quantity'
  | InvalidReservationQuantityErrorKeySpecifier
)[];
export type InvalidReservationQuantityErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InvalidSlugErrorKeySpecifier = ('message' | InvalidSlugErrorKeySpecifier)[];
export type InvalidSlugErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemKeySpecifier = (
  | 'barcode'
  | 'cost'
  | 'createdAt'
  | 'dimensions'
  | 'id'
  | 'locationInventories'
  | 'maxReservable'
  | 'product'
  | 'productId'
  | 'quantity'
  | 'reservations'
  | 'shop'
  | 'shopId'
  | 'sku'
  | 'updatedAt'
  | 'variant'
  | 'variantId'
  | 'weight'
  | InventoryItemKeySpecifier
)[];
export type InventoryItemFieldPolicy = {
  barcode?: FieldPolicy<any> | FieldReadFunction<any>;
  cost?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  dimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventories?: FieldPolicy<any> | FieldReadFunction<any>;
  maxReservable?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  reservations?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  sku?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
  weight?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemNotFoundErrorKeySpecifier = (
  | 'inventoryItemId'
  | 'message'
  | InventoryItemNotFoundErrorKeySpecifier
)[];
export type InventoryItemNotFoundErrorFieldPolicy = {
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemQuantityChangedEventKeySpecifier = (
  | 'inventoryItemId'
  | 'quantity'
  | InventoryItemQuantityChangedEventKeySpecifier
)[];
export type InventoryItemQuantityChangedEventFieldPolicy = {
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByBarcodeConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | InventoryItemsByBarcodeConnectionKeySpecifier
)[];
export type InventoryItemsByBarcodeConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByBarcodeEdgeKeySpecifier = ('cursor' | 'node' | InventoryItemsByBarcodeEdgeKeySpecifier)[];
export type InventoryItemsByBarcodeEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByProductConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | InventoryItemsByProductConnectionKeySpecifier
)[];
export type InventoryItemsByProductConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByProductEdgeKeySpecifier = ('cursor' | 'node' | InventoryItemsByProductEdgeKeySpecifier)[];
export type InventoryItemsByProductEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | InventoryItemsByShopConnectionKeySpecifier
)[];
export type InventoryItemsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsByShopEdgeKeySpecifier = ('cursor' | 'node' | InventoryItemsByShopEdgeKeySpecifier)[];
export type InventoryItemsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsBySkuConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | InventoryItemsBySkuConnectionKeySpecifier
)[];
export type InventoryItemsBySkuConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsBySkuEdgeKeySpecifier = ('cursor' | 'node' | InventoryItemsBySkuEdgeKeySpecifier)[];
export type InventoryItemsBySkuEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | InventoryItemsConnectionKeySpecifier
)[];
export type InventoryItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InventoryItemsEdgeKeySpecifier = ('cursor' | 'node' | InventoryItemsEdgeKeySpecifier)[];
export type InventoryItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InviteShowAffiliatePayloadKeySpecifier = ('errors' | 'show' | InviteShowAffiliatePayloadKeySpecifier)[];
export type InviteShowAffiliatePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemAlreadyInCartErrorKeySpecifier = ('message' | ItemAlreadyInCartErrorKeySpecifier)[];
export type ItemAlreadyInCartErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LengthKeySpecifier = ('unit' | 'value' | LengthKeySpecifier)[];
export type LengthFieldPolicy = {
  unit?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LineItemsCountErrorKeySpecifier = ('message' | LineItemsCountErrorKeySpecifier)[];
export type LineItemsCountErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LinkFbPageUserPayloadKeySpecifier = ('errors' | 'fbPageUser' | LinkFbPageUserPayloadKeySpecifier)[];
export type LinkFbPageUserPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPageUser?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LivesConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | LivesConnectionKeySpecifier)[];
export type LivesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LivesEdgeKeySpecifier = ('cursor' | 'node' | LivesEdgeKeySpecifier)[];
export type LivesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesByInventoryItemConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | LocationInventoriesByInventoryItemConnectionKeySpecifier
)[];
export type LocationInventoriesByInventoryItemConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesByInventoryItemEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | LocationInventoriesByInventoryItemEdgeKeySpecifier
)[];
export type LocationInventoriesByInventoryItemEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesByShopLocationConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | LocationInventoriesByShopLocationConnectionKeySpecifier
)[];
export type LocationInventoriesByShopLocationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesByShopLocationEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | LocationInventoriesByShopLocationEdgeKeySpecifier
)[];
export type LocationInventoriesByShopLocationEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | LocationInventoriesConnectionKeySpecifier
)[];
export type LocationInventoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoriesEdgeKeySpecifier = ('cursor' | 'node' | LocationInventoriesEdgeKeySpecifier)[];
export type LocationInventoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoryKeySpecifier = (
  | 'id'
  | 'incoming'
  | 'inventoryItem'
  | 'inventoryItemId'
  | 'quantity'
  | 'reservations'
  | 'shopLocation'
  | 'shopLocationId'
  | 'stockLocation'
  | LocationInventoryKeySpecifier
)[];
export type LocationInventoryFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  incoming?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  reservations?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
  stockLocation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoryAlreadyExistsErrorKeySpecifier = (
  | 'inventoryItemId'
  | 'message'
  | 'shopLocationId'
  | LocationInventoryAlreadyExistsErrorKeySpecifier
)[];
export type LocationInventoryAlreadyExistsErrorFieldPolicy = {
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LocationInventoryNotFoundErrorKeySpecifier = (
  | 'locationInventoryId'
  | 'message'
  | LocationInventoryNotFoundErrorKeySpecifier
)[];
export type LocationInventoryNotFoundErrorFieldPolicy = {
  locationInventoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarkShopOrderAsFulfilledPayloadKeySpecifier = ('shopOrder' | MarkShopOrderAsFulfilledPayloadKeySpecifier)[];
export type MarkShopOrderAsFulfilledPayloadFieldPolicy = {
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarkShopOrderAsPickedPayloadKeySpecifier = (
  | 'errors'
  | 'shopOrder'
  | MarkShopOrderAsPickedPayloadKeySpecifier
)[];
export type MarkShopOrderAsPickedPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MoneyKeySpecifier = ('amount' | 'currency' | MoneyKeySpecifier)[];
export type MoneyFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MutationKeySpecifier = (
  | 'acceptAffiliateInvite'
  | 'addCartItemCustomization'
  | 'addLocationInventory'
  | 'addOptionValue'
  | 'addOrUpdateUserShoppingCategories'
  | 'addOrUpdateUserShoppingSubcategories'
  | 'addProductImages'
  | 'addShopImages'
  | 'addShowImage'
  | 'addUserImages'
  | 'addVariantCardToShow'
  | 'addVariantImages'
  | 'addVariantOptionValue'
  | 'addVariantToCart'
  | 'addVariantToCartPOS'
  | 'archiveProduct'
  | 'archiveProductVariant'
  | 'cancelCardReaderAction'
  | 'cancelOrder'
  | 'cancelOrderLineItems'
  | 'captureOrUpdateUserDemographic'
  | 'collectCashPaymentForOrder'
  | 'connectFbBusinessAccount'
  | 'createCheckoutFromCart'
  | 'createCheckoutFromCartPos'
  | 'createCustomerAddress'
  | 'createCustomerAddressPos'
  | 'createCustomerCard'
  | 'createCustomPackage'
  | 'createExternalAccount'
  | 'createExternalAccountWithDetails'
  | 'createImageUploads'
  | 'createInventoryItem'
  | 'createLinkToken'
  | 'createOption'
  | 'createOrderFromCheckout'
  | 'createOrderFromCheckoutPos'
  | 'createOrGetGuestCustomer'
  | 'createPackage'
  | 'createPaymentAccount'
  | 'createPaymentAccountOnboardingLink'
  | 'createPaymentAccountUpdateLink'
  | 'createProduct'
  | 'createProfileImageUploads'
  | 'createShop'
  | 'createShopCustomization'
  | 'createShow'
  | 'createStream'
  | 'createStripeBankAccountToken'
  | 'createVariant'
  | 'declineAffiliateInvite'
  | 'deleteCheckout'
  | 'deleteCustomerAddress'
  | 'deleteCustomerPaymentMethod'
  | 'deleteExternalAccount'
  | 'deleteInventoryItem'
  | 'deleteOption'
  | 'deletePackage'
  | 'deleteProduct'
  | 'deleteProductImage'
  | 'deleteVariant'
  | 'deleteVariantImage'
  | 'disableFbComments'
  | 'disconnectFbBusinessAccount'
  | 'enableFbComments'
  | 'exchangePublicToken'
  | 'fulfillOrderShipmentLineItem'
  | 'inviteShowAffiliate'
  | 'linkFbPageUser'
  | 'markShopOrderAsFulfilled'
  | 'markShopOrderAsPicked'
  | 'packItems'
  | 'printPackagePackingSlip'
  | 'printPackingSlip'
  | 'processCardReaderPaymentIntent'
  | 'publishProduct'
  | 'purchaseShippingLabel'
  | 'reconnectFbBusinessAccount'
  | 'releaseInventory'
  | 'removeItemFromCart'
  | 'removeItemFromCartPos'
  | 'removeLocationInventory'
  | 'removeOptionValue'
  | 'removeVariantOptionValue'
  | 'requestEmailVerification'
  | 'reserveInventory'
  | 'selectCheckoutShipmentShippingRate'
  | 'sendConfirmationEmailToCustomerPOS'
  | 'sendVerificationCode'
  | 'setupShop'
  | 'shipmentRates'
  | 'unarchiveProduct'
  | 'unfulfillOrderShipmentLineItem'
  | 'unpublishProduct'
  | 'updateCartItem'
  | 'updateCartItemCustomization'
  | 'updateCartItemPos'
  | 'updateCheckout'
  | 'updateCheckoutPos'
  | 'updateCustomer'
  | 'updateCustomerAddress'
  | 'updateEmailAddress'
  | 'updateExternalAccount'
  | 'updateImage'
  | 'updateInventoryItem'
  | 'updateLocationInventory'
  | 'updateOption'
  | 'updateOrderAddress'
  | 'updateOrderPaymentMethod'
  | 'updatePackage'
  | 'updatePassword'
  | 'updatePayment'
  | 'updatePhone'
  | 'updateProduct'
  | 'updateReservation'
  | 'updateReservationQuantity'
  | 'updateShop'
  | 'updateShopCategories'
  | 'updateShopSubcategories'
  | 'updateUserLiveExperience'
  | 'updateUserNames'
  | 'updateUserRole'
  | 'updateVariant'
  | 'verifyCode'
  | 'verifyUserLogin'
  | MutationKeySpecifier
)[];
export type MutationFieldPolicy = {
  acceptAffiliateInvite?: FieldPolicy<any> | FieldReadFunction<any>;
  addCartItemCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
  addLocationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  addOptionValue?: FieldPolicy<any> | FieldReadFunction<any>;
  addOrUpdateUserShoppingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  addOrUpdateUserShoppingSubcategories?: FieldPolicy<any> | FieldReadFunction<any>;
  addProductImages?: FieldPolicy<any> | FieldReadFunction<any>;
  addShopImages?: FieldPolicy<any> | FieldReadFunction<any>;
  addShowImage?: FieldPolicy<any> | FieldReadFunction<any>;
  addUserImages?: FieldPolicy<any> | FieldReadFunction<any>;
  addVariantCardToShow?: FieldPolicy<any> | FieldReadFunction<any>;
  addVariantImages?: FieldPolicy<any> | FieldReadFunction<any>;
  addVariantOptionValue?: FieldPolicy<any> | FieldReadFunction<any>;
  addVariantToCart?: FieldPolicy<any> | FieldReadFunction<any>;
  addVariantToCartPOS?: FieldPolicy<any> | FieldReadFunction<any>;
  archiveProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  archiveProductVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelCardReaderAction?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelOrderLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  captureOrUpdateUserDemographic?: FieldPolicy<any> | FieldReadFunction<any>;
  collectCashPaymentForOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  connectFbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  createCheckoutFromCart?: FieldPolicy<any> | FieldReadFunction<any>;
  createCheckoutFromCartPos?: FieldPolicy<any> | FieldReadFunction<any>;
  createCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createCustomerAddressPos?: FieldPolicy<any> | FieldReadFunction<any>;
  createCustomerCard?: FieldPolicy<any> | FieldReadFunction<any>;
  createCustomPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  createExternalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  createExternalAccountWithDetails?: FieldPolicy<any> | FieldReadFunction<any>;
  createImageUploads?: FieldPolicy<any> | FieldReadFunction<any>;
  createInventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  createLinkToken?: FieldPolicy<any> | FieldReadFunction<any>;
  createOption?: FieldPolicy<any> | FieldReadFunction<any>;
  createOrderFromCheckout?: FieldPolicy<any> | FieldReadFunction<any>;
  createOrderFromCheckoutPos?: FieldPolicy<any> | FieldReadFunction<any>;
  createOrGetGuestCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  createPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  createPaymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  createPaymentAccountOnboardingLink?: FieldPolicy<any> | FieldReadFunction<any>;
  createPaymentAccountUpdateLink?: FieldPolicy<any> | FieldReadFunction<any>;
  createProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  createProfileImageUploads?: FieldPolicy<any> | FieldReadFunction<any>;
  createShop?: FieldPolicy<any> | FieldReadFunction<any>;
  createShopCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
  createShow?: FieldPolicy<any> | FieldReadFunction<any>;
  createStream?: FieldPolicy<any> | FieldReadFunction<any>;
  createStripeBankAccountToken?: FieldPolicy<any> | FieldReadFunction<any>;
  createVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  declineAffiliateInvite?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteCheckout?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteCustomerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteExternalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteInventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteOption?: FieldPolicy<any> | FieldReadFunction<any>;
  deletePackage?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteProductImage?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteVariantImage?: FieldPolicy<any> | FieldReadFunction<any>;
  disableFbComments?: FieldPolicy<any> | FieldReadFunction<any>;
  disconnectFbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  enableFbComments?: FieldPolicy<any> | FieldReadFunction<any>;
  exchangePublicToken?: FieldPolicy<any> | FieldReadFunction<any>;
  fulfillOrderShipmentLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  inviteShowAffiliate?: FieldPolicy<any> | FieldReadFunction<any>;
  linkFbPageUser?: FieldPolicy<any> | FieldReadFunction<any>;
  markShopOrderAsFulfilled?: FieldPolicy<any> | FieldReadFunction<any>;
  markShopOrderAsPicked?: FieldPolicy<any> | FieldReadFunction<any>;
  packItems?: FieldPolicy<any> | FieldReadFunction<any>;
  printPackagePackingSlip?: FieldPolicy<any> | FieldReadFunction<any>;
  printPackingSlip?: FieldPolicy<any> | FieldReadFunction<any>;
  processCardReaderPaymentIntent?: FieldPolicy<any> | FieldReadFunction<any>;
  publishProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  purchaseShippingLabel?: FieldPolicy<any> | FieldReadFunction<any>;
  reconnectFbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  releaseInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  removeItemFromCart?: FieldPolicy<any> | FieldReadFunction<any>;
  removeItemFromCartPos?: FieldPolicy<any> | FieldReadFunction<any>;
  removeLocationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  removeOptionValue?: FieldPolicy<any> | FieldReadFunction<any>;
  removeVariantOptionValue?: FieldPolicy<any> | FieldReadFunction<any>;
  requestEmailVerification?: FieldPolicy<any> | FieldReadFunction<any>;
  reserveInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  selectCheckoutShipmentShippingRate?: FieldPolicy<any> | FieldReadFunction<any>;
  sendConfirmationEmailToCustomerPOS?: FieldPolicy<any> | FieldReadFunction<any>;
  sendVerificationCode?: FieldPolicy<any> | FieldReadFunction<any>;
  setupShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shipmentRates?: FieldPolicy<any> | FieldReadFunction<any>;
  unarchiveProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  unfulfillOrderShipmentLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  unpublishProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCartItemCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCartItemPos?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCheckout?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCheckoutPos?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  updateCustomerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  updateEmailAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  updateExternalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  updateImage?: FieldPolicy<any> | FieldReadFunction<any>;
  updateInventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  updateLocationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  updateOption?: FieldPolicy<any> | FieldReadFunction<any>;
  updateOrderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  updateOrderPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  updatePackage?: FieldPolicy<any> | FieldReadFunction<any>;
  updatePassword?: FieldPolicy<any> | FieldReadFunction<any>;
  updatePayment?: FieldPolicy<any> | FieldReadFunction<any>;
  updatePhone?: FieldPolicy<any> | FieldReadFunction<any>;
  updateProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  updateReservation?: FieldPolicy<any> | FieldReadFunction<any>;
  updateReservationQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  updateShop?: FieldPolicy<any> | FieldReadFunction<any>;
  updateShopCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  updateShopSubcategories?: FieldPolicy<any> | FieldReadFunction<any>;
  updateUserLiveExperience?: FieldPolicy<any> | FieldReadFunction<any>;
  updateUserNames?: FieldPolicy<any> | FieldReadFunction<any>;
  updateUserRole?: FieldPolicy<any> | FieldReadFunction<any>;
  updateVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  verifyCode?: FieldPolicy<any> | FieldReadFunction<any>;
  verifyUserLogin?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];
export type NodeFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NoItemsErrorKeySpecifier = ('checkoutId' | 'message' | NoItemsErrorKeySpecifier)[];
export type NoItemsErrorFieldPolicy = {
  checkoutId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionKeySpecifier = (
  | 'id'
  | 'name'
  | 'optionValues'
  | 'order'
  | 'product'
  | 'productId'
  | 'required'
  | OptionKeySpecifier
)[];
export type OptionFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValues?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  required?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionNotFoundErrorKeySpecifier = ('message' | OptionNotFoundErrorKeySpecifier)[];
export type OptionNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | OptionsConnectionKeySpecifier)[];
export type OptionsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionsEdgeKeySpecifier = ('cursor' | 'node' | OptionsEdgeKeySpecifier)[];
export type OptionsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionValueKeySpecifier = (
  | 'id'
  | 'label'
  | 'option'
  | 'optionId'
  | 'order'
  | 'variants'
  | OptionValueKeySpecifier
)[];
export type OptionValueFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  option?: FieldPolicy<any> | FieldReadFunction<any>;
  optionId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionValuesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OptionValuesConnectionKeySpecifier
)[];
export type OptionValuesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OptionValuesEdgeKeySpecifier = ('cursor' | 'node' | OptionValuesEdgeKeySpecifier)[];
export type OptionValuesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderKeySpecifier = (
  | 'billingAddress'
  | 'cancelledAt'
  | 'closed'
  | 'closedAt'
  | 'createdAt'
  | 'currency'
  | 'currentSalesTaxTotal'
  | 'currentSubtotal'
  | 'currentTotal'
  | 'customer'
  | 'customerId'
  | 'email'
  | 'id'
  | 'name'
  | 'orderFulfilmentlineItems'
  | 'orderLineItems'
  | 'orderNumber'
  | 'orderShipments'
  | 'paid'
  | 'payments'
  | 'phone'
  | 'refundedTotal'
  | 'salesTaxTotal'
  | 'shippingAddress'
  | 'shippingTotal'
  | 'shopOrders'
  | 'subtotal'
  | 'total'
  | 'updatedAt'
  | OrderKeySpecifier
)[];
export type OrderFieldPolicy = {
  billingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelledAt?: FieldPolicy<any> | FieldReadFunction<any>;
  closed?: FieldPolicy<any> | FieldReadFunction<any>;
  closedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currentSalesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  currentSubtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  currentTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  email?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  orderFulfilmentlineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  orderNumber?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipments?: FieldPolicy<any> | FieldReadFunction<any>;
  paid?: FieldPolicy<any> | FieldReadFunction<any>;
  payments?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  refundedTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  subtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  total?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderFulfilmentLineItemKeySpecifier = (
  | 'clone'
  | 'createdAt'
  | 'id'
  | 'order'
  | 'orderId'
  | 'orderLineItem'
  | 'orderLineItemId'
  | 'orderPackage'
  | 'orderPackageId'
  | 'orderShipmentLineItem'
  | 'orderShipmentLineItemId'
  | 'quantity'
  | 'shopOrder'
  | 'shopOrderId'
  | 'status'
  | 'updatedAt'
  | OrderFulfilmentLineItemKeySpecifier
)[];
export type OrderFulfilmentLineItemFieldPolicy = {
  clone?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackageId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderFulfilmentlineItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderFulfilmentlineItemsConnectionKeySpecifier
)[];
export type OrderFulfilmentlineItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderFulfilmentlineItemsEdgeKeySpecifier = ('cursor' | 'node' | OrderFulfilmentlineItemsEdgeKeySpecifier)[];
export type OrderFulfilmentlineItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemKeySpecifier = (
  | 'createdAt'
  | 'currency'
  | 'currentQuantity'
  | 'customizations'
  | 'id'
  | 'name'
  | 'order'
  | 'orderId'
  | 'orderShipmentLineItems'
  | 'quantity'
  | 'reservationId'
  | 'shopOrder'
  | 'shopOrderId'
  | 'sku'
  | 'status'
  | 'unitPrice'
  | 'updatedAt'
  | 'variant'
  | 'variantId'
  | OrderLineItemKeySpecifier
)[];
export type OrderLineItemFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currentQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  customizations?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  reservationId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  sku?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  unitPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemCustomizationKeySpecifier = (
  | 'customizationOption'
  | 'customizationOptionId'
  | 'index'
  | 'orderLineItem'
  | 'orderLineItemId'
  | 'value'
  | OrderLineItemCustomizationKeySpecifier
)[];
export type OrderLineItemCustomizationFieldPolicy = {
  customizationOption?: FieldPolicy<any> | FieldReadFunction<any>;
  customizationOptionId?: FieldPolicy<any> | FieldReadFunction<any>;
  index?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemCustomizationsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderLineItemCustomizationsConnectionKeySpecifier
)[];
export type OrderLineItemCustomizationsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemCustomizationsConnectionConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderLineItemCustomizationsConnectionConnectionKeySpecifier
)[];
export type OrderLineItemCustomizationsConnectionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemCustomizationsConnectionEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | OrderLineItemCustomizationsConnectionEdgeKeySpecifier
)[];
export type OrderLineItemCustomizationsConnectionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemCustomizationsEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | OrderLineItemCustomizationsEdgeKeySpecifier
)[];
export type OrderLineItemCustomizationsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderLineItemsConnectionKeySpecifier
)[];
export type OrderLineItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderLineItemsEdgeKeySpecifier = ('cursor' | 'node' | OrderLineItemsEdgeKeySpecifier)[];
export type OrderLineItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderPackageKeySpecifier = (
  | 'createdAt'
  | 'currency'
  | 'deliveryDays'
  | 'dimensions'
  | 'estimatedDeliveryDate'
  | 'id'
  | 'isCustomPackage'
  | 'orderFulfilmentLineItems'
  | 'orderId'
  | 'orderShipmentId'
  | 'packingSlipUrl'
  | 'packingSlipUrlExpiry'
  | 'payoutDifference'
  | 'payoutDifferenceMoney'
  | 'primaryWeight'
  | 'secondaryWeight'
  | 'shipmentTrackingId'
  | 'shippingCarrierPackage'
  | 'shippingLabelPriceMoney'
  | 'shippingLabelUrl'
  | 'shippingProvider'
  | 'shippingProviderRateExternalId'
  | 'shippingProviderRefundExternalId'
  | 'shippingProviderTrackingUrl'
  | 'shippingProviderTransactionExternalId'
  | 'shippingUserPackage'
  | 'shippingUserPackageId'
  | 'shippoOrderId'
  | 'shopOrderId'
  | 'status'
  | 'totalWeight'
  | OrderPackageKeySpecifier
)[];
export type OrderPackageFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  deliveryDays?: FieldPolicy<any> | FieldReadFunction<any>;
  dimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedDeliveryDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isCustomPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  orderFulfilmentLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentId?: FieldPolicy<any> | FieldReadFunction<any>;
  packingSlipUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  packingSlipUrlExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
  payoutDifference?: FieldPolicy<any> | FieldReadFunction<any>;
  payoutDifferenceMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  primaryWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  secondaryWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  shipmentTrackingId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingLabelPriceMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingLabelUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProvider?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProviderRateExternalId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProviderRefundExternalId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProviderTrackingUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProviderTransactionExternalId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingUserPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingUserPackageId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippoOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  totalWeight?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderPackagesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderPackagesConnectionKeySpecifier
)[];
export type OrderPackagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderPackagesEdgeKeySpecifier = ('cursor' | 'node' | OrderPackagesEdgeKeySpecifier)[];
export type OrderPackagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrdersByCustomerConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrdersByCustomerConnectionKeySpecifier
)[];
export type OrdersByCustomerConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrdersByCustomerEdgeKeySpecifier = ('cursor' | 'node' | OrdersByCustomerEdgeKeySpecifier)[];
export type OrdersByCustomerEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrdersConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | OrdersConnectionKeySpecifier)[];
export type OrdersConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrdersEdgeKeySpecifier = ('cursor' | 'node' | OrdersEdgeKeySpecifier)[];
export type OrdersEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentKeySpecifier = (
  | 'currency'
  | 'deliveryDays'
  | 'destinationAddress'
  | 'estimatedDeliveryDate'
  | 'id'
  | 'order'
  | 'orderId'
  | 'orderShipmentLineItems'
  | 'shippingMethod'
  | 'shippingMethodId'
  | 'shippingPrice'
  | 'shippingTax'
  | 'shopOrder'
  | 'shopOrderId'
  | 'sourceAddress'
  | 'sourceShopLocation'
  | 'sourceShopLocationId'
  | 'taxCollected'
  | OrderShipmentKeySpecifier
)[];
export type OrderShipmentFieldPolicy = {
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  deliveryDays?: FieldPolicy<any> | FieldReadFunction<any>;
  destinationAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedDeliveryDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTax?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceShopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceShopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCollected?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentLineItemKeySpecifier = (
  | 'currency'
  | 'fulfilledQuantity'
  | 'id'
  | 'orderLineItem'
  | 'orderLineItemId'
  | 'orderShipment'
  | 'orderShipmentId'
  | 'taxCollected'
  | 'totalQuantity'
  | OrderShipmentLineItemKeySpecifier
)[];
export type OrderShipmentLineItemFieldPolicy = {
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  fulfilledQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipment?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentId?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCollected?: FieldPolicy<any> | FieldReadFunction<any>;
  totalQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentLineItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderShipmentLineItemsConnectionKeySpecifier
)[];
export type OrderShipmentLineItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentLineItemsEdgeKeySpecifier = ('cursor' | 'node' | OrderShipmentLineItemsEdgeKeySpecifier)[];
export type OrderShipmentLineItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsByOrderConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderShipmentsByOrderConnectionKeySpecifier
)[];
export type OrderShipmentsByOrderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsByOrderEdgeKeySpecifier = ('cursor' | 'node' | OrderShipmentsByOrderEdgeKeySpecifier)[];
export type OrderShipmentsByOrderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsByShopOrderConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderShipmentsByShopOrderConnectionKeySpecifier
)[];
export type OrderShipmentsByShopOrderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsByShopOrderEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | OrderShipmentsByShopOrderEdgeKeySpecifier
)[];
export type OrderShipmentsByShopOrderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | OrderShipmentsConnectionKeySpecifier
)[];
export type OrderShipmentsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderShipmentsEdgeKeySpecifier = ('cursor' | 'node' | OrderShipmentsEdgeKeySpecifier)[];
export type OrderShipmentsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OutOfStockErrorKeySpecifier = (
  | 'inventoryItemId'
  | 'locationInventoryIds'
  | 'message'
  | 'quantity'
  | OutOfStockErrorKeySpecifier
)[];
export type OutOfStockErrorFieldPolicy = {
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventoryIds?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PackItemsPayloadKeySpecifier = ('errors' | 'orderPackage' | PackItemsPayloadKeySpecifier)[];
export type PackItemsPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PageInfoKeySpecifier = (
  | 'endCursor'
  | 'hasNextPage'
  | 'hasPreviousPage'
  | 'startCursor'
  | PageInfoKeySpecifier
)[];
export type PageInfoFieldPolicy = {
  endCursor?: FieldPolicy<any> | FieldReadFunction<any>;
  hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
  hasPreviousPage?: FieldPolicy<any> | FieldReadFunction<any>;
  startCursor?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PagesConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | PagesConnectionKeySpecifier)[];
export type PagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PagesEdgeKeySpecifier = ('cursor' | 'node' | PagesEdgeKeySpecifier)[];
export type PagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ParentServicelevelKeySpecifier = (
  | 'extendedToken'
  | 'name'
  | 'terms'
  | 'token'
  | ParentServicelevelKeySpecifier
)[];
export type ParentServicelevelFieldPolicy = {
  extendedToken?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  terms?: FieldPolicy<any> | FieldReadFunction<any>;
  token?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentKeySpecifier = (
  | 'amount'
  | 'applicationFee'
  | 'cardDeclineCode'
  | 'createdAt'
  | 'currency'
  | 'customer'
  | 'customerId'
  | 'customerPaymentMethod'
  | 'customerPaymentMethodId'
  | 'errorCode'
  | 'id'
  | 'orders'
  | 'paymentProviderFee'
  | 'salesTaxAmount'
  | 'shippingAmount'
  | 'status'
  | PaymentKeySpecifier
)[];
export type PaymentFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  cardDeclineCode?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  orders?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountKeySpecifier = (
  | 'email'
  | 'externalAccounts'
  | 'id'
  | 'paymentProvider'
  | 'payoutsEnabled'
  | 'providerAccountId'
  | 'shop'
  | 'shopId'
  | 'status'
  | PaymentAccountKeySpecifier
)[];
export type PaymentAccountFieldPolicy = {
  email?: FieldPolicy<any> | FieldReadFunction<any>;
  externalAccounts?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProvider?: FieldPolicy<any> | FieldReadFunction<any>;
  payoutsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  providerAccountId?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountAlreadyExistsErrorKeySpecifier = ('message' | PaymentAccountAlreadyExistsErrorKeySpecifier)[];
export type PaymentAccountAlreadyExistsErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountLinkKeySpecifier = (
  | 'createdAt'
  | 'expiresAt'
  | 'type'
  | 'url'
  | PaymentAccountLinkKeySpecifier
)[];
export type PaymentAccountLinkFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
  url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountNotFoundErrorKeySpecifier = ('message' | PaymentAccountNotFoundErrorKeySpecifier)[];
export type PaymentAccountNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | PaymentAccountsByShopConnectionKeySpecifier
)[];
export type PaymentAccountsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsByShopEdgeKeySpecifier = ('cursor' | 'node' | PaymentAccountsByShopEdgeKeySpecifier)[];
export type PaymentAccountsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsByShopSlugConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | PaymentAccountsByShopSlugConnectionKeySpecifier
)[];
export type PaymentAccountsByShopSlugConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsByShopSlugEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | PaymentAccountsByShopSlugEdgeKeySpecifier
)[];
export type PaymentAccountsByShopSlugEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | PaymentAccountsConnectionKeySpecifier
)[];
export type PaymentAccountsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentAccountsEdgeKeySpecifier = ('cursor' | 'node' | PaymentAccountsEdgeKeySpecifier)[];
export type PaymentAccountsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentErrorKeySpecifier = ('cardDeclineCode' | 'errorCode' | 'message' | PaymentErrorKeySpecifier)[];
export type PaymentErrorFieldPolicy = {
  cardDeclineCode?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | PaymentsConnectionKeySpecifier)[];
export type PaymentsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PaymentsEdgeKeySpecifier = ('cursor' | 'node' | PaymentsEdgeKeySpecifier)[];
export type PaymentsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PhoneNumberVerificationResponseKeySpecifier = (
  | 'message'
  | 'success'
  | PhoneNumberVerificationResponseKeySpecifier
)[];
export type PhoneNumberVerificationResponseFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PickupShippingRateKeySpecifier = ('id' | 'shop' | 'shopId' | PickupShippingRateKeySpecifier)[];
export type PickupShippingRateFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PlaidLinkKeySpecifier = (
  | 'accessToken'
  | 'id'
  | 'shop'
  | 'shopId'
  | 'user'
  | 'userId'
  | PlaidLinkKeySpecifier
)[];
export type PlaidLinkFieldPolicy = {
  accessToken?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PricesKeySpecifier = (
  | 'basePrice'
  | 'currency'
  | 'price'
  | 'retailPrice'
  | 'salePrice'
  | PricesKeySpecifier
)[];
export type PricesFieldPolicy = {
  basePrice?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  retailPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  salePrice?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PrintPackagePackingSlipPayloadKeySpecifier = (
  | 'orderPackage'
  | PrintPackagePackingSlipPayloadKeySpecifier
)[];
export type PrintPackagePackingSlipPayloadFieldPolicy = {
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PrintPackingSlipPayloadKeySpecifier = ('errors' | 'shopOrder' | PrintPackingSlipPayloadKeySpecifier)[];
export type PrintPackingSlipPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProcessCardReaderPaymentIntentPayloadKeySpecifier = (
  | 'order'
  | ProcessCardReaderPaymentIntentPayloadKeySpecifier
)[];
export type ProcessCardReaderPaymentIntentPayloadFieldPolicy = {
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductKeySpecifier = (
  | 'category'
  | 'categoryId'
  | 'createdAt'
  | 'defaultImage'
  | 'defaultImageId'
  | 'defaultVariant'
  | 'defaultVariantId'
  | 'description'
  | 'descriptionText'
  | 'id'
  | 'name'
  | 'options'
  | 'productImages'
  | 'productPrices'
  | 'quantity'
  | 'shop'
  | 'shopId'
  | 'slug'
  | 'status'
  | 'updatedAt'
  | 'variants'
  | ProductKeySpecifier
)[];
export type ProductFieldPolicy = {
  category?: FieldPolicy<any> | FieldReadFunction<any>;
  categoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultImage?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultImageId?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultVariantId?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  descriptionText?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  options?: FieldPolicy<any> | FieldReadFunction<any>;
  productImages?: FieldPolicy<any> | FieldReadFunction<any>;
  productPrices?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductAlreadyArchivedErrorKeySpecifier = ('message' | ProductAlreadyArchivedErrorKeySpecifier)[];
export type ProductAlreadyArchivedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductAlreadyPublishedErrorKeySpecifier = ('message' | ProductAlreadyPublishedErrorKeySpecifier)[];
export type ProductAlreadyPublishedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductArchivedErrorKeySpecifier = ('message' | ProductArchivedErrorKeySpecifier)[];
export type ProductArchivedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductImageKeySpecifier = (
  | 'default'
  | 'id'
  | 'image'
  | 'imageId'
  | 'order'
  | 'product'
  | 'productId'
  | ProductImageKeySpecifier
)[];
export type ProductImageFieldPolicy = {
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductImagesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ProductImagesConnectionKeySpecifier
)[];
export type ProductImagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductImagesEdgeKeySpecifier = ('cursor' | 'node' | ProductImagesEdgeKeySpecifier)[];
export type ProductImagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductInventoryQuantityChangedEventKeySpecifier = (
  | 'productId'
  | 'quantity'
  | ProductInventoryQuantityChangedEventKeySpecifier
)[];
export type ProductInventoryQuantityChangedEventFieldPolicy = {
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductNotArchivedErrorKeySpecifier = ('message' | ProductNotArchivedErrorKeySpecifier)[];
export type ProductNotArchivedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductNotFoundErrorKeySpecifier = ('message' | ProductNotFoundErrorKeySpecifier)[];
export type ProductNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductNotPublishedErrorKeySpecifier = ('message' | ProductNotPublishedErrorKeySpecifier)[];
export type ProductNotPublishedErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductPricesKeySpecifier = (
  | 'currency'
  | 'maxPrice'
  | 'maxRetailPrice'
  | 'minPrice'
  | 'minRetailPrice'
  | ProductPricesKeySpecifier
)[];
export type ProductPricesFieldPolicy = {
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  maxRetailPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  minPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  minRetailPrice?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ProductsByShopConnectionKeySpecifier
)[];
export type ProductsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductsByShopEdgeKeySpecifier = ('cursor' | 'node' | ProductsByShopEdgeKeySpecifier)[];
export type ProductsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ProductsConnectionKeySpecifier)[];
export type ProductsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductsEdgeKeySpecifier = ('cursor' | 'node' | ProductsEdgeKeySpecifier)[];
export type ProductsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProductSlugAlreadyExistsErrorKeySpecifier = ('message' | ProductSlugAlreadyExistsErrorKeySpecifier)[];
export type ProductSlugAlreadyExistsErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProfileImageKeySpecifier = (
  | 'createdAt'
  | 'focusRegion'
  | 'format'
  | 'height'
  | 'id'
  | 'updatedAt'
  | 'user'
  | 'userId'
  | 'userImages'
  | 'width'
  | ProfileImageKeySpecifier
)[];
export type ProfileImageFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  focusRegion?: FieldPolicy<any> | FieldReadFunction<any>;
  format?: FieldPolicy<any> | FieldReadFunction<any>;
  height?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
  userImages?: FieldPolicy<any> | FieldReadFunction<any>;
  width?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ProfileImageUploadKeySpecifier = (
  | 'filename'
  | 'focusRegion'
  | 'profileImageId'
  | 'uploadUrl'
  | ProfileImageUploadKeySpecifier
)[];
export type ProfileImageUploadFieldPolicy = {
  filename?: FieldPolicy<any> | FieldReadFunction<any>;
  focusRegion?: FieldPolicy<any> | FieldReadFunction<any>;
  profileImageId?: FieldPolicy<any> | FieldReadFunction<any>;
  uploadUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PublishProductPayloadKeySpecifier = ('errors' | 'product' | PublishProductPayloadKeySpecifier)[];
export type PublishProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PurchaseShippingLabelPayloadKeySpecifier = (
  | 'errors'
  | 'shopOrder'
  | PurchaseShippingLabelPayloadKeySpecifier
)[];
export type PurchaseShippingLabelPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type QuantityKeySpecifier = ('available' | 'reserved' | 'total' | QuantityKeySpecifier)[];
export type QuantityFieldPolicy = {
  available?: FieldPolicy<any> | FieldReadFunction<any>;
  reserved?: FieldPolicy<any> | FieldReadFunction<any>;
  total?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type QueryKeySpecifier = (
  | 'allShoppingCategories'
  | 'anyShopBySlug'
  | 'cardReaderStatus'
  | 'cart'
  | 'cartItem'
  | 'cartItemsByCart'
  | 'cartsByCustomer'
  | 'category'
  | 'categoryBySlug'
  | 'categoryTree'
  | 'checkout'
  | 'checkoutsByCart'
  | 'checkoutsByCustomer'
  | 'customer'
  | 'customerAddress'
  | 'customerAddressesByCustomer'
  | 'customerByUser'
  | 'customerPaymentMethod'
  | 'customerPaymentMethodsByCustomer'
  | 'externalAccount'
  | 'externalAccountsByPaymentAccount'
  | 'fbBusinessAccount'
  | 'fbBusinessAccountByShop'
  | 'fbCommentsSession'
  | 'fbCommentsSessionByLive'
  | 'fbCommentsSessionByShow'
  | 'fbPagesByShop'
  | 'fbPageUserByComment'
  | 'image'
  | 'inventoryItem'
  | 'inventoryItemByVariant'
  | 'inventoryItemsByBarcode'
  | 'inventoryItemsByProduct'
  | 'inventoryItemsByShop'
  | 'inventoryItemsBySku'
  | 'locationInventoriesByInventoryItem'
  | 'locationInventoriesByShopLocation'
  | 'locationInventory'
  | 'order'
  | 'orderPackage'
  | 'ordersByCustomer'
  | 'orderShipment'
  | 'orderShipmentsByOrder'
  | 'orderShipmentsByShopOrder'
  | 'payment'
  | 'paymentAccount'
  | 'paymentAccountsByShop'
  | 'paymentAccountsByShopSlug'
  | 'product'
  | 'productBySlug'
  | 'productsByShop'
  | 'reservation'
  | 'reservationsByInventoryItem'
  | 'reservationsByLocationInventory'
  | 'searchCategories'
  | 'searchOrders'
  | 'searchProducts'
  | 'searchProductsByShop'
  | 'searchShopOrdersByShop'
  | 'searchShops'
  | 'searchShows'
  | 'searchShowsByShop'
  | 'searchTaxCategories'
  | 'sellerCategories'
  | 'sellerSubCategories'
  | 'shippingCarrierAccount'
  | 'shippingCarrierAccountsByShop'
  | 'shippingCarrierPackage'
  | 'shippingCarrierPackagesByShippingCarrier'
  | 'shippingCarrierService'
  | 'shippingCarrierServicesByShippingCarrier'
  | 'shippingMethod'
  | 'shippingMethodsByShippingProfile'
  | 'shippingMethodsByShippingProfileGroup'
  | 'shippingMethodsByShippingZone'
  | 'shippingPackagesForShop'
  | 'shippingProfile'
  | 'shippingProfileGroup'
  | 'shippingProfileGroupsByProfile'
  | 'shippingProfilesByShop'
  | 'shippingRate'
  | 'shippingZone'
  | 'shippingZonesByGroup'
  | 'shop'
  | 'shopBySlug'
  | 'shopLocation'
  | 'shopLocationsByShop'
  | 'shopOrder'
  | 'shopOrdersByOrder'
  | 'shopOrdersByShop'
  | 'shopPayment'
  | 'shoppingSubcategoriesByIds'
  | 'shops'
  | 'show'
  | 'showBySlug'
  | 'showCard'
  | 'showCardsByShow'
  | 'showCardsByShowSlug'
  | 'shows'
  | 'showsByShop'
  | 'showsByShopSlug'
  | 'stream'
  | 'streams'
  | 'taxCategories'
  | 'taxCategoriesByCategory'
  | 'taxCategory'
  | 'user'
  | 'userByUsername'
  | 'usersByEmail'
  | 'userShippingPackagesForShop'
  | 'userShoppingCategories'
  | 'userShoppingSubcategories'
  | 'validateAddress'
  | 'validateBarcode'
  | 'variant'
  | 'variantsByProduct'
  | 'viewer'
  | 'viewerCartByShop'
  | 'viewerCartByShopSlug'
  | 'viewerCartItems'
  | 'viewerCartItemsByShop'
  | 'viewerCartItemsByShopSlug'
  | 'viewerCheckoutsByShop'
  | 'viewerCheckoutsByShopSlug'
  | QueryKeySpecifier
)[];
export type QueryFieldPolicy = {
  allShoppingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  anyShopBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  cardReaderStatus?: FieldPolicy<any> | FieldReadFunction<any>;
  cart?: FieldPolicy<any> | FieldReadFunction<any>;
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  cartItemsByCart?: FieldPolicy<any> | FieldReadFunction<any>;
  cartsByCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  category?: FieldPolicy<any> | FieldReadFunction<any>;
  categoryBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  categoryTree?: FieldPolicy<any> | FieldReadFunction<any>;
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutsByCart?: FieldPolicy<any> | FieldReadFunction<any>;
  checkoutsByCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  customerAddressesByCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerByUser?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethodsByCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  externalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  externalAccountsByPaymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccountByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSession?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSessionByLive?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSessionByShow?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPagesByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPageUserByComment?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemByVariant?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemsByBarcode?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemsByProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemsBySku?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventoriesByInventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventoriesByShopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  ordersByCustomer?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipment?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentsByOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentsByShopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccountsByShopSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  productsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  reservation?: FieldPolicy<any> | FieldReadFunction<any>;
  reservationsByInventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  reservationsByLocationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  searchCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  searchOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  searchProducts?: FieldPolicy<any> | FieldReadFunction<any>;
  searchProductsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  searchShopOrdersByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  searchShops?: FieldPolicy<any> | FieldReadFunction<any>;
  searchShows?: FieldPolicy<any> | FieldReadFunction<any>;
  searchShowsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  searchTaxCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  sellerCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  sellerSubCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierAccountsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackagesByShippingCarrier?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierService?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierServicesByShippingCarrier?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethodsByShippingProfile?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethodsByShippingProfileGroup?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethodsByShippingZone?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingPackagesForShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfile?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileGroup?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileGroupsByProfile?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfilesByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingRate?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZone?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZonesByGroup?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocationsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrdersByOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrdersByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingSubcategoriesByIds?: FieldPolicy<any> | FieldReadFunction<any>;
  shops?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  showCard?: FieldPolicy<any> | FieldReadFunction<any>;
  showCardsByShow?: FieldPolicy<any> | FieldReadFunction<any>;
  showCardsByShowSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  shows?: FieldPolicy<any> | FieldReadFunction<any>;
  showsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  showsByShopSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  stream?: FieldPolicy<any> | FieldReadFunction<any>;
  streams?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategoriesByCategory?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategory?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userByUsername?: FieldPolicy<any> | FieldReadFunction<any>;
  usersByEmail?: FieldPolicy<any> | FieldReadFunction<any>;
  userShippingPackagesForShop?: FieldPolicy<any> | FieldReadFunction<any>;
  userShoppingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  userShoppingSubcategories?: FieldPolicy<any> | FieldReadFunction<any>;
  validateAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  validateBarcode?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantsByProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  viewer?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCartByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCartByShopSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCartItems?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCartItemsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCartItemsByShopSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCheckoutsByShop?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCheckoutsByShopSlug?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RateKeySpecifier = (
  | 'amount'
  | 'amountLocal'
  | 'arrivesBy'
  | 'attributes'
  | 'carrierAccount'
  | 'currency'
  | 'currencyLocal'
  | 'durationTerms'
  | 'estimatedDays'
  | 'includedInsurancePrice'
  | 'messages'
  | 'objectCreated'
  | 'objectId'
  | 'objectOwner'
  | 'provider'
  | 'providerImage200'
  | 'providerImage75'
  | 'servicelevel'
  | 'shipment'
  | 'test'
  | 'zone'
  | RateKeySpecifier
)[];
export type RateFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  amountLocal?: FieldPolicy<any> | FieldReadFunction<any>;
  arrivesBy?: FieldPolicy<any> | FieldReadFunction<any>;
  attributes?: FieldPolicy<any> | FieldReadFunction<any>;
  carrierAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyLocal?: FieldPolicy<any> | FieldReadFunction<any>;
  durationTerms?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedDays?: FieldPolicy<any> | FieldReadFunction<any>;
  includedInsurancePrice?: FieldPolicy<any> | FieldReadFunction<any>;
  messages?: FieldPolicy<any> | FieldReadFunction<any>;
  objectCreated?: FieldPolicy<any> | FieldReadFunction<any>;
  objectId?: FieldPolicy<any> | FieldReadFunction<any>;
  objectOwner?: FieldPolicy<any> | FieldReadFunction<any>;
  provider?: FieldPolicy<any> | FieldReadFunction<any>;
  providerImage200?: FieldPolicy<any> | FieldReadFunction<any>;
  providerImage75?: FieldPolicy<any> | FieldReadFunction<any>;
  servicelevel?: FieldPolicy<any> | FieldReadFunction<any>;
  shipment?: FieldPolicy<any> | FieldReadFunction<any>;
  test?: FieldPolicy<any> | FieldReadFunction<any>;
  zone?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReconnectFbBusinessAccountPayloadKeySpecifier = (
  | 'errors'
  | 'fbBusinessAccount'
  | ReconnectFbBusinessAccountPayloadKeySpecifier
)[];
export type ReconnectFbBusinessAccountPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefundKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'payment'
  | 'paymentId'
  | 'reason'
  | 'shopRefunds'
  | 'status'
  | RefundKeySpecifier
)[];
export type RefundFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  shopRefunds?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefundsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | RefundsConnectionKeySpecifier)[];
export type RefundsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefundsEdgeKeySpecifier = ('cursor' | 'node' | RefundsEdgeKeySpecifier)[];
export type RefundsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReleaseInventoryPayloadKeySpecifier = ('errors' | 'reservation' | ReleaseInventoryPayloadKeySpecifier)[];
export type ReleaseInventoryPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  reservation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveItemFromCartPayloadKeySpecifier = ('cartItem' | RemoveItemFromCartPayloadKeySpecifier)[];
export type RemoveItemFromCartPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveItemFromCartPosPayloadKeySpecifier = ('cartItem' | RemoveItemFromCartPosPayloadKeySpecifier)[];
export type RemoveItemFromCartPosPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveLocationInventoryPayloadKeySpecifier = (
  | 'errors'
  | 'locationInventory'
  | RemoveLocationInventoryPayloadKeySpecifier
)[];
export type RemoveLocationInventoryPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveOptionValuePayloadKeySpecifier = ('errors' | 'optionValue' | RemoveOptionValuePayloadKeySpecifier)[];
export type RemoveOptionValuePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValue?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveVariantOptionValuePayloadKeySpecifier = ('variant' | RemoveVariantOptionValuePayloadKeySpecifier)[];
export type RemoveVariantOptionValuePayloadFieldPolicy = {
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RequestEmailVerificationPayloadKeySpecifier = (
  | 'emailVerificationResponse'
  | RequestEmailVerificationPayloadKeySpecifier
)[];
export type RequestEmailVerificationPayloadFieldPolicy = {
  emailVerificationResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationKeySpecifier = (
  | 'expiresAt'
  | 'id'
  | 'inventoryItem'
  | 'inventoryItemId'
  | 'quantity'
  | 'reason'
  | 'reservedQuantities'
  | ReservationKeySpecifier
)[];
export type ReservationFieldPolicy = {
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  reservedQuantities?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationNotFoundErrorKeySpecifier = (
  | 'message'
  | 'reservationId'
  | ReservationNotFoundErrorKeySpecifier
)[];
export type ReservationNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  reservationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsByInventoryItemConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ReservationsByInventoryItemConnectionKeySpecifier
)[];
export type ReservationsByInventoryItemConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsByInventoryItemEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ReservationsByInventoryItemEdgeKeySpecifier
)[];
export type ReservationsByInventoryItemEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsByLocationInventoryConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ReservationsByLocationInventoryConnectionKeySpecifier
)[];
export type ReservationsByLocationInventoryConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsByLocationInventoryEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ReservationsByLocationInventoryEdgeKeySpecifier
)[];
export type ReservationsByLocationInventoryEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ReservationsConnectionKeySpecifier
)[];
export type ReservationsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservationsEdgeKeySpecifier = ('cursor' | 'node' | ReservationsEdgeKeySpecifier)[];
export type ReservationsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservedQuantityKeySpecifier = (
  | 'locationInventory'
  | 'locationInventoryId'
  | 'quantity'
  | ReservedQuantityKeySpecifier
)[];
export type ReservedQuantityFieldPolicy = {
  locationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReserveInventoryPayloadKeySpecifier = ('errors' | 'reservation' | ReserveInventoryPayloadKeySpecifier)[];
export type ReserveInventoryPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  reservation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ResponseMessageKeySpecifier = ('code' | 'source' | 'text' | ResponseMessageKeySpecifier)[];
export type ResponseMessageFieldPolicy = {
  code?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
  text?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchCategoriesConnectionKeySpecifier
)[];
export type SearchCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchCategoriesEdgeKeySpecifier = ('cursor' | 'node' | SearchCategoriesEdgeKeySpecifier)[];
export type SearchCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchOrdersConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchOrdersConnectionKeySpecifier
)[];
export type SearchOrdersConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchOrdersEdgeKeySpecifier = ('cursor' | 'node' | SearchOrdersEdgeKeySpecifier)[];
export type SearchOrdersEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchProductsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchProductsByShopConnectionKeySpecifier
)[];
export type SearchProductsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchProductsByShopEdgeKeySpecifier = ('cursor' | 'node' | SearchProductsByShopEdgeKeySpecifier)[];
export type SearchProductsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchProductsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchProductsConnectionKeySpecifier
)[];
export type SearchProductsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchProductsEdgeKeySpecifier = ('cursor' | 'node' | SearchProductsEdgeKeySpecifier)[];
export type SearchProductsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShopOrdersByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchShopOrdersByShopConnectionKeySpecifier
)[];
export type SearchShopOrdersByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShopOrdersByShopEdgeKeySpecifier = ('cursor' | 'node' | SearchShopOrdersByShopEdgeKeySpecifier)[];
export type SearchShopOrdersByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShopsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | SearchShopsConnectionKeySpecifier)[];
export type SearchShopsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShopsEdgeKeySpecifier = ('cursor' | 'node' | SearchShopsEdgeKeySpecifier)[];
export type SearchShopsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShowsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchShowsByShopConnectionKeySpecifier
)[];
export type SearchShowsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShowsByShopEdgeKeySpecifier = ('cursor' | 'node' | SearchShowsByShopEdgeKeySpecifier)[];
export type SearchShowsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShowsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | SearchShowsConnectionKeySpecifier)[];
export type SearchShowsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchShowsEdgeKeySpecifier = ('cursor' | 'node' | SearchShowsEdgeKeySpecifier)[];
export type SearchShowsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchTaxCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SearchTaxCategoriesConnectionKeySpecifier
)[];
export type SearchTaxCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchTaxCategoriesEdgeKeySpecifier = ('cursor' | 'node' | SearchTaxCategoriesEdgeKeySpecifier)[];
export type SearchTaxCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SelectCheckoutShipmentShippingRatePayloadKeySpecifier = (
  | 'checkout'
  | 'errors'
  | SelectCheckoutShipmentShippingRatePayloadKeySpecifier
)[];
export type SelectCheckoutShipmentShippingRatePayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SelectOptionKeySpecifier = (
  | 'id'
  | 'name'
  | 'optionValues'
  | 'order'
  | 'product'
  | 'productId'
  | 'required'
  | SelectOptionKeySpecifier
)[];
export type SelectOptionFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValues?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  required?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SellerCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | SellerCategoriesConnectionKeySpecifier
)[];
export type SellerCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SellerCategoriesEdgeKeySpecifier = ('cursor' | 'node' | SellerCategoriesEdgeKeySpecifier)[];
export type SellerCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SendConfirmationEmailToCustomerPOSPayloadKeySpecifier = (
  | 'errors'
  | 'order'
  | SendConfirmationEmailToCustomerPOSPayloadKeySpecifier
)[];
export type SendConfirmationEmailToCustomerPOSPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SendVerificationCodePayloadKeySpecifier = (
  | 'phoneNumberVerificationResponse'
  | SendVerificationCodePayloadKeySpecifier
)[];
export type SendVerificationCodePayloadFieldPolicy = {
  phoneNumberVerificationResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ServiceLevelWithParentKeySpecifier = (
  | 'extendedToken'
  | 'name'
  | 'parentServicelevel'
  | 'terms'
  | 'token'
  | ServiceLevelWithParentKeySpecifier
)[];
export type ServiceLevelWithParentFieldPolicy = {
  extendedToken?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  parentServicelevel?: FieldPolicy<any> | FieldReadFunction<any>;
  terms?: FieldPolicy<any> | FieldReadFunction<any>;
  token?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetupShopPayloadKeySpecifier = ('errors' | 'shop' | SetupShopPayloadKeySpecifier)[];
export type SetupShopPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShipmentRatesPayloadKeySpecifier = ('errors' | 'rate' | ShipmentRatesPayloadKeySpecifier)[];
export type ShipmentRatesPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  rate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierAccountKeySpecifier = (
  | 'accountId'
  | 'carrierAccountExternalIds'
  | 'description'
  | 'id'
  | 'shop'
  | 'shopId'
  | ShippingCarrierAccountKeySpecifier
)[];
export type ShippingCarrierAccountFieldPolicy = {
  accountId?: FieldPolicy<any> | FieldReadFunction<any>;
  carrierAccountExternalIds?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierAccountsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierAccountsByShopConnectionKeySpecifier
)[];
export type ShippingCarrierAccountsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierAccountsByShopEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingCarrierAccountsByShopEdgeKeySpecifier
)[];
export type ShippingCarrierAccountsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackageKeySpecifier = (
  | 'description'
  | 'dimensions'
  | 'id'
  | 'imageUrl'
  | 'maxDimensions'
  | 'maxGirthAndLength'
  | 'maxWeight'
  | 'minDimensions'
  | 'minWeight'
  | 'name'
  | 'packageType'
  | 'shippingCarrierPackageServices'
  | 'shippingCarrierServices'
  | 'tag'
  | ShippingCarrierPackageKeySpecifier
)[];
export type ShippingCarrierPackageFieldPolicy = {
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  dimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  maxDimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  maxGirthAndLength?: FieldPolicy<any> | FieldReadFunction<any>;
  maxWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  minDimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  minWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  packageType?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackageServices?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierServices?: FieldPolicy<any> | FieldReadFunction<any>;
  tag?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackagesByShippingCarrierConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierPackagesByShippingCarrierConnectionKeySpecifier
)[];
export type ShippingCarrierPackagesByShippingCarrierConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackagesByShippingCarrierEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingCarrierPackagesByShippingCarrierEdgeKeySpecifier
)[];
export type ShippingCarrierPackagesByShippingCarrierEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackagesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierPackagesConnectionKeySpecifier
)[];
export type ShippingCarrierPackagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackagesEdgeKeySpecifier = ('cursor' | 'node' | ShippingCarrierPackagesEdgeKeySpecifier)[];
export type ShippingCarrierPackagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackageServiceKeySpecifier = (
  | 'maxWeight'
  | 'shippingCarrierPackage'
  | 'shippingCarrierPackageId'
  | 'shippingCarrierService'
  | 'shippingCarrierServiceId'
  | ShippingCarrierPackageServiceKeySpecifier
)[];
export type ShippingCarrierPackageServiceFieldPolicy = {
  maxWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackage?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackageId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierService?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierServiceId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackageServicesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierPackageServicesConnectionKeySpecifier
)[];
export type ShippingCarrierPackageServicesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierPackageServicesEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingCarrierPackageServicesEdgeKeySpecifier
)[];
export type ShippingCarrierPackageServicesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierServiceKeySpecifier = (
  | 'description'
  | 'domestic'
  | 'id'
  | 'international'
  | 'logoUrl'
  | 'maxGirthAndLength'
  | 'maxLength'
  | 'maxWeight'
  | 'name'
  | 'shippingCarrierPackages'
  | 'shippingCarrierPackageServices'
  | ShippingCarrierServiceKeySpecifier
)[];
export type ShippingCarrierServiceFieldPolicy = {
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  domestic?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  international?: FieldPolicy<any> | FieldReadFunction<any>;
  logoUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  maxGirthAndLength?: FieldPolicy<any> | FieldReadFunction<any>;
  maxLength?: FieldPolicy<any> | FieldReadFunction<any>;
  maxWeight?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackages?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierPackageServices?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierServicesByShippingCarrierConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierServicesByShippingCarrierConnectionKeySpecifier
)[];
export type ShippingCarrierServicesByShippingCarrierConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierServicesByShippingCarrierEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingCarrierServicesByShippingCarrierEdgeKeySpecifier
)[];
export type ShippingCarrierServicesByShippingCarrierEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierServicesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingCarrierServicesConnectionKeySpecifier
)[];
export type ShippingCarrierServicesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCarrierServicesEdgeKeySpecifier = ('cursor' | 'node' | ShippingCarrierServicesEdgeKeySpecifier)[];
export type ShippingCarrierServicesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingCustomerAddressNotFoundErrorKeySpecifier = (
  | 'message'
  | ShippingCustomerAddressNotFoundErrorKeySpecifier
)[];
export type ShippingCustomerAddressNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodKeySpecifier = (
  | 'default'
  | 'description'
  | 'id'
  | 'name'
  | 'shippingRate'
  | 'shippingRateId'
  | 'shippingZone'
  | 'shippingZoneId'
  | ShippingMethodKeySpecifier
)[];
export type ShippingMethodFieldPolicy = {
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingRate?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingRateId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZone?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZoneId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingProfileConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingMethodsByShippingProfileConnectionKeySpecifier
)[];
export type ShippingMethodsByShippingProfileConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingProfileEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingMethodsByShippingProfileEdgeKeySpecifier
)[];
export type ShippingMethodsByShippingProfileEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingProfileGroupConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingMethodsByShippingProfileGroupConnectionKeySpecifier
)[];
export type ShippingMethodsByShippingProfileGroupConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingProfileGroupEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingMethodsByShippingProfileGroupEdgeKeySpecifier
)[];
export type ShippingMethodsByShippingProfileGroupEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingZoneConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingMethodsByShippingZoneConnectionKeySpecifier
)[];
export type ShippingMethodsByShippingZoneConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsByShippingZoneEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingMethodsByShippingZoneEdgeKeySpecifier
)[];
export type ShippingMethodsByShippingZoneEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingMethodsConnectionKeySpecifier
)[];
export type ShippingMethodsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingMethodsEdgeKeySpecifier = ('cursor' | 'node' | ShippingMethodsEdgeKeySpecifier)[];
export type ShippingMethodsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingPackageResponseKeySpecifier = (
  | 'carrierPackages'
  | 'userPackages'
  | ShippingPackageResponseKeySpecifier
)[];
export type ShippingPackageResponseFieldPolicy = {
  carrierPackages?: FieldPolicy<any> | FieldReadFunction<any>;
  userPackages?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileKeySpecifier = (
  | 'default'
  | 'id'
  | 'name'
  | 'shippingProfileGroups'
  | 'shop'
  | 'shopId'
  | 'shopLocations'
  | 'variants'
  | ShippingProfileKeySpecifier
)[];
export type ShippingProfileFieldPolicy = {
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileGroups?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocations?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileGroupKeySpecifier = (
  | 'id'
  | 'shippingProfileId'
  | 'shippingZones'
  | 'shopLocations'
  | ShippingProfileGroupKeySpecifier
)[];
export type ShippingProfileGroupFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZones?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocations?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileGroupsByProfileConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingProfileGroupsByProfileConnectionKeySpecifier
)[];
export type ShippingProfileGroupsByProfileConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileGroupsByProfileEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ShippingProfileGroupsByProfileEdgeKeySpecifier
)[];
export type ShippingProfileGroupsByProfileEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileGroupsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingProfileGroupsConnectionKeySpecifier
)[];
export type ShippingProfileGroupsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileGroupsEdgeKeySpecifier = ('cursor' | 'node' | ShippingProfileGroupsEdgeKeySpecifier)[];
export type ShippingProfileGroupsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfileNotFoundErrorKeySpecifier = ('message' | ShippingProfileNotFoundErrorKeySpecifier)[];
export type ShippingProfileNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfilesByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingProfilesByShopConnectionKeySpecifier
)[];
export type ShippingProfilesByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfilesByShopEdgeKeySpecifier = ('cursor' | 'node' | ShippingProfilesByShopEdgeKeySpecifier)[];
export type ShippingProfilesByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfilesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingProfilesConnectionKeySpecifier
)[];
export type ShippingProfilesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingProfilesEdgeKeySpecifier = ('cursor' | 'node' | ShippingProfilesEdgeKeySpecifier)[];
export type ShippingProfilesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingRateKeySpecifier = ('id' | 'shopId' | ShippingRateKeySpecifier)[];
export type ShippingRateFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingRegionKeySpecifier = (
  | 'country'
  | 'restOfWorld'
  | 'shippingZone'
  | 'shippingZoneId'
  | 'stateProvinces'
  | ShippingRegionKeySpecifier
)[];
export type ShippingRegionFieldPolicy = {
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  restOfWorld?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZone?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingZoneId?: FieldPolicy<any> | FieldReadFunction<any>;
  stateProvinces?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingRegionsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingRegionsConnectionKeySpecifier
)[];
export type ShippingRegionsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingRegionsEdgeKeySpecifier = ('cursor' | 'node' | ShippingRegionsEdgeKeySpecifier)[];
export type ShippingRegionsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingUserPackageKeySpecifier = (
  | 'createdAt'
  | 'description'
  | 'dimensions'
  | 'id'
  | 'name'
  | 'packageType'
  | 'shippingProvider'
  | 'shippingProviderObjectId'
  | 'shop'
  | 'shopId'
  | 'updatedAt'
  | 'weight'
  | ShippingUserPackageKeySpecifier
)[];
export type ShippingUserPackageFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  dimensions?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  packageType?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProvider?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProviderObjectId?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  weight?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingZoneKeySpecifier = (
  | 'id'
  | 'name'
  | 'shippingMethods'
  | 'shippingProfileGroup'
  | 'shippingProfileGroupId'
  | 'shippingRegions'
  | ShippingZoneKeySpecifier
)[];
export type ShippingZoneFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingMethods?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileGroup?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileGroupId?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingRegions?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingZonesByGroupConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingZonesByGroupConnectionKeySpecifier
)[];
export type ShippingZonesByGroupConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingZonesByGroupEdgeKeySpecifier = ('cursor' | 'node' | ShippingZonesByGroupEdgeKeySpecifier)[];
export type ShippingZonesByGroupEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingZonesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShippingZonesConnectionKeySpecifier
)[];
export type ShippingZonesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShippingZonesEdgeKeySpecifier = ('cursor' | 'node' | ShippingZonesEdgeKeySpecifier)[];
export type ShippingZonesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopKeySpecifier = (
  | 'address'
  | 'affiliateShows'
  | 'archived'
  | 'categories'
  | 'contactEmail'
  | 'country'
  | 'createdAt'
  | 'defaultCommission'
  | 'defaultShippingProfile'
  | 'defaultShippingProfileId'
  | 'defaultShopLocation'
  | 'defaultShopLocationId'
  | 'description'
  | 'fbBusinessAccount'
  | 'fbPageAccessToken'
  | 'fbPageId'
  | 'fbPages'
  | 'id'
  | 'inShopQRCodeDownloadUrl'
  | 'inventoryItems'
  | 'isActive'
  | 'isCarierTnCAccepted'
  | 'isSameAsSeller'
  | 'isSellerGuideLinesAccepted'
  | 'legalBusinessName'
  | 'name'
  | 'paymentAccounts'
  | 'phone'
  | 'plaidLinks'
  | 'products'
  | 'shippingCarrierAccounts'
  | 'shippingProfiles'
  | 'shopCategories'
  | 'shopCustomizations'
  | 'shopLicenceUrl'
  | 'shopLocations'
  | 'shopOrders'
  | 'shopSetupLastCompleted'
  | 'shopShoppingCategories'
  | 'shopType'
  | 'shopUsers'
  | 'shows'
  | 'slug'
  | 'totalShopSales'
  | 'updatedAt'
  | ShopKeySpecifier
)[];
export type ShopFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShows?: FieldPolicy<any> | FieldReadFunction<any>;
  archived?: FieldPolicy<any> | FieldReadFunction<any>;
  categories?: FieldPolicy<any> | FieldReadFunction<any>;
  contactEmail?: FieldPolicy<any> | FieldReadFunction<any>;
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultCommission?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShippingProfile?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShippingProfileId?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShopLocation?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultShopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  fbBusinessAccount?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPageAccessToken?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPageId?: FieldPolicy<any> | FieldReadFunction<any>;
  fbPages?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  inShopQRCodeDownloadUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItems?: FieldPolicy<any> | FieldReadFunction<any>;
  isActive?: FieldPolicy<any> | FieldReadFunction<any>;
  isCarierTnCAccepted?: FieldPolicy<any> | FieldReadFunction<any>;
  isSameAsSeller?: FieldPolicy<any> | FieldReadFunction<any>;
  isSellerGuideLinesAccepted?: FieldPolicy<any> | FieldReadFunction<any>;
  legalBusinessName?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentAccounts?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  plaidLinks?: FieldPolicy<any> | FieldReadFunction<any>;
  products?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingCarrierAccounts?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfiles?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCustomizations?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLicenceUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocations?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  shopSetupLastCompleted?: FieldPolicy<any> | FieldReadFunction<any>;
  shopShoppingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  shopType?: FieldPolicy<any> | FieldReadFunction<any>;
  shopUsers?: FieldPolicy<any> | FieldReadFunction<any>;
  shows?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  totalShopSales?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopCategoriesConnectionKeySpecifier
)[];
export type ShopCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopCategoriesEdgeKeySpecifier = ('cursor' | 'node' | ShopCategoriesEdgeKeySpecifier)[];
export type ShopCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopCategoryKeySpecifier = ('category' | 'categoryId' | 'shop' | 'shopId' | ShopCategoryKeySpecifier)[];
export type ShopCategoryFieldPolicy = {
  category?: FieldPolicy<any> | FieldReadFunction<any>;
  categoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopCustomizationKeySpecifier = (
  | 'createdAt'
  | 'id'
  | 'shop'
  | 'shopCoverPhoto'
  | 'shopCoverPhotoId'
  | 'shopDescription'
  | 'shopId'
  | 'shopProfileImage'
  | 'shopProfileImageId'
  | 'updatedAt'
  | ShopCustomizationKeySpecifier
)[];
export type ShopCustomizationFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCoverPhoto?: FieldPolicy<any> | FieldReadFunction<any>;
  shopCoverPhotoId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopDescription?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopProfileImage?: FieldPolicy<any> | FieldReadFunction<any>;
  shopProfileImageId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopImageKeySpecifier = (
  | 'id'
  | 'image'
  | 'imageId'
  | 'isCoverPhoto'
  | 'isProfileImage'
  | 'shop'
  | 'shopId'
  | ShopImageKeySpecifier
)[];
export type ShopImageFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  isCoverPhoto?: FieldPolicy<any> | FieldReadFunction<any>;
  isProfileImage?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationKeySpecifier = (
  | 'address'
  | 'archived'
  | 'default'
  | 'id'
  | 'isBillingAddress'
  | 'isContactAddress'
  | 'isShippingAddress'
  | 'locationType'
  | 'name'
  | 'shop'
  | 'shopId'
  | ShopLocationKeySpecifier
)[];
export type ShopLocationFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  archived?: FieldPolicy<any> | FieldReadFunction<any>;
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isBillingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  isContactAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  isShippingAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  locationType?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationNotFoundErrorKeySpecifier = (
  | 'message'
  | 'shopLocationId'
  | ShopLocationNotFoundErrorKeySpecifier
)[];
export type ShopLocationNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  shopLocationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopLocationsByShopConnectionKeySpecifier
)[];
export type ShopLocationsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationsByShopEdgeKeySpecifier = ('cursor' | 'node' | ShopLocationsByShopEdgeKeySpecifier)[];
export type ShopLocationsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopLocationsConnectionKeySpecifier
)[];
export type ShopLocationsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopLocationsEdgeKeySpecifier = ('cursor' | 'node' | ShopLocationsEdgeKeySpecifier)[];
export type ShopLocationsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopNotFoundErrorKeySpecifier = ('message' | ShopNotFoundErrorKeySpecifier)[];
export type ShopNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrderKeySpecifier = (
  | 'canceledAt'
  | 'createdAt'
  | 'currency'
  | 'currentSalesTaxTotal'
  | 'currentSubtotal'
  | 'currentTotal'
  | 'customer'
  | 'customerId'
  | 'deliveredAt'
  | 'email'
  | 'fulfilledAt'
  | 'id'
  | 'labelCreatedAt'
  | 'order'
  | 'orderFulfilmentlineItems'
  | 'orderId'
  | 'orderLineItems'
  | 'orderPackages'
  | 'orderShipments'
  | 'packingSlipUrl'
  | 'packingSlipUrlExpiry'
  | 'phone'
  | 'referenceNumber'
  | 'refundedTotal'
  | 'salesTaxTotal'
  | 'shippedAt'
  | 'shippingTotal'
  | 'shippoOrderId'
  | 'shop'
  | 'shopId'
  | 'shopPayments'
  | 'show'
  | 'showId'
  | 'status'
  | 'subtotal'
  | 'total'
  | 'updatedAt'
  | ShopOrderKeySpecifier
)[];
export type ShopOrderFieldPolicy = {
  canceledAt?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currentSalesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  currentSubtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  currentTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  deliveredAt?: FieldPolicy<any> | FieldReadFunction<any>;
  email?: FieldPolicy<any> | FieldReadFunction<any>;
  fulfilledAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  labelCreatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderFulfilmentlineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderLineItems?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackages?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipments?: FieldPolicy<any> | FieldReadFunction<any>;
  packingSlipUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  packingSlipUrlExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  referenceNumber?: FieldPolicy<any> | FieldReadFunction<any>;
  refundedTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shippedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shippoOrderId?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayments?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  subtotal?: FieldPolicy<any> | FieldReadFunction<any>;
  total?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersByOrderConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopOrdersByOrderConnectionKeySpecifier
)[];
export type ShopOrdersByOrderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersByOrderEdgeKeySpecifier = ('cursor' | 'node' | ShopOrdersByOrderEdgeKeySpecifier)[];
export type ShopOrdersByOrderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopOrdersByShopConnectionKeySpecifier
)[];
export type ShopOrdersByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersByShopEdgeKeySpecifier = ('cursor' | 'node' | ShopOrdersByShopEdgeKeySpecifier)[];
export type ShopOrdersByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShopOrdersConnectionKeySpecifier)[];
export type ShopOrdersConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopOrdersEdgeKeySpecifier = ('cursor' | 'node' | ShopOrdersEdgeKeySpecifier)[];
export type ShopOrdersEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopPaymentKeySpecifier = (
  | 'affiliateShop'
  | 'affiliateShopId'
  | 'amount'
  | 'applicationFeeMoney'
  | 'commissionPercent'
  | 'createdAt'
  | 'currency'
  | 'errorCode'
  | 'id'
  | 'netAffiliateAmount'
  | 'netAmountMoney'
  | 'payment'
  | 'paymentId'
  | 'paymentProviderFee'
  | 'paymentProviderFeeMoney'
  | 'shippingAmountMoney'
  | 'shop'
  | 'shopId'
  | 'shopOrders'
  | 'shopRefunds'
  | 'shopTransactions'
  | 'show'
  | 'showId'
  | 'status'
  | 'type'
  | ShopPaymentKeySpecifier
)[];
export type ShopPaymentFieldPolicy = {
  affiliateShop?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShopId?: FieldPolicy<any> | FieldReadFunction<any>;
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  commissionPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  netAffiliateAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  shopRefunds?: FieldPolicy<any> | FieldReadFunction<any>;
  shopTransactions?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopPaymentsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopPaymentsConnectionKeySpecifier
)[];
export type ShopPaymentsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopPaymentsEdgeKeySpecifier = ('cursor' | 'node' | ShopPaymentsEdgeKeySpecifier)[];
export type ShopPaymentsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShoppingCategoryKeySpecifier = (
  | 'description'
  | 'id'
  | 'imageUrl'
  | 'name'
  | ShoppingCategoryKeySpecifier
)[];
export type ShoppingCategoryFieldPolicy = {
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShoppingSubcategoryKeySpecifier = (
  | 'description'
  | 'id'
  | 'name'
  | 'shoppingCategory'
  | ShoppingSubcategoryKeySpecifier
)[];
export type ShoppingSubcategoryFieldPolicy = {
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingCategory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopRefundKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'refund'
  | 'refundId'
  | 'shopPayment'
  | 'shopPaymentId'
  | 'status'
  | ShopRefundKeySpecifier
)[];
export type ShopRefundFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  refund?: FieldPolicy<any> | FieldReadFunction<any>;
  refundId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPaymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopRefundsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShopRefundsConnectionKeySpecifier)[];
export type ShopRefundsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopRefundsEdgeKeySpecifier = ('cursor' | 'node' | ShopRefundsEdgeKeySpecifier)[];
export type ShopRefundsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShopsConnectionKeySpecifier)[];
export type ShopsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopsEdgeKeySpecifier = ('cursor' | 'node' | ShopsEdgeKeySpecifier)[];
export type ShopsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopShoppingCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShopShoppingCategoriesConnectionKeySpecifier
)[];
export type ShopShoppingCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopShoppingCategoriesEdgeKeySpecifier = ('cursor' | 'node' | ShopShoppingCategoriesEdgeKeySpecifier)[];
export type ShopShoppingCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopShoppingCategoryKeySpecifier = (
  | 'shop'
  | 'shopId'
  | 'shoppingCategory'
  | 'shoppingCategoryId'
  | ShopShoppingCategoryKeySpecifier
)[];
export type ShopShoppingCategoryFieldPolicy = {
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingCategory?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingCategoryId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopShoppingSubcategoryKeySpecifier = (
  | 'shop'
  | 'shopId'
  | 'shoppingSubcategory'
  | 'shoppingSubcategoryId'
  | ShopShoppingSubcategoryKeySpecifier
)[];
export type ShopShoppingSubcategoryFieldPolicy = {
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingSubcategory?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingSubcategoryId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopSlugAlreadyExistsErrorKeySpecifier = ('message' | ShopSlugAlreadyExistsErrorKeySpecifier)[];
export type ShopSlugAlreadyExistsErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopTransactionKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'shopPayment'
  | 'shopPaymentId'
  | ShopTransactionKeySpecifier
)[];
export type ShopTransactionFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPaymentId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopUserKeySpecifier = ('role' | 'shop' | 'shopId' | 'user' | 'userId' | ShopUserKeySpecifier)[];
export type ShopUserFieldPolicy = {
  role?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopUsersConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShopUsersConnectionKeySpecifier)[];
export type ShopUsersConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShopUsersEdgeKeySpecifier = ('cursor' | 'node' | ShopUsersEdgeKeySpecifier)[];
export type ShopUsersEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowKeySpecifier = (
  | 'affiliateEarnings'
  | 'affiliateShop'
  | 'affiliateShopId'
  | 'commission'
  | 'createdAt'
  | 'description'
  | 'end'
  | 'endedAt'
  | 'featuredShowCard'
  | 'id'
  | 'images'
  | 'inviteAccepted'
  | 'jatangoFeesTotal'
  | 'name'
  | 'processingFeesTotal'
  | 'salesTaxTotal'
  | 'shippingTotal'
  | 'shop'
  | 'shopId'
  | 'shopOrders'
  | 'showCards'
  | 'showImages'
  | 'slug'
  | 'start'
  | 'startedAt'
  | 'totalSales'
  | 'updatedAt'
  | ShowKeySpecifier
)[];
export type ShowFieldPolicy = {
  affiliateEarnings?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShop?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShopId?: FieldPolicy<any> | FieldReadFunction<any>;
  commission?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  end?: FieldPolicy<any> | FieldReadFunction<any>;
  endedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  featuredShowCard?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  images?: FieldPolicy<any> | FieldReadFunction<any>;
  inviteAccepted?: FieldPolicy<any> | FieldReadFunction<any>;
  jatangoFeesTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  processingFeesTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingTotal?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  showCards?: FieldPolicy<any> | FieldReadFunction<any>;
  showImages?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  start?: FieldPolicy<any> | FieldReadFunction<any>;
  startedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  totalSales?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardKeySpecifier = ('createdAt' | 'id' | 'showId' | 'updatedAt' | ShowCardKeySpecifier)[];
export type ShowCardFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsByShowConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShowCardsByShowConnectionKeySpecifier
)[];
export type ShowCardsByShowConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsByShowEdgeKeySpecifier = ('cursor' | 'node' | ShowCardsByShowEdgeKeySpecifier)[];
export type ShowCardsByShowEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsByShowSlugConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShowCardsByShowSlugConnectionKeySpecifier
)[];
export type ShowCardsByShowSlugConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsByShowSlugEdgeKeySpecifier = ('cursor' | 'node' | ShowCardsByShowSlugEdgeKeySpecifier)[];
export type ShowCardsByShowSlugEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShowCardsConnectionKeySpecifier)[];
export type ShowCardsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowCardsEdgeKeySpecifier = ('cursor' | 'node' | ShowCardsEdgeKeySpecifier)[];
export type ShowCardsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowImageKeySpecifier = ('id' | 'image' | 'imageId' | 'show' | 'showId' | ShowImageKeySpecifier)[];
export type ShowImageFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowNotFoundErrorKeySpecifier = ('message' | 'showId' | ShowNotFoundErrorKeySpecifier)[];
export type ShowNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsByShopConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShowsByShopConnectionKeySpecifier)[];
export type ShowsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsByShopEdgeKeySpecifier = ('cursor' | 'node' | ShowsByShopEdgeKeySpecifier)[];
export type ShowsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsByShopSlugConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ShowsByShopSlugConnectionKeySpecifier
)[];
export type ShowsByShopSlugConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsByShopSlugEdgeKeySpecifier = ('cursor' | 'node' | ShowsByShopSlugEdgeKeySpecifier)[];
export type ShowsByShopSlugEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | ShowsConnectionKeySpecifier)[];
export type ShowsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowsEdgeKeySpecifier = ('cursor' | 'node' | ShowsEdgeKeySpecifier)[];
export type ShowsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ShowSlugAlreadyExistsErrorKeySpecifier = ('message' | ShowSlugAlreadyExistsErrorKeySpecifier)[];
export type ShowSlugAlreadyExistsErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StockLocationKeySpecifier = (
  | 'storageLocation1'
  | 'storageLocation2'
  | 'storageLocationType1'
  | 'storageLocationType2'
  | 'zone'
  | StockLocationKeySpecifier
)[];
export type StockLocationFieldPolicy = {
  storageLocation1?: FieldPolicy<any> | FieldReadFunction<any>;
  storageLocation2?: FieldPolicy<any> | FieldReadFunction<any>;
  storageLocationType1?: FieldPolicy<any> | FieldReadFunction<any>;
  storageLocationType2?: FieldPolicy<any> | FieldReadFunction<any>;
  zone?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StreamKeySpecifier = (
  | 'createdAt'
  | 'id'
  | 'sessionId'
  | 'show'
  | 'showId'
  | 'streamReplayUrl'
  | 'updatedAt'
  | StreamKeySpecifier
)[];
export type StreamFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  sessionId?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  streamReplayUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StreamsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | StreamsConnectionKeySpecifier)[];
export type StreamsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StreamsEdgeKeySpecifier = ('cursor' | 'node' | StreamsEdgeKeySpecifier)[];
export type StreamsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StripePaymentKeySpecifier = (
  | 'amount'
  | 'applicationFee'
  | 'cardDeclineCode'
  | 'clientSecret'
  | 'createdAt'
  | 'currency'
  | 'customer'
  | 'customerId'
  | 'customerPaymentMethod'
  | 'customerPaymentMethodId'
  | 'errorCode'
  | 'id'
  | 'orders'
  | 'paymentProviderFee'
  | 'refunds'
  | 'salesTaxAmount'
  | 'shippingAmount'
  | 'shopPayments'
  | 'status'
  | 'stripePaymentIntentId'
  | StripePaymentKeySpecifier
)[];
export type StripePaymentFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  cardDeclineCode?: FieldPolicy<any> | FieldReadFunction<any>;
  clientSecret?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethod?: FieldPolicy<any> | FieldReadFunction<any>;
  customerPaymentMethodId?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  orders?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  refunds?: FieldPolicy<any> | FieldReadFunction<any>;
  salesTaxAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayments?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stripePaymentIntentId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StripeRefundKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'payment'
  | 'paymentId'
  | 'reason'
  | 'shopRefunds'
  | 'status'
  | 'stripeRefundId'
  | StripeRefundKeySpecifier
)[];
export type StripeRefundFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  shopRefunds?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stripeRefundId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StripeShopPaymentKeySpecifier = (
  | 'affiliateShop'
  | 'affiliateShopId'
  | 'amount'
  | 'applicationFeeMoney'
  | 'commissionPercent'
  | 'createdAt'
  | 'currency'
  | 'errorCode'
  | 'id'
  | 'netAffiliateAmount'
  | 'netAmountMoney'
  | 'payment'
  | 'paymentCaptureDate'
  | 'paymentId'
  | 'paymentProviderFee'
  | 'paymentProviderFeeMoney'
  | 'shippingAmountMoney'
  | 'shop'
  | 'shopId'
  | 'shopOrders'
  | 'shopRefunds'
  | 'shopTransactions'
  | 'show'
  | 'showId'
  | 'status'
  | 'stripeAffiliateTransferId'
  | 'stripePaymentIntentId'
  | 'stripeTransferId'
  | 'type'
  | StripeShopPaymentKeySpecifier
)[];
export type StripeShopPaymentFieldPolicy = {
  affiliateShop?: FieldPolicy<any> | FieldReadFunction<any>;
  affiliateShopId?: FieldPolicy<any> | FieldReadFunction<any>;
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  applicationFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  commissionPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  netAffiliateAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentCaptureDate?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFee?: FieldPolicy<any> | FieldReadFunction<any>;
  paymentProviderFeeMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingAmountMoney?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
  shopId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  shopRefunds?: FieldPolicy<any> | FieldReadFunction<any>;
  shopTransactions?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stripeAffiliateTransferId?: FieldPolicy<any> | FieldReadFunction<any>;
  stripePaymentIntentId?: FieldPolicy<any> | FieldReadFunction<any>;
  stripeTransferId?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StripeShopRefundKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'refund'
  | 'refundId'
  | 'shopPayment'
  | 'shopPaymentId'
  | 'status'
  | 'stripeTransferId'
  | StripeShopRefundKeySpecifier
)[];
export type StripeShopRefundFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  refund?: FieldPolicy<any> | FieldReadFunction<any>;
  refundId?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPaymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stripeTransferId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StripeShopTransactionKeySpecifier = (
  | 'amount'
  | 'createdAt'
  | 'currency'
  | 'id'
  | 'shopPayment'
  | 'shopPaymentId'
  | 'stripeTransferId'
  | StripeShopTransactionKeySpecifier
)[];
export type StripeShopTransactionFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  shopPaymentId?: FieldPolicy<any> | FieldReadFunction<any>;
  stripeTransferId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SubscriptionKeySpecifier = (
  | 'cartItemUpdated'
  | 'cartItemUpdatedByCart'
  | 'fbCommentsSessionStatus'
  | 'fbCommentsSessionStatusByLive'
  | 'fbCommentsSessionStatusByShow'
  | 'inventoryItemQuantityChanged'
  | 'inventoryItemsQuantityChanged'
  | 'itemAddedToCart'
  | 'itemAddedToCartByUserAndShop'
  | 'itemRemovedFromCart'
  | 'productInventoryQuantityChanged'
  | 'productsInventoryQuantityChanged'
  | 'shopOrderPlaced'
  | 'variantAddedToShow'
  | SubscriptionKeySpecifier
)[];
export type SubscriptionFieldPolicy = {
  cartItemUpdated?: FieldPolicy<any> | FieldReadFunction<any>;
  cartItemUpdatedByCart?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSessionStatus?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSessionStatusByLive?: FieldPolicy<any> | FieldReadFunction<any>;
  fbCommentsSessionStatusByShow?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemQuantityChanged?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItemsQuantityChanged?: FieldPolicy<any> | FieldReadFunction<any>;
  itemAddedToCart?: FieldPolicy<any> | FieldReadFunction<any>;
  itemAddedToCartByUserAndShop?: FieldPolicy<any> | FieldReadFunction<any>;
  itemRemovedFromCart?: FieldPolicy<any> | FieldReadFunction<any>;
  productInventoryQuantityChanged?: FieldPolicy<any> | FieldReadFunction<any>;
  productsInventoryQuantityChanged?: FieldPolicy<any> | FieldReadFunction<any>;
  shopOrderPlaced?: FieldPolicy<any> | FieldReadFunction<any>;
  variantAddedToShow?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoriesByCategoryConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | TaxCategoriesByCategoryConnectionKeySpecifier
)[];
export type TaxCategoriesByCategoryConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoriesByCategoryEdgeKeySpecifier = ('cursor' | 'node' | TaxCategoriesByCategoryEdgeKeySpecifier)[];
export type TaxCategoriesByCategoryEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoriesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | TaxCategoriesConnectionKeySpecifier
)[];
export type TaxCategoriesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoriesEdgeKeySpecifier = ('cursor' | 'node' | TaxCategoriesEdgeKeySpecifier)[];
export type TaxCategoriesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoryKeySpecifier = ('categories' | 'description' | 'id' | 'name' | TaxCategoryKeySpecifier)[];
export type TaxCategoryFieldPolicy = {
  categories?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TaxCategoryNotFoundErrorKeySpecifier = ('message' | TaxCategoryNotFoundErrorKeySpecifier)[];
export type TaxCategoryNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TextOptionValueKeySpecifier = (
  | 'id'
  | 'label'
  | 'option'
  | 'optionId'
  | 'order'
  | 'variants'
  | TextOptionValueKeySpecifier
)[];
export type TextOptionValueFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  option?: FieldPolicy<any> | FieldReadFunction<any>;
  optionId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  variants?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnableToUpdateQuantityErrorKeySpecifier = (
  | 'inventoryItemId'
  | 'locationInventoryId'
  | 'message'
  | UnableToUpdateQuantityErrorKeySpecifier
)[];
export type UnableToUpdateQuantityErrorFieldPolicy = {
  inventoryItemId?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnarchiveProductPayloadKeySpecifier = ('errors' | 'product' | UnarchiveProductPayloadKeySpecifier)[];
export type UnarchiveProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnfulfillOrderShipmentLineItemPayloadKeySpecifier = (
  | 'errors'
  | 'orderShipmentLineItem'
  | UnfulfillOrderShipmentLineItemPayloadKeySpecifier
)[];
export type UnfulfillOrderShipmentLineItemPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  orderShipmentLineItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnpublishProductPayloadKeySpecifier = ('errors' | 'product' | UnpublishProductPayloadKeySpecifier)[];
export type UnpublishProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCartItemCustomizationPayloadKeySpecifier = (
  | 'cartItemCustomization'
  | UpdateCartItemCustomizationPayloadKeySpecifier
)[];
export type UpdateCartItemCustomizationPayloadFieldPolicy = {
  cartItemCustomization?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCartItemPayloadKeySpecifier = ('cartItem' | 'errors' | UpdateCartItemPayloadKeySpecifier)[];
export type UpdateCartItemPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCartItemPosPayloadKeySpecifier = ('cartItem' | 'errors' | UpdateCartItemPosPayloadKeySpecifier)[];
export type UpdateCartItemPosPayloadFieldPolicy = {
  cartItem?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCheckoutPayloadKeySpecifier = ('checkout' | 'errors' | UpdateCheckoutPayloadKeySpecifier)[];
export type UpdateCheckoutPayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCheckoutPosPayloadKeySpecifier = ('checkout' | 'errors' | UpdateCheckoutPosPayloadKeySpecifier)[];
export type UpdateCheckoutPosPayloadFieldPolicy = {
  checkout?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCustomerAddressPayloadKeySpecifier = (
  | 'customerAddress'
  | 'errors'
  | UpdateCustomerAddressPayloadKeySpecifier
)[];
export type UpdateCustomerAddressPayloadFieldPolicy = {
  customerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCustomerPayloadKeySpecifier = ('customer' | UpdateCustomerPayloadKeySpecifier)[];
export type UpdateCustomerPayloadFieldPolicy = {
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateEmailAddressPayloadKeySpecifier = (
  | 'updateEmailAddressResponse'
  | UpdateEmailAddressPayloadKeySpecifier
)[];
export type UpdateEmailAddressPayloadFieldPolicy = {
  updateEmailAddressResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateEmailAddressResponseKeySpecifier = ('message' | 'success' | UpdateEmailAddressResponseKeySpecifier)[];
export type UpdateEmailAddressResponseFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateExternalAccountPayloadKeySpecifier = ('externalAccount' | UpdateExternalAccountPayloadKeySpecifier)[];
export type UpdateExternalAccountPayloadFieldPolicy = {
  externalAccount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateImagePayloadKeySpecifier = ('image' | UpdateImagePayloadKeySpecifier)[];
export type UpdateImagePayloadFieldPolicy = {
  image?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateInventoryItemPayloadKeySpecifier = (
  | 'errors'
  | 'inventoryItem'
  | UpdateInventoryItemPayloadKeySpecifier
)[];
export type UpdateInventoryItemPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateLocationInventoryPayloadKeySpecifier = (
  | 'errors'
  | 'locationInventory'
  | UpdateLocationInventoryPayloadKeySpecifier
)[];
export type UpdateLocationInventoryPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  locationInventory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateOptionPayloadKeySpecifier = ('option' | UpdateOptionPayloadKeySpecifier)[];
export type UpdateOptionPayloadFieldPolicy = {
  option?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateOrderAddressPayloadKeySpecifier = ('errors' | 'order' | UpdateOrderAddressPayloadKeySpecifier)[];
export type UpdateOrderAddressPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateOrderPaymentMethodPayloadKeySpecifier = (
  | 'errors'
  | 'order'
  | UpdateOrderPaymentMethodPayloadKeySpecifier
)[];
export type UpdateOrderPaymentMethodPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdatePackagePayloadKeySpecifier = ('errors' | 'orderPackage' | UpdatePackagePayloadKeySpecifier)[];
export type UpdatePackagePayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  orderPackage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdatePasswordPayloadKeySpecifier = ('updatePasswordResponse' | UpdatePasswordPayloadKeySpecifier)[];
export type UpdatePasswordPayloadFieldPolicy = {
  updatePasswordResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdatePasswordResponseKeySpecifier = ('message' | 'success' | UpdatePasswordResponseKeySpecifier)[];
export type UpdatePasswordResponseFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdatePaymentPayloadKeySpecifier = ('errors' | 'payment' | UpdatePaymentPayloadKeySpecifier)[];
export type UpdatePaymentPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  payment?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdatePhonePayloadKeySpecifier = ('phoneNumberVerificationResponse' | UpdatePhonePayloadKeySpecifier)[];
export type UpdatePhonePayloadFieldPolicy = {
  phoneNumberVerificationResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateProductPayloadKeySpecifier = ('errors' | 'product' | UpdateProductPayloadKeySpecifier)[];
export type UpdateProductPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateReservationPayloadKeySpecifier = ('errors' | 'reservation' | UpdateReservationPayloadKeySpecifier)[];
export type UpdateReservationPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  reservation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateReservationQuantityPayloadKeySpecifier = (
  | 'errors'
  | 'reservation'
  | UpdateReservationQuantityPayloadKeySpecifier
)[];
export type UpdateReservationQuantityPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  reservation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateShopCategoriesPayloadKeySpecifier = (
  | 'shopShoppingCategory'
  | UpdateShopCategoriesPayloadKeySpecifier
)[];
export type UpdateShopCategoriesPayloadFieldPolicy = {
  shopShoppingCategory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateShopPayloadKeySpecifier = ('errors' | 'shop' | UpdateShopPayloadKeySpecifier)[];
export type UpdateShopPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  shop?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateShopSubcategoriesPayloadKeySpecifier = (
  | 'shopShoppingSubcategory'
  | UpdateShopSubcategoriesPayloadKeySpecifier
)[];
export type UpdateShopSubcategoriesPayloadFieldPolicy = {
  shopShoppingSubcategory?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateUserLiveExperiencePayloadKeySpecifier = ('user' | UpdateUserLiveExperiencePayloadKeySpecifier)[];
export type UpdateUserLiveExperiencePayloadFieldPolicy = {
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateUserNamesPayloadKeySpecifier = ('user' | UpdateUserNamesPayloadKeySpecifier)[];
export type UpdateUserNamesPayloadFieldPolicy = {
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateUserRolePayloadKeySpecifier = ('user' | UpdateUserRolePayloadKeySpecifier)[];
export type UpdateUserRolePayloadFieldPolicy = {
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateVariantPayloadKeySpecifier = ('errors' | 'variant' | UpdateVariantPayloadKeySpecifier)[];
export type UpdateVariantPayloadFieldPolicy = {
  errors?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserKeySpecifier = (
  | 'createdAt'
  | 'customer'
  | 'customerId'
  | 'email'
  | 'id'
  | 'identities'
  | 'liveExperience'
  | 'name'
  | 'phone'
  | 'photoUrl'
  | 'plaidLinks'
  | 'shops'
  | 'updatedAt'
  | 'userDemographics'
  | 'username'
  | 'userShoppingCategories'
  | 'userShoppingSubcategories'
  | UserKeySpecifier
)[];
export type UserFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  customer?: FieldPolicy<any> | FieldReadFunction<any>;
  customerId?: FieldPolicy<any> | FieldReadFunction<any>;
  email?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  identities?: FieldPolicy<any> | FieldReadFunction<any>;
  liveExperience?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  phone?: FieldPolicy<any> | FieldReadFunction<any>;
  photoUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  plaidLinks?: FieldPolicy<any> | FieldReadFunction<any>;
  shops?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  userDemographics?: FieldPolicy<any> | FieldReadFunction<any>;
  username?: FieldPolicy<any> | FieldReadFunction<any>;
  userShoppingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
  userShoppingSubcategories?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserDemographicKeySpecifier = (
  | 'createdAt'
  | 'dateOfBirth'
  | 'gender'
  | 'id'
  | 'updatedAt'
  | 'user'
  | 'userId'
  | 'zipCode'
  | UserDemographicKeySpecifier
)[];
export type UserDemographicFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  dateOfBirth?: FieldPolicy<any> | FieldReadFunction<any>;
  gender?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
  zipCode?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserImageKeySpecifier = (
  | 'id'
  | 'profileImage'
  | 'profileImageId'
  | 'user'
  | 'userId'
  | UserImageKeySpecifier
)[];
export type UserImageFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  profileImage?: FieldPolicy<any> | FieldReadFunction<any>;
  profileImageId?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserNotFoundErrorKeySpecifier = ('message' | 'userId' | UserNotFoundErrorKeySpecifier)[];
export type UserNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UsersByEmailConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | UsersByEmailConnectionKeySpecifier
)[];
export type UsersByEmailConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UsersByEmailEdgeKeySpecifier = ('cursor' | 'node' | UsersByEmailEdgeKeySpecifier)[];
export type UsersByEmailEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserShippingPackagesForShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | UserShippingPackagesForShopConnectionKeySpecifier
)[];
export type UserShippingPackagesForShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserShippingPackagesForShopEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | UserShippingPackagesForShopEdgeKeySpecifier
)[];
export type UserShippingPackagesForShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserShoppingCategoryKeySpecifier = (
  | 'createdAt'
  | 'id'
  | 'isSeller'
  | 'shoppingCategory'
  | 'shoppingCategoryId'
  | 'updatedAt'
  | 'user'
  | 'userId'
  | UserShoppingCategoryKeySpecifier
)[];
export type UserShoppingCategoryFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isSeller?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingCategory?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingCategoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserShoppingSubcategoryKeySpecifier = (
  | 'createdAt'
  | 'id'
  | 'shoppingSubcategory'
  | 'shoppingSubcategoryId'
  | 'updatedAt'
  | 'user'
  | 'userId'
  | UserShoppingSubcategoryKeySpecifier
)[];
export type UserShoppingSubcategoryFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingSubcategory?: FieldPolicy<any> | FieldReadFunction<any>;
  shoppingSubcategoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantKeySpecifier = (
  | 'archived'
  | 'createdAt'
  | 'default'
  | 'defaultImage'
  | 'defaultImageId'
  | 'id'
  | 'inventoryItem'
  | 'optionValues'
  | 'prices'
  | 'product'
  | 'productId'
  | 'quantity'
  | 'shippingProfile'
  | 'shippingProfileId'
  | 'taxCategory'
  | 'taxCategoryId'
  | 'updatedAt'
  | 'variantImages'
  | VariantKeySpecifier
)[];
export type VariantFieldPolicy = {
  archived?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultImage?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultImageId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  inventoryItem?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValues?: FieldPolicy<any> | FieldReadFunction<any>;
  prices?: FieldPolicy<any> | FieldReadFunction<any>;
  product?: FieldPolicy<any> | FieldReadFunction<any>;
  productId?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfile?: FieldPolicy<any> | FieldReadFunction<any>;
  shippingProfileId?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategory?: FieldPolicy<any> | FieldReadFunction<any>;
  taxCategoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  variantImages?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantImageKeySpecifier = (
  | 'default'
  | 'id'
  | 'image'
  | 'imageId'
  | 'order'
  | 'variant'
  | 'variantId'
  | VariantImageKeySpecifier
)[];
export type VariantImageFieldPolicy = {
  default?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantImagesConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | VariantImagesConnectionKeySpecifier
)[];
export type VariantImagesConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantImagesEdgeKeySpecifier = ('cursor' | 'node' | VariantImagesEdgeKeySpecifier)[];
export type VariantImagesEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantNotFoundErrorKeySpecifier = ('message' | VariantNotFoundErrorKeySpecifier)[];
export type VariantNotFoundErrorFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantOptionValueKeySpecifier = (
  | 'optionValue'
  | 'optionValueId'
  | 'variant'
  | 'variantId'
  | VariantOptionValueKeySpecifier
)[];
export type VariantOptionValueFieldPolicy = {
  optionValue?: FieldPolicy<any> | FieldReadFunction<any>;
  optionValueId?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantsByProductConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | VariantsByProductConnectionKeySpecifier
)[];
export type VariantsByProductConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantsByProductEdgeKeySpecifier = ('cursor' | 'node' | VariantsByProductEdgeKeySpecifier)[];
export type VariantsByProductEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantsConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | VariantsConnectionKeySpecifier)[];
export type VariantsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantsEdgeKeySpecifier = ('cursor' | 'node' | VariantsEdgeKeySpecifier)[];
export type VariantsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VariantShowCardKeySpecifier = (
  | 'createdAt'
  | 'id'
  | 'number'
  | 'show'
  | 'showId'
  | 'updatedAt'
  | 'variant'
  | 'variantId'
  | VariantShowCardKeySpecifier
)[];
export type VariantShowCardFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  number?: FieldPolicy<any> | FieldReadFunction<any>;
  show?: FieldPolicy<any> | FieldReadFunction<any>;
  showId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  variant?: FieldPolicy<any> | FieldReadFunction<any>;
  variantId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VerifyCodePayloadKeySpecifier = ('phoneNumberVerificationResponse' | VerifyCodePayloadKeySpecifier)[];
export type VerifyCodePayloadFieldPolicy = {
  phoneNumberVerificationResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VerifyLoginResponseKeySpecifier = ('message' | 'success' | VerifyLoginResponseKeySpecifier)[];
export type VerifyLoginResponseFieldPolicy = {
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type VerifyUserLoginPayloadKeySpecifier = ('verifyLoginResponse' | VerifyUserLoginPayloadKeySpecifier)[];
export type VerifyUserLoginPayloadFieldPolicy = {
  verifyLoginResponse?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ViewerCartItemsByShopConnectionKeySpecifier
)[];
export type ViewerCartItemsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsByShopEdgeKeySpecifier = ('cursor' | 'node' | ViewerCartItemsByShopEdgeKeySpecifier)[];
export type ViewerCartItemsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsByShopSlugConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ViewerCartItemsByShopSlugConnectionKeySpecifier
)[];
export type ViewerCartItemsByShopSlugConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsByShopSlugEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ViewerCartItemsByShopSlugEdgeKeySpecifier
)[];
export type ViewerCartItemsByShopSlugEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ViewerCartItemsConnectionKeySpecifier
)[];
export type ViewerCartItemsConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCartItemsEdgeKeySpecifier = ('cursor' | 'node' | ViewerCartItemsEdgeKeySpecifier)[];
export type ViewerCartItemsEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCheckoutsByShopConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ViewerCheckoutsByShopConnectionKeySpecifier
)[];
export type ViewerCheckoutsByShopConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCheckoutsByShopEdgeKeySpecifier = ('cursor' | 'node' | ViewerCheckoutsByShopEdgeKeySpecifier)[];
export type ViewerCheckoutsByShopEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCheckoutsByShopSlugConnectionKeySpecifier = (
  | 'edges'
  | 'nodes'
  | 'pageInfo'
  | ViewerCheckoutsByShopSlugConnectionKeySpecifier
)[];
export type ViewerCheckoutsByShopSlugConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  nodes?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ViewerCheckoutsByShopSlugEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ViewerCheckoutsByShopSlugEdgeKeySpecifier
)[];
export type ViewerCheckoutsByShopSlugEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WeightKeySpecifier = ('unit' | 'value' | WeightKeySpecifier)[];
export type WeightFieldPolicy = {
  unit?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StrictTypedTypePolicies = {
  AcceptAffiliateInvitePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AcceptAffiliateInvitePayloadKeySpecifier
      | (() => undefined | AcceptAffiliateInvitePayloadKeySpecifier);
    fields?: AcceptAffiliateInvitePayloadFieldPolicy;
  };
  AddCartItemCustomizationPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddCartItemCustomizationPayloadKeySpecifier
      | (() => undefined | AddCartItemCustomizationPayloadKeySpecifier);
    fields?: AddCartItemCustomizationPayloadFieldPolicy;
  };
  AddLocationInventoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddLocationInventoryPayloadKeySpecifier
      | (() => undefined | AddLocationInventoryPayloadKeySpecifier);
    fields?: AddLocationInventoryPayloadFieldPolicy;
  };
  AddOptionValuePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddOptionValuePayloadKeySpecifier | (() => undefined | AddOptionValuePayloadKeySpecifier);
    fields?: AddOptionValuePayloadFieldPolicy;
  };
  AddOrUpdateUserShoppingCategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddOrUpdateUserShoppingCategoriesPayloadKeySpecifier
      | (() => undefined | AddOrUpdateUserShoppingCategoriesPayloadKeySpecifier);
    fields?: AddOrUpdateUserShoppingCategoriesPayloadFieldPolicy;
  };
  AddOrUpdateUserShoppingSubcategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddOrUpdateUserShoppingSubcategoriesPayloadKeySpecifier
      | (() => undefined | AddOrUpdateUserShoppingSubcategoriesPayloadKeySpecifier);
    fields?: AddOrUpdateUserShoppingSubcategoriesPayloadFieldPolicy;
  };
  AddProductImagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddProductImagesPayloadKeySpecifier | (() => undefined | AddProductImagesPayloadKeySpecifier);
    fields?: AddProductImagesPayloadFieldPolicy;
  };
  Address?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddressKeySpecifier | (() => undefined | AddressKeySpecifier);
    fields?: AddressFieldPolicy;
  };
  AddressValidationError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddressValidationErrorKeySpecifier | (() => undefined | AddressValidationErrorKeySpecifier);
    fields?: AddressValidationErrorFieldPolicy;
  };
  AddressValidationResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddressValidationResultKeySpecifier | (() => undefined | AddressValidationResultKeySpecifier);
    fields?: AddressValidationResultFieldPolicy;
  };
  AddShopImagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddShopImagesPayloadKeySpecifier | (() => undefined | AddShopImagesPayloadKeySpecifier);
    fields?: AddShopImagesPayloadFieldPolicy;
  };
  AddShowImagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddShowImagePayloadKeySpecifier | (() => undefined | AddShowImagePayloadKeySpecifier);
    fields?: AddShowImagePayloadFieldPolicy;
  };
  AddUserImagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddUserImagesPayloadKeySpecifier | (() => undefined | AddUserImagesPayloadKeySpecifier);
    fields?: AddUserImagesPayloadFieldPolicy;
  };
  AddVariantCardToShowPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddVariantCardToShowPayloadKeySpecifier
      | (() => undefined | AddVariantCardToShowPayloadKeySpecifier);
    fields?: AddVariantCardToShowPayloadFieldPolicy;
  };
  AddVariantImagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddVariantImagesPayloadKeySpecifier | (() => undefined | AddVariantImagesPayloadKeySpecifier);
    fields?: AddVariantImagesPayloadFieldPolicy;
  };
  AddVariantOptionValuePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddVariantOptionValuePayloadKeySpecifier
      | (() => undefined | AddVariantOptionValuePayloadKeySpecifier);
    fields?: AddVariantOptionValuePayloadFieldPolicy;
  };
  AddVariantToCartPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddVariantToCartPayloadKeySpecifier | (() => undefined | AddVariantToCartPayloadKeySpecifier);
    fields?: AddVariantToCartPayloadFieldPolicy;
  };
  AddVariantToCartPOSPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AddVariantToCartPOSPayloadKeySpecifier
      | (() => undefined | AddVariantToCartPOSPayloadKeySpecifier);
    fields?: AddVariantToCartPOSPayloadFieldPolicy;
  };
  AffiliateAlreadyInvitedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AffiliateAlreadyInvitedErrorKeySpecifier
      | (() => undefined | AffiliateAlreadyInvitedErrorKeySpecifier);
    fields?: AffiliateAlreadyInvitedErrorFieldPolicy;
  };
  AffiliateInviteAlreadyAcceptedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AffiliateInviteAlreadyAcceptedErrorKeySpecifier
      | (() => undefined | AffiliateInviteAlreadyAcceptedErrorKeySpecifier);
    fields?: AffiliateInviteAlreadyAcceptedErrorFieldPolicy;
  };
  ArchiveProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArchiveProductPayloadKeySpecifier | (() => undefined | ArchiveProductPayloadKeySpecifier);
    fields?: ArchiveProductPayloadFieldPolicy;
  };
  ArchiveProductVariantPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArchiveProductVariantPayloadKeySpecifier
      | (() => undefined | ArchiveProductVariantPayloadKeySpecifier);
    fields?: ArchiveProductVariantPayloadFieldPolicy;
  };
  BankAccountExternalAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BankAccountExternalAccountKeySpecifier
      | (() => undefined | BankAccountExternalAccountKeySpecifier);
    fields?: BankAccountExternalAccountFieldPolicy;
  };
  BarcodeValidationResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BarcodeValidationResultKeySpecifier | (() => undefined | BarcodeValidationResultKeySpecifier);
    fields?: BarcodeValidationResultFieldPolicy;
  };
  BillingCustomerAddressNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BillingCustomerAddressNotFoundErrorKeySpecifier
      | (() => undefined | BillingCustomerAddressNotFoundErrorKeySpecifier);
    fields?: BillingCustomerAddressNotFoundErrorFieldPolicy;
  };
  CancelCardReaderActionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CancelCardReaderActionPayloadKeySpecifier
      | (() => undefined | CancelCardReaderActionPayloadKeySpecifier);
    fields?: CancelCardReaderActionPayloadFieldPolicy;
  };
  CancelOrderLineItemsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CancelOrderLineItemsPayloadKeySpecifier
      | (() => undefined | CancelOrderLineItemsPayloadKeySpecifier);
    fields?: CancelOrderLineItemsPayloadFieldPolicy;
  };
  CancelOrderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CancelOrderPayloadKeySpecifier | (() => undefined | CancelOrderPayloadKeySpecifier);
    fields?: CancelOrderPayloadFieldPolicy;
  };
  CannotFulfillQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CannotFulfillQuantityErrorKeySpecifier
      | (() => undefined | CannotFulfillQuantityErrorKeySpecifier);
    fields?: CannotFulfillQuantityErrorFieldPolicy;
  };
  CannotUnfulfillQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CannotUnfulfillQuantityErrorKeySpecifier
      | (() => undefined | CannotUnfulfillQuantityErrorKeySpecifier);
    fields?: CannotUnfulfillQuantityErrorFieldPolicy;
  };
  CaptureOrUpdateUserDemographicPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CaptureOrUpdateUserDemographicPayloadKeySpecifier
      | (() => undefined | CaptureOrUpdateUserDemographicPayloadKeySpecifier);
    fields?: CaptureOrUpdateUserDemographicPayloadFieldPolicy;
  };
  CardExternalAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CardExternalAccountKeySpecifier | (() => undefined | CardExternalAccountKeySpecifier);
    fields?: CardExternalAccountFieldPolicy;
  };
  CarrierShippingRate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CarrierShippingRateKeySpecifier | (() => undefined | CarrierShippingRateKeySpecifier);
    fields?: CarrierShippingRateFieldPolicy;
  };
  Cart?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartKeySpecifier | (() => undefined | CartKeySpecifier);
    fields?: CartFieldPolicy;
  };
  CartItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartItemKeySpecifier | (() => undefined | CartItemKeySpecifier);
    fields?: CartItemFieldPolicy;
  };
  CartItemCustomization?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartItemCustomizationKeySpecifier | (() => undefined | CartItemCustomizationKeySpecifier);
    fields?: CartItemCustomizationFieldPolicy;
  };
  CartItemCustomizationsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartItemCustomizationsConnectionKeySpecifier
      | (() => undefined | CartItemCustomizationsConnectionKeySpecifier);
    fields?: CartItemCustomizationsConnectionFieldPolicy;
  };
  CartItemCustomizationsConnectionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartItemCustomizationsConnectionConnectionKeySpecifier
      | (() => undefined | CartItemCustomizationsConnectionConnectionKeySpecifier);
    fields?: CartItemCustomizationsConnectionConnectionFieldPolicy;
  };
  CartItemCustomizationsConnectionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartItemCustomizationsConnectionEdgeKeySpecifier
      | (() => undefined | CartItemCustomizationsConnectionEdgeKeySpecifier);
    fields?: CartItemCustomizationsConnectionEdgeFieldPolicy;
  };
  CartItemCustomizationsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartItemCustomizationsEdgeKeySpecifier
      | (() => undefined | CartItemCustomizationsEdgeKeySpecifier);
    fields?: CartItemCustomizationsEdgeFieldPolicy;
  };
  CartItemsByCartConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartItemsByCartConnectionKeySpecifier
      | (() => undefined | CartItemsByCartConnectionKeySpecifier);
    fields?: CartItemsByCartConnectionFieldPolicy;
  };
  CartItemsByCartEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartItemsByCartEdgeKeySpecifier | (() => undefined | CartItemsByCartEdgeKeySpecifier);
    fields?: CartItemsByCartEdgeFieldPolicy;
  };
  CartItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartItemsConnectionKeySpecifier | (() => undefined | CartItemsConnectionKeySpecifier);
    fields?: CartItemsConnectionFieldPolicy;
  };
  CartItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartItemsEdgeKeySpecifier | (() => undefined | CartItemsEdgeKeySpecifier);
    fields?: CartItemsEdgeFieldPolicy;
  };
  CartNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartNotFoundErrorKeySpecifier | (() => undefined | CartNotFoundErrorKeySpecifier);
    fields?: CartNotFoundErrorFieldPolicy;
  };
  CartsByCustomerConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CartsByCustomerConnectionKeySpecifier
      | (() => undefined | CartsByCustomerConnectionKeySpecifier);
    fields?: CartsByCustomerConnectionFieldPolicy;
  };
  CartsByCustomerEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartsByCustomerEdgeKeySpecifier | (() => undefined | CartsByCustomerEdgeKeySpecifier);
    fields?: CartsByCustomerEdgeFieldPolicy;
  };
  CartsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartsConnectionKeySpecifier | (() => undefined | CartsConnectionKeySpecifier);
    fields?: CartsConnectionFieldPolicy;
  };
  CartsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CartsEdgeKeySpecifier | (() => undefined | CartsEdgeKeySpecifier);
    fields?: CartsEdgeFieldPolicy;
  };
  CashPayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CashPaymentKeySpecifier | (() => undefined | CashPaymentKeySpecifier);
    fields?: CashPaymentFieldPolicy;
  };
  CashShopPayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CashShopPaymentKeySpecifier | (() => undefined | CashShopPaymentKeySpecifier);
    fields?: CashShopPaymentFieldPolicy;
  };
  CategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoriesConnectionKeySpecifier | (() => undefined | CategoriesConnectionKeySpecifier);
    fields?: CategoriesConnectionFieldPolicy;
  };
  CategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoriesEdgeKeySpecifier | (() => undefined | CategoriesEdgeKeySpecifier);
    fields?: CategoriesEdgeFieldPolicy;
  };
  Category?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoryKeySpecifier | (() => undefined | CategoryKeySpecifier);
    fields?: CategoryFieldPolicy;
  };
  CategoryGroupedResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoryGroupedResponseKeySpecifier | (() => undefined | CategoryGroupedResponseKeySpecifier);
    fields?: CategoryGroupedResponseFieldPolicy;
  };
  CategoryNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoryNotFoundErrorKeySpecifier | (() => undefined | CategoryNotFoundErrorKeySpecifier);
    fields?: CategoryNotFoundErrorFieldPolicy;
  };
  CategoryTreeConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoryTreeConnectionKeySpecifier | (() => undefined | CategoryTreeConnectionKeySpecifier);
    fields?: CategoryTreeConnectionFieldPolicy;
  };
  CategoryTreeEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CategoryTreeEdgeKeySpecifier | (() => undefined | CategoryTreeEdgeKeySpecifier);
    fields?: CategoryTreeEdgeFieldPolicy;
  };
  Checkout?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutKeySpecifier | (() => undefined | CheckoutKeySpecifier);
    fields?: CheckoutFieldPolicy;
  };
  CheckoutLineItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutLineItemKeySpecifier | (() => undefined | CheckoutLineItemKeySpecifier);
    fields?: CheckoutLineItemFieldPolicy;
  };
  CheckoutLineItemCustomization?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemCustomizationKeySpecifier
      | (() => undefined | CheckoutLineItemCustomizationKeySpecifier);
    fields?: CheckoutLineItemCustomizationFieldPolicy;
  };
  CheckoutLineItemCustomizationsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemCustomizationsConnectionKeySpecifier
      | (() => undefined | CheckoutLineItemCustomizationsConnectionKeySpecifier);
    fields?: CheckoutLineItemCustomizationsConnectionFieldPolicy;
  };
  CheckoutLineItemCustomizationsConnectionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemCustomizationsConnectionConnectionKeySpecifier
      | (() => undefined | CheckoutLineItemCustomizationsConnectionConnectionKeySpecifier);
    fields?: CheckoutLineItemCustomizationsConnectionConnectionFieldPolicy;
  };
  CheckoutLineItemCustomizationsConnectionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemCustomizationsConnectionEdgeKeySpecifier
      | (() => undefined | CheckoutLineItemCustomizationsConnectionEdgeKeySpecifier);
    fields?: CheckoutLineItemCustomizationsConnectionEdgeFieldPolicy;
  };
  CheckoutLineItemCustomizationsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemCustomizationsEdgeKeySpecifier
      | (() => undefined | CheckoutLineItemCustomizationsEdgeKeySpecifier);
    fields?: CheckoutLineItemCustomizationsEdgeFieldPolicy;
  };
  CheckoutLineItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutLineItemsConnectionKeySpecifier
      | (() => undefined | CheckoutLineItemsConnectionKeySpecifier);
    fields?: CheckoutLineItemsConnectionFieldPolicy;
  };
  CheckoutLineItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutLineItemsEdgeKeySpecifier | (() => undefined | CheckoutLineItemsEdgeKeySpecifier);
    fields?: CheckoutLineItemsEdgeFieldPolicy;
  };
  CheckoutNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutNotFoundErrorKeySpecifier | (() => undefined | CheckoutNotFoundErrorKeySpecifier);
    fields?: CheckoutNotFoundErrorFieldPolicy;
  };
  CheckoutsByCartConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutsByCartConnectionKeySpecifier
      | (() => undefined | CheckoutsByCartConnectionKeySpecifier);
    fields?: CheckoutsByCartConnectionFieldPolicy;
  };
  CheckoutsByCartEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutsByCartEdgeKeySpecifier | (() => undefined | CheckoutsByCartEdgeKeySpecifier);
    fields?: CheckoutsByCartEdgeFieldPolicy;
  };
  CheckoutsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutsConnectionKeySpecifier | (() => undefined | CheckoutsConnectionKeySpecifier);
    fields?: CheckoutsConnectionFieldPolicy;
  };
  CheckoutsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutsEdgeKeySpecifier | (() => undefined | CheckoutsEdgeKeySpecifier);
    fields?: CheckoutsEdgeFieldPolicy;
  };
  CheckoutShipment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutShipmentKeySpecifier | (() => undefined | CheckoutShipmentKeySpecifier);
    fields?: CheckoutShipmentFieldPolicy;
  };
  CheckoutShipmentLineItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutShipmentLineItemKeySpecifier | (() => undefined | CheckoutShipmentLineItemKeySpecifier);
    fields?: CheckoutShipmentLineItemFieldPolicy;
  };
  CheckoutShipmentLineItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShipmentLineItemsConnectionKeySpecifier
      | (() => undefined | CheckoutShipmentLineItemsConnectionKeySpecifier);
    fields?: CheckoutShipmentLineItemsConnectionFieldPolicy;
  };
  CheckoutShipmentLineItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShipmentLineItemsEdgeKeySpecifier
      | (() => undefined | CheckoutShipmentLineItemsEdgeKeySpecifier);
    fields?: CheckoutShipmentLineItemsEdgeFieldPolicy;
  };
  CheckoutShipmentNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShipmentNotFoundErrorKeySpecifier
      | (() => undefined | CheckoutShipmentNotFoundErrorKeySpecifier);
    fields?: CheckoutShipmentNotFoundErrorFieldPolicy;
  };
  CheckoutShipmentsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShipmentsConnectionKeySpecifier
      | (() => undefined | CheckoutShipmentsConnectionKeySpecifier);
    fields?: CheckoutShipmentsConnectionFieldPolicy;
  };
  CheckoutShipmentsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutShipmentsEdgeKeySpecifier | (() => undefined | CheckoutShipmentsEdgeKeySpecifier);
    fields?: CheckoutShipmentsEdgeFieldPolicy;
  };
  CheckoutShippingRate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CheckoutShippingRateKeySpecifier | (() => undefined | CheckoutShippingRateKeySpecifier);
    fields?: CheckoutShippingRateFieldPolicy;
  };
  CheckoutShippingRateNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShippingRateNotFoundErrorKeySpecifier
      | (() => undefined | CheckoutShippingRateNotFoundErrorKeySpecifier);
    fields?: CheckoutShippingRateNotFoundErrorFieldPolicy;
  };
  CheckoutShippingRatesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShippingRatesConnectionKeySpecifier
      | (() => undefined | CheckoutShippingRatesConnectionKeySpecifier);
    fields?: CheckoutShippingRatesConnectionFieldPolicy;
  };
  CheckoutShippingRatesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CheckoutShippingRatesEdgeKeySpecifier
      | (() => undefined | CheckoutShippingRatesEdgeKeySpecifier);
    fields?: CheckoutShippingRatesEdgeFieldPolicy;
  };
  CollectCashPaymentForOrderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectCashPaymentForOrderPayloadKeySpecifier
      | (() => undefined | CollectCashPaymentForOrderPayloadKeySpecifier);
    fields?: CollectCashPaymentForOrderPayloadFieldPolicy;
  };
  ColorOptionValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ColorOptionValueKeySpecifier | (() => undefined | ColorOptionValueKeySpecifier);
    fields?: ColorOptionValueFieldPolicy;
  };
  CommentsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CommentsConnectionKeySpecifier | (() => undefined | CommentsConnectionKeySpecifier);
    fields?: CommentsConnectionFieldPolicy;
  };
  CommentsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CommentsEdgeKeySpecifier | (() => undefined | CommentsEdgeKeySpecifier);
    fields?: CommentsEdgeFieldPolicy;
  };
  ConnectFbBusinessAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ConnectFbBusinessAccountPayloadKeySpecifier
      | (() => undefined | ConnectFbBusinessAccountPayloadKeySpecifier);
    fields?: ConnectFbBusinessAccountPayloadFieldPolicy;
  };
  CreateCheckoutFromCartPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCheckoutFromCartPayloadKeySpecifier
      | (() => undefined | CreateCheckoutFromCartPayloadKeySpecifier);
    fields?: CreateCheckoutFromCartPayloadFieldPolicy;
  };
  CreateCheckoutFromCartPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCheckoutFromCartPosPayloadKeySpecifier
      | (() => undefined | CreateCheckoutFromCartPosPayloadKeySpecifier);
    fields?: CreateCheckoutFromCartPosPayloadFieldPolicy;
  };
  CreateCustomerAddressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCustomerAddressPayloadKeySpecifier
      | (() => undefined | CreateCustomerAddressPayloadKeySpecifier);
    fields?: CreateCustomerAddressPayloadFieldPolicy;
  };
  CreateCustomerAddressPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCustomerAddressPosPayloadKeySpecifier
      | (() => undefined | CreateCustomerAddressPosPayloadKeySpecifier);
    fields?: CreateCustomerAddressPosPayloadFieldPolicy;
  };
  CreateCustomerCardPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCustomerCardPayloadKeySpecifier
      | (() => undefined | CreateCustomerCardPayloadKeySpecifier);
    fields?: CreateCustomerCardPayloadFieldPolicy;
  };
  CreateCustomPackagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateCustomPackagePayloadKeySpecifier
      | (() => undefined | CreateCustomPackagePayloadKeySpecifier);
    fields?: CreateCustomPackagePayloadFieldPolicy;
  };
  CreateExternalAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateExternalAccountPayloadKeySpecifier
      | (() => undefined | CreateExternalAccountPayloadKeySpecifier);
    fields?: CreateExternalAccountPayloadFieldPolicy;
  };
  CreateExternalAccountWithDetailsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateExternalAccountWithDetailsPayloadKeySpecifier
      | (() => undefined | CreateExternalAccountWithDetailsPayloadKeySpecifier);
    fields?: CreateExternalAccountWithDetailsPayloadFieldPolicy;
  };
  CreateImageUploadsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateImageUploadsPayloadKeySpecifier
      | (() => undefined | CreateImageUploadsPayloadKeySpecifier);
    fields?: CreateImageUploadsPayloadFieldPolicy;
  };
  CreateInventoryItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateInventoryItemPayloadKeySpecifier
      | (() => undefined | CreateInventoryItemPayloadKeySpecifier);
    fields?: CreateInventoryItemPayloadFieldPolicy;
  };
  CreateLinkTokenPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateLinkTokenPayloadKeySpecifier | (() => undefined | CreateLinkTokenPayloadKeySpecifier);
    fields?: CreateLinkTokenPayloadFieldPolicy;
  };
  CreateOptionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateOptionPayloadKeySpecifier | (() => undefined | CreateOptionPayloadKeySpecifier);
    fields?: CreateOptionPayloadFieldPolicy;
  };
  CreateOrderFromCheckoutPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateOrderFromCheckoutPayloadKeySpecifier
      | (() => undefined | CreateOrderFromCheckoutPayloadKeySpecifier);
    fields?: CreateOrderFromCheckoutPayloadFieldPolicy;
  };
  CreateOrderFromCheckoutPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateOrderFromCheckoutPosPayloadKeySpecifier
      | (() => undefined | CreateOrderFromCheckoutPosPayloadKeySpecifier);
    fields?: CreateOrderFromCheckoutPosPayloadFieldPolicy;
  };
  CreateOrGetGuestCustomerPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateOrGetGuestCustomerPayloadKeySpecifier
      | (() => undefined | CreateOrGetGuestCustomerPayloadKeySpecifier);
    fields?: CreateOrGetGuestCustomerPayloadFieldPolicy;
  };
  CreatePackagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreatePackagePayloadKeySpecifier | (() => undefined | CreatePackagePayloadKeySpecifier);
    fields?: CreatePackagePayloadFieldPolicy;
  };
  CreatePaymentAccountOnboardingLinkPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreatePaymentAccountOnboardingLinkPayloadKeySpecifier
      | (() => undefined | CreatePaymentAccountOnboardingLinkPayloadKeySpecifier);
    fields?: CreatePaymentAccountOnboardingLinkPayloadFieldPolicy;
  };
  CreatePaymentAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreatePaymentAccountPayloadKeySpecifier
      | (() => undefined | CreatePaymentAccountPayloadKeySpecifier);
    fields?: CreatePaymentAccountPayloadFieldPolicy;
  };
  CreatePaymentAccountUpdateLinkPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreatePaymentAccountUpdateLinkPayloadKeySpecifier
      | (() => undefined | CreatePaymentAccountUpdateLinkPayloadKeySpecifier);
    fields?: CreatePaymentAccountUpdateLinkPayloadFieldPolicy;
  };
  CreateProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateProductPayloadKeySpecifier | (() => undefined | CreateProductPayloadKeySpecifier);
    fields?: CreateProductPayloadFieldPolicy;
  };
  CreateProfileImageUploadsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateProfileImageUploadsPayloadKeySpecifier
      | (() => undefined | CreateProfileImageUploadsPayloadKeySpecifier);
    fields?: CreateProfileImageUploadsPayloadFieldPolicy;
  };
  CreateShopCustomizationPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateShopCustomizationPayloadKeySpecifier
      | (() => undefined | CreateShopCustomizationPayloadKeySpecifier);
    fields?: CreateShopCustomizationPayloadFieldPolicy;
  };
  CreateShopPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateShopPayloadKeySpecifier | (() => undefined | CreateShopPayloadKeySpecifier);
    fields?: CreateShopPayloadFieldPolicy;
  };
  CreateShowPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateShowPayloadKeySpecifier | (() => undefined | CreateShowPayloadKeySpecifier);
    fields?: CreateShowPayloadFieldPolicy;
  };
  CreateStreamPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateStreamPayloadKeySpecifier | (() => undefined | CreateStreamPayloadKeySpecifier);
    fields?: CreateStreamPayloadFieldPolicy;
  };
  CreateStripeBankAccountTokenPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CreateStripeBankAccountTokenPayloadKeySpecifier
      | (() => undefined | CreateStripeBankAccountTokenPayloadKeySpecifier);
    fields?: CreateStripeBankAccountTokenPayloadFieldPolicy;
  };
  CreateVariantPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CreateVariantPayloadKeySpecifier | (() => undefined | CreateVariantPayloadKeySpecifier);
    fields?: CreateVariantPayloadFieldPolicy;
  };
  Customer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerKeySpecifier | (() => undefined | CustomerKeySpecifier);
    fields?: CustomerFieldPolicy;
  };
  CustomerAddress?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerAddressKeySpecifier | (() => undefined | CustomerAddressKeySpecifier);
    fields?: CustomerAddressFieldPolicy;
  };
  CustomerAddressesByCustomerConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerAddressesByCustomerConnectionKeySpecifier
      | (() => undefined | CustomerAddressesByCustomerConnectionKeySpecifier);
    fields?: CustomerAddressesByCustomerConnectionFieldPolicy;
  };
  CustomerAddressesByCustomerEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerAddressesByCustomerEdgeKeySpecifier
      | (() => undefined | CustomerAddressesByCustomerEdgeKeySpecifier);
    fields?: CustomerAddressesByCustomerEdgeFieldPolicy;
  };
  CustomerAddressesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerAddressesConnectionKeySpecifier
      | (() => undefined | CustomerAddressesConnectionKeySpecifier);
    fields?: CustomerAddressesConnectionFieldPolicy;
  };
  CustomerAddressesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerAddressesEdgeKeySpecifier | (() => undefined | CustomerAddressesEdgeKeySpecifier);
    fields?: CustomerAddressesEdgeFieldPolicy;
  };
  CustomerCard?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerCardKeySpecifier | (() => undefined | CustomerCardKeySpecifier);
    fields?: CustomerCardFieldPolicy;
  };
  CustomerEmailRequiredError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerEmailRequiredErrorKeySpecifier
      | (() => undefined | CustomerEmailRequiredErrorKeySpecifier);
    fields?: CustomerEmailRequiredErrorFieldPolicy;
  };
  CustomerNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerNotFoundErrorKeySpecifier | (() => undefined | CustomerNotFoundErrorKeySpecifier);
    fields?: CustomerNotFoundErrorFieldPolicy;
  };
  CustomerPaymentMethod?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomerPaymentMethodKeySpecifier | (() => undefined | CustomerPaymentMethodKeySpecifier);
    fields?: CustomerPaymentMethodFieldPolicy;
  };
  CustomerPaymentMethodNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerPaymentMethodNotFoundErrorKeySpecifier
      | (() => undefined | CustomerPaymentMethodNotFoundErrorKeySpecifier);
    fields?: CustomerPaymentMethodNotFoundErrorFieldPolicy;
  };
  CustomerPaymentMethodsByCustomerConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerPaymentMethodsByCustomerConnectionKeySpecifier
      | (() => undefined | CustomerPaymentMethodsByCustomerConnectionKeySpecifier);
    fields?: CustomerPaymentMethodsByCustomerConnectionFieldPolicy;
  };
  CustomerPaymentMethodsByCustomerEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerPaymentMethodsByCustomerEdgeKeySpecifier
      | (() => undefined | CustomerPaymentMethodsByCustomerEdgeKeySpecifier);
    fields?: CustomerPaymentMethodsByCustomerEdgeFieldPolicy;
  };
  CustomerPaymentMethodsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerPaymentMethodsConnectionKeySpecifier
      | (() => undefined | CustomerPaymentMethodsConnectionKeySpecifier);
    fields?: CustomerPaymentMethodsConnectionFieldPolicy;
  };
  CustomerPaymentMethodsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomerPaymentMethodsEdgeKeySpecifier
      | (() => undefined | CustomerPaymentMethodsEdgeKeySpecifier);
    fields?: CustomerPaymentMethodsEdgeFieldPolicy;
  };
  CustomizationOption?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomizationOptionKeySpecifier | (() => undefined | CustomizationOptionKeySpecifier);
    fields?: CustomizationOptionFieldPolicy;
  };
  CustomizationOptionValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CustomizationOptionValueKeySpecifier | (() => undefined | CustomizationOptionValueKeySpecifier);
    fields?: CustomizationOptionValueFieldPolicy;
  };
  DeclineAffiliateInvitePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeclineAffiliateInvitePayloadKeySpecifier
      | (() => undefined | DeclineAffiliateInvitePayloadKeySpecifier);
    fields?: DeclineAffiliateInvitePayloadFieldPolicy;
  };
  DeleteCheckoutPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DeleteCheckoutPayloadKeySpecifier | (() => undefined | DeleteCheckoutPayloadKeySpecifier);
    fields?: DeleteCheckoutPayloadFieldPolicy;
  };
  DeleteCustomerAddressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteCustomerAddressPayloadKeySpecifier
      | (() => undefined | DeleteCustomerAddressPayloadKeySpecifier);
    fields?: DeleteCustomerAddressPayloadFieldPolicy;
  };
  DeleteCustomerPaymentMethodPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteCustomerPaymentMethodPayloadKeySpecifier
      | (() => undefined | DeleteCustomerPaymentMethodPayloadKeySpecifier);
    fields?: DeleteCustomerPaymentMethodPayloadFieldPolicy;
  };
  DeleteExternalAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteExternalAccountPayloadKeySpecifier
      | (() => undefined | DeleteExternalAccountPayloadKeySpecifier);
    fields?: DeleteExternalAccountPayloadFieldPolicy;
  };
  DeleteInventoryItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteInventoryItemPayloadKeySpecifier
      | (() => undefined | DeleteInventoryItemPayloadKeySpecifier);
    fields?: DeleteInventoryItemPayloadFieldPolicy;
  };
  DeleteOptionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DeleteOptionPayloadKeySpecifier | (() => undefined | DeleteOptionPayloadKeySpecifier);
    fields?: DeleteOptionPayloadFieldPolicy;
  };
  DeletePackagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DeletePackagePayloadKeySpecifier | (() => undefined | DeletePackagePayloadKeySpecifier);
    fields?: DeletePackagePayloadFieldPolicy;
  };
  DeleteProductImagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteProductImagePayloadKeySpecifier
      | (() => undefined | DeleteProductImagePayloadKeySpecifier);
    fields?: DeleteProductImagePayloadFieldPolicy;
  };
  DeleteProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DeleteProductPayloadKeySpecifier | (() => undefined | DeleteProductPayloadKeySpecifier);
    fields?: DeleteProductPayloadFieldPolicy;
  };
  DeleteVariantImagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DeleteVariantImagePayloadKeySpecifier
      | (() => undefined | DeleteVariantImagePayloadKeySpecifier);
    fields?: DeleteVariantImagePayloadFieldPolicy;
  };
  DeleteVariantPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DeleteVariantPayloadKeySpecifier | (() => undefined | DeleteVariantPayloadKeySpecifier);
    fields?: DeleteVariantPayloadFieldPolicy;
  };
  Dimensions?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DimensionsKeySpecifier | (() => undefined | DimensionsKeySpecifier);
    fields?: DimensionsFieldPolicy;
  };
  DisableFbCommentsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DisableFbCommentsPayloadKeySpecifier | (() => undefined | DisableFbCommentsPayloadKeySpecifier);
    fields?: DisableFbCommentsPayloadFieldPolicy;
  };
  DisconnectFbBusinessAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DisconnectFbBusinessAccountPayloadKeySpecifier
      | (() => undefined | DisconnectFbBusinessAccountPayloadKeySpecifier);
    fields?: DisconnectFbBusinessAccountPayloadFieldPolicy;
  };
  DuplicateVariantOptionError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DuplicateVariantOptionErrorKeySpecifier
      | (() => undefined | DuplicateVariantOptionErrorKeySpecifier);
    fields?: DuplicateVariantOptionErrorFieldPolicy;
  };
  EmailVerificationResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EmailVerificationResponseKeySpecifier
      | (() => undefined | EmailVerificationResponseKeySpecifier);
    fields?: EmailVerificationResponseFieldPolicy;
  };
  EnableFbCommentsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EnableFbCommentsPayloadKeySpecifier | (() => undefined | EnableFbCommentsPayloadKeySpecifier);
    fields?: EnableFbCommentsPayloadFieldPolicy;
  };
  Error?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ErrorKeySpecifier | (() => undefined | ErrorKeySpecifier);
    fields?: ErrorFieldPolicy;
  };
  ExchangePublicTokenPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ExchangePublicTokenPayloadKeySpecifier
      | (() => undefined | ExchangePublicTokenPayloadKeySpecifier);
    fields?: ExchangePublicTokenPayloadFieldPolicy;
  };
  ExternalAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ExternalAccountKeySpecifier | (() => undefined | ExternalAccountKeySpecifier);
    fields?: ExternalAccountFieldPolicy;
  };
  ExternalAccountsByPaymentAccountConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ExternalAccountsByPaymentAccountConnectionKeySpecifier
      | (() => undefined | ExternalAccountsByPaymentAccountConnectionKeySpecifier);
    fields?: ExternalAccountsByPaymentAccountConnectionFieldPolicy;
  };
  ExternalAccountsByPaymentAccountEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ExternalAccountsByPaymentAccountEdgeKeySpecifier
      | (() => undefined | ExternalAccountsByPaymentAccountEdgeKeySpecifier);
    fields?: ExternalAccountsByPaymentAccountEdgeFieldPolicy;
  };
  ExternalAccountsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ExternalAccountsConnectionKeySpecifier
      | (() => undefined | ExternalAccountsConnectionKeySpecifier);
    fields?: ExternalAccountsConnectionFieldPolicy;
  };
  ExternalAccountsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ExternalAccountsEdgeKeySpecifier | (() => undefined | ExternalAccountsEdgeKeySpecifier);
    fields?: ExternalAccountsEdgeFieldPolicy;
  };
  FbApiError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbApiErrorKeySpecifier | (() => undefined | FbApiErrorKeySpecifier);
    fields?: FbApiErrorFieldPolicy;
  };
  FbBusinessAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbBusinessAccountKeySpecifier | (() => undefined | FbBusinessAccountKeySpecifier);
    fields?: FbBusinessAccountFieldPolicy;
  };
  FbBusinessAccountAlreadyConnectedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FbBusinessAccountAlreadyConnectedErrorKeySpecifier
      | (() => undefined | FbBusinessAccountAlreadyConnectedErrorKeySpecifier);
    fields?: FbBusinessAccountAlreadyConnectedErrorFieldPolicy;
  };
  FbBusinessAccountNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FbBusinessAccountNotFoundErrorKeySpecifier
      | (() => undefined | FbBusinessAccountNotFoundErrorKeySpecifier);
    fields?: FbBusinessAccountNotFoundErrorFieldPolicy;
  };
  FbComment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbCommentKeySpecifier | (() => undefined | FbCommentKeySpecifier);
    fields?: FbCommentFieldPolicy;
  };
  FbCommentsSession?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbCommentsSessionKeySpecifier | (() => undefined | FbCommentsSessionKeySpecifier);
    fields?: FbCommentsSessionFieldPolicy;
  };
  FbCommentsSessionAlreadyStartedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FbCommentsSessionAlreadyStartedErrorKeySpecifier
      | (() => undefined | FbCommentsSessionAlreadyStartedErrorKeySpecifier);
    fields?: FbCommentsSessionAlreadyStartedErrorFieldPolicy;
  };
  FbCommentsSessionNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FbCommentsSessionNotFoundErrorKeySpecifier
      | (() => undefined | FbCommentsSessionNotFoundErrorKeySpecifier);
    fields?: FbCommentsSessionNotFoundErrorFieldPolicy;
  };
  FbCommentsSessionStatusEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FbCommentsSessionStatusEventKeySpecifier
      | (() => undefined | FbCommentsSessionStatusEventKeySpecifier);
    fields?: FbCommentsSessionStatusEventFieldPolicy;
  };
  FbLive?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbLiveKeySpecifier | (() => undefined | FbLiveKeySpecifier);
    fields?: FbLiveFieldPolicy;
  };
  FbLiveNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbLiveNotFoundErrorKeySpecifier | (() => undefined | FbLiveNotFoundErrorKeySpecifier);
    fields?: FbLiveNotFoundErrorFieldPolicy;
  };
  FbPage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPageKeySpecifier | (() => undefined | FbPageKeySpecifier);
    fields?: FbPageFieldPolicy;
  };
  FbPageNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPageNotFoundErrorKeySpecifier | (() => undefined | FbPageNotFoundErrorKeySpecifier);
    fields?: FbPageNotFoundErrorFieldPolicy;
  };
  FbPagesByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPagesByShopConnectionKeySpecifier | (() => undefined | FbPagesByShopConnectionKeySpecifier);
    fields?: FbPagesByShopConnectionFieldPolicy;
  };
  FbPagesByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPagesByShopEdgeKeySpecifier | (() => undefined | FbPagesByShopEdgeKeySpecifier);
    fields?: FbPagesByShopEdgeFieldPolicy;
  };
  FbPagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPagesConnectionKeySpecifier | (() => undefined | FbPagesConnectionKeySpecifier);
    fields?: FbPagesConnectionFieldPolicy;
  };
  FbPagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPagesEdgeKeySpecifier | (() => undefined | FbPagesEdgeKeySpecifier);
    fields?: FbPagesEdgeFieldPolicy;
  };
  FbPageUser?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPageUserKeySpecifier | (() => undefined | FbPageUserKeySpecifier);
    fields?: FbPageUserFieldPolicy;
  };
  FbPageUserNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FbPageUserNotFoundErrorKeySpecifier | (() => undefined | FbPageUserNotFoundErrorKeySpecifier);
    fields?: FbPageUserNotFoundErrorFieldPolicy;
  };
  FixedShippingRate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FixedShippingRateKeySpecifier | (() => undefined | FixedShippingRateKeySpecifier);
    fields?: FixedShippingRateFieldPolicy;
  };
  FulfillOrderShipmentLineItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FulfillOrderShipmentLineItemPayloadKeySpecifier
      | (() => undefined | FulfillOrderShipmentLineItemPayloadKeySpecifier);
    fields?: FulfillOrderShipmentLineItemPayloadFieldPolicy;
  };
  Identity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | IdentityKeySpecifier | (() => undefined | IdentityKeySpecifier);
    fields?: IdentityFieldPolicy;
  };
  Image?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ImageKeySpecifier | (() => undefined | ImageKeySpecifier);
    fields?: ImageFieldPolicy;
  };
  ImageNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ImageNotFoundErrorKeySpecifier | (() => undefined | ImageNotFoundErrorKeySpecifier);
    fields?: ImageNotFoundErrorFieldPolicy;
  };
  ImageRegion?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ImageRegionKeySpecifier | (() => undefined | ImageRegionKeySpecifier);
    fields?: ImageRegionFieldPolicy;
  };
  ImageUpload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ImageUploadKeySpecifier | (() => undefined | ImageUploadKeySpecifier);
    fields?: ImageUploadFieldPolicy;
  };
  InvalidAddressError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InvalidAddressErrorKeySpecifier | (() => undefined | InvalidAddressErrorKeySpecifier);
    fields?: InvalidAddressErrorFieldPolicy;
  };
  InvalidMaxReservableQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InvalidMaxReservableQuantityErrorKeySpecifier
      | (() => undefined | InvalidMaxReservableQuantityErrorKeySpecifier);
    fields?: InvalidMaxReservableQuantityErrorFieldPolicy;
  };
  InvalidQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InvalidQuantityErrorKeySpecifier | (() => undefined | InvalidQuantityErrorKeySpecifier);
    fields?: InvalidQuantityErrorFieldPolicy;
  };
  InvalidReservationExpirationError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InvalidReservationExpirationErrorKeySpecifier
      | (() => undefined | InvalidReservationExpirationErrorKeySpecifier);
    fields?: InvalidReservationExpirationErrorFieldPolicy;
  };
  InvalidReservationQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InvalidReservationQuantityErrorKeySpecifier
      | (() => undefined | InvalidReservationQuantityErrorKeySpecifier);
    fields?: InvalidReservationQuantityErrorFieldPolicy;
  };
  InvalidSlugError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InvalidSlugErrorKeySpecifier | (() => undefined | InvalidSlugErrorKeySpecifier);
    fields?: InvalidSlugErrorFieldPolicy;
  };
  InventoryItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InventoryItemKeySpecifier | (() => undefined | InventoryItemKeySpecifier);
    fields?: InventoryItemFieldPolicy;
  };
  InventoryItemNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemNotFoundErrorKeySpecifier
      | (() => undefined | InventoryItemNotFoundErrorKeySpecifier);
    fields?: InventoryItemNotFoundErrorFieldPolicy;
  };
  InventoryItemQuantityChangedEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemQuantityChangedEventKeySpecifier
      | (() => undefined | InventoryItemQuantityChangedEventKeySpecifier);
    fields?: InventoryItemQuantityChangedEventFieldPolicy;
  };
  InventoryItemsByBarcodeConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsByBarcodeConnectionKeySpecifier
      | (() => undefined | InventoryItemsByBarcodeConnectionKeySpecifier);
    fields?: InventoryItemsByBarcodeConnectionFieldPolicy;
  };
  InventoryItemsByBarcodeEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsByBarcodeEdgeKeySpecifier
      | (() => undefined | InventoryItemsByBarcodeEdgeKeySpecifier);
    fields?: InventoryItemsByBarcodeEdgeFieldPolicy;
  };
  InventoryItemsByProductConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsByProductConnectionKeySpecifier
      | (() => undefined | InventoryItemsByProductConnectionKeySpecifier);
    fields?: InventoryItemsByProductConnectionFieldPolicy;
  };
  InventoryItemsByProductEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsByProductEdgeKeySpecifier
      | (() => undefined | InventoryItemsByProductEdgeKeySpecifier);
    fields?: InventoryItemsByProductEdgeFieldPolicy;
  };
  InventoryItemsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsByShopConnectionKeySpecifier
      | (() => undefined | InventoryItemsByShopConnectionKeySpecifier);
    fields?: InventoryItemsByShopConnectionFieldPolicy;
  };
  InventoryItemsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InventoryItemsByShopEdgeKeySpecifier | (() => undefined | InventoryItemsByShopEdgeKeySpecifier);
    fields?: InventoryItemsByShopEdgeFieldPolicy;
  };
  InventoryItemsBySkuConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InventoryItemsBySkuConnectionKeySpecifier
      | (() => undefined | InventoryItemsBySkuConnectionKeySpecifier);
    fields?: InventoryItemsBySkuConnectionFieldPolicy;
  };
  InventoryItemsBySkuEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InventoryItemsBySkuEdgeKeySpecifier | (() => undefined | InventoryItemsBySkuEdgeKeySpecifier);
    fields?: InventoryItemsBySkuEdgeFieldPolicy;
  };
  InventoryItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InventoryItemsConnectionKeySpecifier | (() => undefined | InventoryItemsConnectionKeySpecifier);
    fields?: InventoryItemsConnectionFieldPolicy;
  };
  InventoryItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | InventoryItemsEdgeKeySpecifier | (() => undefined | InventoryItemsEdgeKeySpecifier);
    fields?: InventoryItemsEdgeFieldPolicy;
  };
  InviteShowAffiliatePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | InviteShowAffiliatePayloadKeySpecifier
      | (() => undefined | InviteShowAffiliatePayloadKeySpecifier);
    fields?: InviteShowAffiliatePayloadFieldPolicy;
  };
  ItemAlreadyInCartError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ItemAlreadyInCartErrorKeySpecifier | (() => undefined | ItemAlreadyInCartErrorKeySpecifier);
    fields?: ItemAlreadyInCartErrorFieldPolicy;
  };
  Length?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LengthKeySpecifier | (() => undefined | LengthKeySpecifier);
    fields?: LengthFieldPolicy;
  };
  LineItemsCountError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LineItemsCountErrorKeySpecifier | (() => undefined | LineItemsCountErrorKeySpecifier);
    fields?: LineItemsCountErrorFieldPolicy;
  };
  LinkFbPageUserPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LinkFbPageUserPayloadKeySpecifier | (() => undefined | LinkFbPageUserPayloadKeySpecifier);
    fields?: LinkFbPageUserPayloadFieldPolicy;
  };
  LivesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LivesConnectionKeySpecifier | (() => undefined | LivesConnectionKeySpecifier);
    fields?: LivesConnectionFieldPolicy;
  };
  LivesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LivesEdgeKeySpecifier | (() => undefined | LivesEdgeKeySpecifier);
    fields?: LivesEdgeFieldPolicy;
  };
  LocationInventoriesByInventoryItemConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoriesByInventoryItemConnectionKeySpecifier
      | (() => undefined | LocationInventoriesByInventoryItemConnectionKeySpecifier);
    fields?: LocationInventoriesByInventoryItemConnectionFieldPolicy;
  };
  LocationInventoriesByInventoryItemEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoriesByInventoryItemEdgeKeySpecifier
      | (() => undefined | LocationInventoriesByInventoryItemEdgeKeySpecifier);
    fields?: LocationInventoriesByInventoryItemEdgeFieldPolicy;
  };
  LocationInventoriesByShopLocationConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoriesByShopLocationConnectionKeySpecifier
      | (() => undefined | LocationInventoriesByShopLocationConnectionKeySpecifier);
    fields?: LocationInventoriesByShopLocationConnectionFieldPolicy;
  };
  LocationInventoriesByShopLocationEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoriesByShopLocationEdgeKeySpecifier
      | (() => undefined | LocationInventoriesByShopLocationEdgeKeySpecifier);
    fields?: LocationInventoriesByShopLocationEdgeFieldPolicy;
  };
  LocationInventoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoriesConnectionKeySpecifier
      | (() => undefined | LocationInventoriesConnectionKeySpecifier);
    fields?: LocationInventoriesConnectionFieldPolicy;
  };
  LocationInventoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LocationInventoriesEdgeKeySpecifier | (() => undefined | LocationInventoriesEdgeKeySpecifier);
    fields?: LocationInventoriesEdgeFieldPolicy;
  };
  LocationInventory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LocationInventoryKeySpecifier | (() => undefined | LocationInventoryKeySpecifier);
    fields?: LocationInventoryFieldPolicy;
  };
  LocationInventoryAlreadyExistsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoryAlreadyExistsErrorKeySpecifier
      | (() => undefined | LocationInventoryAlreadyExistsErrorKeySpecifier);
    fields?: LocationInventoryAlreadyExistsErrorFieldPolicy;
  };
  LocationInventoryNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LocationInventoryNotFoundErrorKeySpecifier
      | (() => undefined | LocationInventoryNotFoundErrorKeySpecifier);
    fields?: LocationInventoryNotFoundErrorFieldPolicy;
  };
  MarkShopOrderAsFulfilledPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarkShopOrderAsFulfilledPayloadKeySpecifier
      | (() => undefined | MarkShopOrderAsFulfilledPayloadKeySpecifier);
    fields?: MarkShopOrderAsFulfilledPayloadFieldPolicy;
  };
  MarkShopOrderAsPickedPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarkShopOrderAsPickedPayloadKeySpecifier
      | (() => undefined | MarkShopOrderAsPickedPayloadKeySpecifier);
    fields?: MarkShopOrderAsPickedPayloadFieldPolicy;
  };
  Money?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | MoneyKeySpecifier | (() => undefined | MoneyKeySpecifier);
    fields?: MoneyFieldPolicy;
  };
  Mutation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier);
    fields?: MutationFieldPolicy;
  };
  Node?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NodeKeySpecifier | (() => undefined | NodeKeySpecifier);
    fields?: NodeFieldPolicy;
  };
  NoItemsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NoItemsErrorKeySpecifier | (() => undefined | NoItemsErrorKeySpecifier);
    fields?: NoItemsErrorFieldPolicy;
  };
  Option?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionKeySpecifier | (() => undefined | OptionKeySpecifier);
    fields?: OptionFieldPolicy;
  };
  OptionNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionNotFoundErrorKeySpecifier | (() => undefined | OptionNotFoundErrorKeySpecifier);
    fields?: OptionNotFoundErrorFieldPolicy;
  };
  OptionsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionsConnectionKeySpecifier | (() => undefined | OptionsConnectionKeySpecifier);
    fields?: OptionsConnectionFieldPolicy;
  };
  OptionsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionsEdgeKeySpecifier | (() => undefined | OptionsEdgeKeySpecifier);
    fields?: OptionsEdgeFieldPolicy;
  };
  OptionValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionValueKeySpecifier | (() => undefined | OptionValueKeySpecifier);
    fields?: OptionValueFieldPolicy;
  };
  OptionValuesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionValuesConnectionKeySpecifier | (() => undefined | OptionValuesConnectionKeySpecifier);
    fields?: OptionValuesConnectionFieldPolicy;
  };
  OptionValuesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OptionValuesEdgeKeySpecifier | (() => undefined | OptionValuesEdgeKeySpecifier);
    fields?: OptionValuesEdgeFieldPolicy;
  };
  Order?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderKeySpecifier | (() => undefined | OrderKeySpecifier);
    fields?: OrderFieldPolicy;
  };
  OrderFulfilmentLineItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderFulfilmentLineItemKeySpecifier | (() => undefined | OrderFulfilmentLineItemKeySpecifier);
    fields?: OrderFulfilmentLineItemFieldPolicy;
  };
  OrderFulfilmentlineItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderFulfilmentlineItemsConnectionKeySpecifier
      | (() => undefined | OrderFulfilmentlineItemsConnectionKeySpecifier);
    fields?: OrderFulfilmentlineItemsConnectionFieldPolicy;
  };
  OrderFulfilmentlineItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderFulfilmentlineItemsEdgeKeySpecifier
      | (() => undefined | OrderFulfilmentlineItemsEdgeKeySpecifier);
    fields?: OrderFulfilmentlineItemsEdgeFieldPolicy;
  };
  OrderLineItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderLineItemKeySpecifier | (() => undefined | OrderLineItemKeySpecifier);
    fields?: OrderLineItemFieldPolicy;
  };
  OrderLineItemCustomization?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderLineItemCustomizationKeySpecifier
      | (() => undefined | OrderLineItemCustomizationKeySpecifier);
    fields?: OrderLineItemCustomizationFieldPolicy;
  };
  OrderLineItemCustomizationsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderLineItemCustomizationsConnectionKeySpecifier
      | (() => undefined | OrderLineItemCustomizationsConnectionKeySpecifier);
    fields?: OrderLineItemCustomizationsConnectionFieldPolicy;
  };
  OrderLineItemCustomizationsConnectionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderLineItemCustomizationsConnectionConnectionKeySpecifier
      | (() => undefined | OrderLineItemCustomizationsConnectionConnectionKeySpecifier);
    fields?: OrderLineItemCustomizationsConnectionConnectionFieldPolicy;
  };
  OrderLineItemCustomizationsConnectionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderLineItemCustomizationsConnectionEdgeKeySpecifier
      | (() => undefined | OrderLineItemCustomizationsConnectionEdgeKeySpecifier);
    fields?: OrderLineItemCustomizationsConnectionEdgeFieldPolicy;
  };
  OrderLineItemCustomizationsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderLineItemCustomizationsEdgeKeySpecifier
      | (() => undefined | OrderLineItemCustomizationsEdgeKeySpecifier);
    fields?: OrderLineItemCustomizationsEdgeFieldPolicy;
  };
  OrderLineItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderLineItemsConnectionKeySpecifier | (() => undefined | OrderLineItemsConnectionKeySpecifier);
    fields?: OrderLineItemsConnectionFieldPolicy;
  };
  OrderLineItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderLineItemsEdgeKeySpecifier | (() => undefined | OrderLineItemsEdgeKeySpecifier);
    fields?: OrderLineItemsEdgeFieldPolicy;
  };
  OrderPackage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderPackageKeySpecifier | (() => undefined | OrderPackageKeySpecifier);
    fields?: OrderPackageFieldPolicy;
  };
  OrderPackagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderPackagesConnectionKeySpecifier | (() => undefined | OrderPackagesConnectionKeySpecifier);
    fields?: OrderPackagesConnectionFieldPolicy;
  };
  OrderPackagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderPackagesEdgeKeySpecifier | (() => undefined | OrderPackagesEdgeKeySpecifier);
    fields?: OrderPackagesEdgeFieldPolicy;
  };
  OrdersByCustomerConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrdersByCustomerConnectionKeySpecifier
      | (() => undefined | OrdersByCustomerConnectionKeySpecifier);
    fields?: OrdersByCustomerConnectionFieldPolicy;
  };
  OrdersByCustomerEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrdersByCustomerEdgeKeySpecifier | (() => undefined | OrdersByCustomerEdgeKeySpecifier);
    fields?: OrdersByCustomerEdgeFieldPolicy;
  };
  OrdersConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrdersConnectionKeySpecifier | (() => undefined | OrdersConnectionKeySpecifier);
    fields?: OrdersConnectionFieldPolicy;
  };
  OrdersEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrdersEdgeKeySpecifier | (() => undefined | OrdersEdgeKeySpecifier);
    fields?: OrdersEdgeFieldPolicy;
  };
  OrderShipment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderShipmentKeySpecifier | (() => undefined | OrderShipmentKeySpecifier);
    fields?: OrderShipmentFieldPolicy;
  };
  OrderShipmentLineItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderShipmentLineItemKeySpecifier | (() => undefined | OrderShipmentLineItemKeySpecifier);
    fields?: OrderShipmentLineItemFieldPolicy;
  };
  OrderShipmentLineItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentLineItemsConnectionKeySpecifier
      | (() => undefined | OrderShipmentLineItemsConnectionKeySpecifier);
    fields?: OrderShipmentLineItemsConnectionFieldPolicy;
  };
  OrderShipmentLineItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentLineItemsEdgeKeySpecifier
      | (() => undefined | OrderShipmentLineItemsEdgeKeySpecifier);
    fields?: OrderShipmentLineItemsEdgeFieldPolicy;
  };
  OrderShipmentsByOrderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentsByOrderConnectionKeySpecifier
      | (() => undefined | OrderShipmentsByOrderConnectionKeySpecifier);
    fields?: OrderShipmentsByOrderConnectionFieldPolicy;
  };
  OrderShipmentsByOrderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentsByOrderEdgeKeySpecifier
      | (() => undefined | OrderShipmentsByOrderEdgeKeySpecifier);
    fields?: OrderShipmentsByOrderEdgeFieldPolicy;
  };
  OrderShipmentsByShopOrderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentsByShopOrderConnectionKeySpecifier
      | (() => undefined | OrderShipmentsByShopOrderConnectionKeySpecifier);
    fields?: OrderShipmentsByShopOrderConnectionFieldPolicy;
  };
  OrderShipmentsByShopOrderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderShipmentsByShopOrderEdgeKeySpecifier
      | (() => undefined | OrderShipmentsByShopOrderEdgeKeySpecifier);
    fields?: OrderShipmentsByShopOrderEdgeFieldPolicy;
  };
  OrderShipmentsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderShipmentsConnectionKeySpecifier | (() => undefined | OrderShipmentsConnectionKeySpecifier);
    fields?: OrderShipmentsConnectionFieldPolicy;
  };
  OrderShipmentsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderShipmentsEdgeKeySpecifier | (() => undefined | OrderShipmentsEdgeKeySpecifier);
    fields?: OrderShipmentsEdgeFieldPolicy;
  };
  OutOfStockError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OutOfStockErrorKeySpecifier | (() => undefined | OutOfStockErrorKeySpecifier);
    fields?: OutOfStockErrorFieldPolicy;
  };
  PackItemsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PackItemsPayloadKeySpecifier | (() => undefined | PackItemsPayloadKeySpecifier);
    fields?: PackItemsPayloadFieldPolicy;
  };
  PageInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier);
    fields?: PageInfoFieldPolicy;
  };
  PagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PagesConnectionKeySpecifier | (() => undefined | PagesConnectionKeySpecifier);
    fields?: PagesConnectionFieldPolicy;
  };
  PagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PagesEdgeKeySpecifier | (() => undefined | PagesEdgeKeySpecifier);
    fields?: PagesEdgeFieldPolicy;
  };
  ParentServicelevel?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ParentServicelevelKeySpecifier | (() => undefined | ParentServicelevelKeySpecifier);
    fields?: ParentServicelevelFieldPolicy;
  };
  Payment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentKeySpecifier | (() => undefined | PaymentKeySpecifier);
    fields?: PaymentFieldPolicy;
  };
  PaymentAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentAccountKeySpecifier | (() => undefined | PaymentAccountKeySpecifier);
    fields?: PaymentAccountFieldPolicy;
  };
  PaymentAccountAlreadyExistsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountAlreadyExistsErrorKeySpecifier
      | (() => undefined | PaymentAccountAlreadyExistsErrorKeySpecifier);
    fields?: PaymentAccountAlreadyExistsErrorFieldPolicy;
  };
  PaymentAccountLink?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentAccountLinkKeySpecifier | (() => undefined | PaymentAccountLinkKeySpecifier);
    fields?: PaymentAccountLinkFieldPolicy;
  };
  PaymentAccountNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountNotFoundErrorKeySpecifier
      | (() => undefined | PaymentAccountNotFoundErrorKeySpecifier);
    fields?: PaymentAccountNotFoundErrorFieldPolicy;
  };
  PaymentAccountsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountsByShopConnectionKeySpecifier
      | (() => undefined | PaymentAccountsByShopConnectionKeySpecifier);
    fields?: PaymentAccountsByShopConnectionFieldPolicy;
  };
  PaymentAccountsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountsByShopEdgeKeySpecifier
      | (() => undefined | PaymentAccountsByShopEdgeKeySpecifier);
    fields?: PaymentAccountsByShopEdgeFieldPolicy;
  };
  PaymentAccountsByShopSlugConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountsByShopSlugConnectionKeySpecifier
      | (() => undefined | PaymentAccountsByShopSlugConnectionKeySpecifier);
    fields?: PaymentAccountsByShopSlugConnectionFieldPolicy;
  };
  PaymentAccountsByShopSlugEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountsByShopSlugEdgeKeySpecifier
      | (() => undefined | PaymentAccountsByShopSlugEdgeKeySpecifier);
    fields?: PaymentAccountsByShopSlugEdgeFieldPolicy;
  };
  PaymentAccountsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PaymentAccountsConnectionKeySpecifier
      | (() => undefined | PaymentAccountsConnectionKeySpecifier);
    fields?: PaymentAccountsConnectionFieldPolicy;
  };
  PaymentAccountsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentAccountsEdgeKeySpecifier | (() => undefined | PaymentAccountsEdgeKeySpecifier);
    fields?: PaymentAccountsEdgeFieldPolicy;
  };
  PaymentError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentErrorKeySpecifier | (() => undefined | PaymentErrorKeySpecifier);
    fields?: PaymentErrorFieldPolicy;
  };
  PaymentsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentsConnectionKeySpecifier | (() => undefined | PaymentsConnectionKeySpecifier);
    fields?: PaymentsConnectionFieldPolicy;
  };
  PaymentsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PaymentsEdgeKeySpecifier | (() => undefined | PaymentsEdgeKeySpecifier);
    fields?: PaymentsEdgeFieldPolicy;
  };
  PhoneNumberVerificationResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PhoneNumberVerificationResponseKeySpecifier
      | (() => undefined | PhoneNumberVerificationResponseKeySpecifier);
    fields?: PhoneNumberVerificationResponseFieldPolicy;
  };
  PickupShippingRate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PickupShippingRateKeySpecifier | (() => undefined | PickupShippingRateKeySpecifier);
    fields?: PickupShippingRateFieldPolicy;
  };
  PlaidLink?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PlaidLinkKeySpecifier | (() => undefined | PlaidLinkKeySpecifier);
    fields?: PlaidLinkFieldPolicy;
  };
  Prices?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PricesKeySpecifier | (() => undefined | PricesKeySpecifier);
    fields?: PricesFieldPolicy;
  };
  PrintPackagePackingSlipPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PrintPackagePackingSlipPayloadKeySpecifier
      | (() => undefined | PrintPackagePackingSlipPayloadKeySpecifier);
    fields?: PrintPackagePackingSlipPayloadFieldPolicy;
  };
  PrintPackingSlipPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PrintPackingSlipPayloadKeySpecifier | (() => undefined | PrintPackingSlipPayloadKeySpecifier);
    fields?: PrintPackingSlipPayloadFieldPolicy;
  };
  ProcessCardReaderPaymentIntentPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ProcessCardReaderPaymentIntentPayloadKeySpecifier
      | (() => undefined | ProcessCardReaderPaymentIntentPayloadKeySpecifier);
    fields?: ProcessCardReaderPaymentIntentPayloadFieldPolicy;
  };
  Product?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductKeySpecifier | (() => undefined | ProductKeySpecifier);
    fields?: ProductFieldPolicy;
  };
  ProductAlreadyArchivedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ProductAlreadyArchivedErrorKeySpecifier
      | (() => undefined | ProductAlreadyArchivedErrorKeySpecifier);
    fields?: ProductAlreadyArchivedErrorFieldPolicy;
  };
  ProductAlreadyPublishedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ProductAlreadyPublishedErrorKeySpecifier
      | (() => undefined | ProductAlreadyPublishedErrorKeySpecifier);
    fields?: ProductAlreadyPublishedErrorFieldPolicy;
  };
  ProductArchivedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductArchivedErrorKeySpecifier | (() => undefined | ProductArchivedErrorKeySpecifier);
    fields?: ProductArchivedErrorFieldPolicy;
  };
  ProductImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductImageKeySpecifier | (() => undefined | ProductImageKeySpecifier);
    fields?: ProductImageFieldPolicy;
  };
  ProductImagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductImagesConnectionKeySpecifier | (() => undefined | ProductImagesConnectionKeySpecifier);
    fields?: ProductImagesConnectionFieldPolicy;
  };
  ProductImagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductImagesEdgeKeySpecifier | (() => undefined | ProductImagesEdgeKeySpecifier);
    fields?: ProductImagesEdgeFieldPolicy;
  };
  ProductInventoryQuantityChangedEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ProductInventoryQuantityChangedEventKeySpecifier
      | (() => undefined | ProductInventoryQuantityChangedEventKeySpecifier);
    fields?: ProductInventoryQuantityChangedEventFieldPolicy;
  };
  ProductNotArchivedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductNotArchivedErrorKeySpecifier | (() => undefined | ProductNotArchivedErrorKeySpecifier);
    fields?: ProductNotArchivedErrorFieldPolicy;
  };
  ProductNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductNotFoundErrorKeySpecifier | (() => undefined | ProductNotFoundErrorKeySpecifier);
    fields?: ProductNotFoundErrorFieldPolicy;
  };
  ProductNotPublishedError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductNotPublishedErrorKeySpecifier | (() => undefined | ProductNotPublishedErrorKeySpecifier);
    fields?: ProductNotPublishedErrorFieldPolicy;
  };
  ProductPrices?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductPricesKeySpecifier | (() => undefined | ProductPricesKeySpecifier);
    fields?: ProductPricesFieldPolicy;
  };
  ProductsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductsByShopConnectionKeySpecifier | (() => undefined | ProductsByShopConnectionKeySpecifier);
    fields?: ProductsByShopConnectionFieldPolicy;
  };
  ProductsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductsByShopEdgeKeySpecifier | (() => undefined | ProductsByShopEdgeKeySpecifier);
    fields?: ProductsByShopEdgeFieldPolicy;
  };
  ProductsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductsConnectionKeySpecifier | (() => undefined | ProductsConnectionKeySpecifier);
    fields?: ProductsConnectionFieldPolicy;
  };
  ProductsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProductsEdgeKeySpecifier | (() => undefined | ProductsEdgeKeySpecifier);
    fields?: ProductsEdgeFieldPolicy;
  };
  ProductSlugAlreadyExistsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ProductSlugAlreadyExistsErrorKeySpecifier
      | (() => undefined | ProductSlugAlreadyExistsErrorKeySpecifier);
    fields?: ProductSlugAlreadyExistsErrorFieldPolicy;
  };
  ProfileImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProfileImageKeySpecifier | (() => undefined | ProfileImageKeySpecifier);
    fields?: ProfileImageFieldPolicy;
  };
  ProfileImageUpload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ProfileImageUploadKeySpecifier | (() => undefined | ProfileImageUploadKeySpecifier);
    fields?: ProfileImageUploadFieldPolicy;
  };
  PublishProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PublishProductPayloadKeySpecifier | (() => undefined | PublishProductPayloadKeySpecifier);
    fields?: PublishProductPayloadFieldPolicy;
  };
  PurchaseShippingLabelPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PurchaseShippingLabelPayloadKeySpecifier
      | (() => undefined | PurchaseShippingLabelPayloadKeySpecifier);
    fields?: PurchaseShippingLabelPayloadFieldPolicy;
  };
  Quantity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | QuantityKeySpecifier | (() => undefined | QuantityKeySpecifier);
    fields?: QuantityFieldPolicy;
  };
  Query?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier);
    fields?: QueryFieldPolicy;
  };
  Rate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RateKeySpecifier | (() => undefined | RateKeySpecifier);
    fields?: RateFieldPolicy;
  };
  ReconnectFbBusinessAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReconnectFbBusinessAccountPayloadKeySpecifier
      | (() => undefined | ReconnectFbBusinessAccountPayloadKeySpecifier);
    fields?: ReconnectFbBusinessAccountPayloadFieldPolicy;
  };
  Refund?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RefundKeySpecifier | (() => undefined | RefundKeySpecifier);
    fields?: RefundFieldPolicy;
  };
  RefundsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RefundsConnectionKeySpecifier | (() => undefined | RefundsConnectionKeySpecifier);
    fields?: RefundsConnectionFieldPolicy;
  };
  RefundsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RefundsEdgeKeySpecifier | (() => undefined | RefundsEdgeKeySpecifier);
    fields?: RefundsEdgeFieldPolicy;
  };
  ReleaseInventoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReleaseInventoryPayloadKeySpecifier | (() => undefined | ReleaseInventoryPayloadKeySpecifier);
    fields?: ReleaseInventoryPayloadFieldPolicy;
  };
  RemoveItemFromCartPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RemoveItemFromCartPayloadKeySpecifier
      | (() => undefined | RemoveItemFromCartPayloadKeySpecifier);
    fields?: RemoveItemFromCartPayloadFieldPolicy;
  };
  RemoveItemFromCartPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RemoveItemFromCartPosPayloadKeySpecifier
      | (() => undefined | RemoveItemFromCartPosPayloadKeySpecifier);
    fields?: RemoveItemFromCartPosPayloadFieldPolicy;
  };
  RemoveLocationInventoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RemoveLocationInventoryPayloadKeySpecifier
      | (() => undefined | RemoveLocationInventoryPayloadKeySpecifier);
    fields?: RemoveLocationInventoryPayloadFieldPolicy;
  };
  RemoveOptionValuePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RemoveOptionValuePayloadKeySpecifier | (() => undefined | RemoveOptionValuePayloadKeySpecifier);
    fields?: RemoveOptionValuePayloadFieldPolicy;
  };
  RemoveVariantOptionValuePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RemoveVariantOptionValuePayloadKeySpecifier
      | (() => undefined | RemoveVariantOptionValuePayloadKeySpecifier);
    fields?: RemoveVariantOptionValuePayloadFieldPolicy;
  };
  RequestEmailVerificationPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RequestEmailVerificationPayloadKeySpecifier
      | (() => undefined | RequestEmailVerificationPayloadKeySpecifier);
    fields?: RequestEmailVerificationPayloadFieldPolicy;
  };
  Reservation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReservationKeySpecifier | (() => undefined | ReservationKeySpecifier);
    fields?: ReservationFieldPolicy;
  };
  ReservationNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReservationNotFoundErrorKeySpecifier | (() => undefined | ReservationNotFoundErrorKeySpecifier);
    fields?: ReservationNotFoundErrorFieldPolicy;
  };
  ReservationsByInventoryItemConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReservationsByInventoryItemConnectionKeySpecifier
      | (() => undefined | ReservationsByInventoryItemConnectionKeySpecifier);
    fields?: ReservationsByInventoryItemConnectionFieldPolicy;
  };
  ReservationsByInventoryItemEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReservationsByInventoryItemEdgeKeySpecifier
      | (() => undefined | ReservationsByInventoryItemEdgeKeySpecifier);
    fields?: ReservationsByInventoryItemEdgeFieldPolicy;
  };
  ReservationsByLocationInventoryConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReservationsByLocationInventoryConnectionKeySpecifier
      | (() => undefined | ReservationsByLocationInventoryConnectionKeySpecifier);
    fields?: ReservationsByLocationInventoryConnectionFieldPolicy;
  };
  ReservationsByLocationInventoryEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReservationsByLocationInventoryEdgeKeySpecifier
      | (() => undefined | ReservationsByLocationInventoryEdgeKeySpecifier);
    fields?: ReservationsByLocationInventoryEdgeFieldPolicy;
  };
  ReservationsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReservationsConnectionKeySpecifier | (() => undefined | ReservationsConnectionKeySpecifier);
    fields?: ReservationsConnectionFieldPolicy;
  };
  ReservationsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReservationsEdgeKeySpecifier | (() => undefined | ReservationsEdgeKeySpecifier);
    fields?: ReservationsEdgeFieldPolicy;
  };
  ReservedQuantity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReservedQuantityKeySpecifier | (() => undefined | ReservedQuantityKeySpecifier);
    fields?: ReservedQuantityFieldPolicy;
  };
  ReserveInventoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ReserveInventoryPayloadKeySpecifier | (() => undefined | ReserveInventoryPayloadKeySpecifier);
    fields?: ReserveInventoryPayloadFieldPolicy;
  };
  ResponseMessage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ResponseMessageKeySpecifier | (() => undefined | ResponseMessageKeySpecifier);
    fields?: ResponseMessageFieldPolicy;
  };
  SearchCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchCategoriesConnectionKeySpecifier
      | (() => undefined | SearchCategoriesConnectionKeySpecifier);
    fields?: SearchCategoriesConnectionFieldPolicy;
  };
  SearchCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchCategoriesEdgeKeySpecifier | (() => undefined | SearchCategoriesEdgeKeySpecifier);
    fields?: SearchCategoriesEdgeFieldPolicy;
  };
  SearchOrdersConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchOrdersConnectionKeySpecifier | (() => undefined | SearchOrdersConnectionKeySpecifier);
    fields?: SearchOrdersConnectionFieldPolicy;
  };
  SearchOrdersEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchOrdersEdgeKeySpecifier | (() => undefined | SearchOrdersEdgeKeySpecifier);
    fields?: SearchOrdersEdgeFieldPolicy;
  };
  SearchProductsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchProductsByShopConnectionKeySpecifier
      | (() => undefined | SearchProductsByShopConnectionKeySpecifier);
    fields?: SearchProductsByShopConnectionFieldPolicy;
  };
  SearchProductsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchProductsByShopEdgeKeySpecifier | (() => undefined | SearchProductsByShopEdgeKeySpecifier);
    fields?: SearchProductsByShopEdgeFieldPolicy;
  };
  SearchProductsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchProductsConnectionKeySpecifier | (() => undefined | SearchProductsConnectionKeySpecifier);
    fields?: SearchProductsConnectionFieldPolicy;
  };
  SearchProductsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchProductsEdgeKeySpecifier | (() => undefined | SearchProductsEdgeKeySpecifier);
    fields?: SearchProductsEdgeFieldPolicy;
  };
  SearchShopOrdersByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchShopOrdersByShopConnectionKeySpecifier
      | (() => undefined | SearchShopOrdersByShopConnectionKeySpecifier);
    fields?: SearchShopOrdersByShopConnectionFieldPolicy;
  };
  SearchShopOrdersByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchShopOrdersByShopEdgeKeySpecifier
      | (() => undefined | SearchShopOrdersByShopEdgeKeySpecifier);
    fields?: SearchShopOrdersByShopEdgeFieldPolicy;
  };
  SearchShopsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchShopsConnectionKeySpecifier | (() => undefined | SearchShopsConnectionKeySpecifier);
    fields?: SearchShopsConnectionFieldPolicy;
  };
  SearchShopsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchShopsEdgeKeySpecifier | (() => undefined | SearchShopsEdgeKeySpecifier);
    fields?: SearchShopsEdgeFieldPolicy;
  };
  SearchShowsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchShowsByShopConnectionKeySpecifier
      | (() => undefined | SearchShowsByShopConnectionKeySpecifier);
    fields?: SearchShowsByShopConnectionFieldPolicy;
  };
  SearchShowsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchShowsByShopEdgeKeySpecifier | (() => undefined | SearchShowsByShopEdgeKeySpecifier);
    fields?: SearchShowsByShopEdgeFieldPolicy;
  };
  SearchShowsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchShowsConnectionKeySpecifier | (() => undefined | SearchShowsConnectionKeySpecifier);
    fields?: SearchShowsConnectionFieldPolicy;
  };
  SearchShowsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchShowsEdgeKeySpecifier | (() => undefined | SearchShowsEdgeKeySpecifier);
    fields?: SearchShowsEdgeFieldPolicy;
  };
  SearchTaxCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchTaxCategoriesConnectionKeySpecifier
      | (() => undefined | SearchTaxCategoriesConnectionKeySpecifier);
    fields?: SearchTaxCategoriesConnectionFieldPolicy;
  };
  SearchTaxCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SearchTaxCategoriesEdgeKeySpecifier | (() => undefined | SearchTaxCategoriesEdgeKeySpecifier);
    fields?: SearchTaxCategoriesEdgeFieldPolicy;
  };
  SelectCheckoutShipmentShippingRatePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SelectCheckoutShipmentShippingRatePayloadKeySpecifier
      | (() => undefined | SelectCheckoutShipmentShippingRatePayloadKeySpecifier);
    fields?: SelectCheckoutShipmentShippingRatePayloadFieldPolicy;
  };
  SelectOption?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SelectOptionKeySpecifier | (() => undefined | SelectOptionKeySpecifier);
    fields?: SelectOptionFieldPolicy;
  };
  SellerCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SellerCategoriesConnectionKeySpecifier
      | (() => undefined | SellerCategoriesConnectionKeySpecifier);
    fields?: SellerCategoriesConnectionFieldPolicy;
  };
  SellerCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SellerCategoriesEdgeKeySpecifier | (() => undefined | SellerCategoriesEdgeKeySpecifier);
    fields?: SellerCategoriesEdgeFieldPolicy;
  };
  SendConfirmationEmailToCustomerPOSPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SendConfirmationEmailToCustomerPOSPayloadKeySpecifier
      | (() => undefined | SendConfirmationEmailToCustomerPOSPayloadKeySpecifier);
    fields?: SendConfirmationEmailToCustomerPOSPayloadFieldPolicy;
  };
  SendVerificationCodePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SendVerificationCodePayloadKeySpecifier
      | (() => undefined | SendVerificationCodePayloadKeySpecifier);
    fields?: SendVerificationCodePayloadFieldPolicy;
  };
  ServiceLevelWithParent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ServiceLevelWithParentKeySpecifier | (() => undefined | ServiceLevelWithParentKeySpecifier);
    fields?: ServiceLevelWithParentFieldPolicy;
  };
  SetupShopPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SetupShopPayloadKeySpecifier | (() => undefined | SetupShopPayloadKeySpecifier);
    fields?: SetupShopPayloadFieldPolicy;
  };
  ShipmentRatesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShipmentRatesPayloadKeySpecifier | (() => undefined | ShipmentRatesPayloadKeySpecifier);
    fields?: ShipmentRatesPayloadFieldPolicy;
  };
  ShippingCarrierAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingCarrierAccountKeySpecifier | (() => undefined | ShippingCarrierAccountKeySpecifier);
    fields?: ShippingCarrierAccountFieldPolicy;
  };
  ShippingCarrierAccountsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierAccountsByShopConnectionKeySpecifier
      | (() => undefined | ShippingCarrierAccountsByShopConnectionKeySpecifier);
    fields?: ShippingCarrierAccountsByShopConnectionFieldPolicy;
  };
  ShippingCarrierAccountsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierAccountsByShopEdgeKeySpecifier
      | (() => undefined | ShippingCarrierAccountsByShopEdgeKeySpecifier);
    fields?: ShippingCarrierAccountsByShopEdgeFieldPolicy;
  };
  ShippingCarrierPackage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingCarrierPackageKeySpecifier | (() => undefined | ShippingCarrierPackageKeySpecifier);
    fields?: ShippingCarrierPackageFieldPolicy;
  };
  ShippingCarrierPackagesByShippingCarrierConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackagesByShippingCarrierConnectionKeySpecifier
      | (() => undefined | ShippingCarrierPackagesByShippingCarrierConnectionKeySpecifier);
    fields?: ShippingCarrierPackagesByShippingCarrierConnectionFieldPolicy;
  };
  ShippingCarrierPackagesByShippingCarrierEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackagesByShippingCarrierEdgeKeySpecifier
      | (() => undefined | ShippingCarrierPackagesByShippingCarrierEdgeKeySpecifier);
    fields?: ShippingCarrierPackagesByShippingCarrierEdgeFieldPolicy;
  };
  ShippingCarrierPackagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackagesConnectionKeySpecifier
      | (() => undefined | ShippingCarrierPackagesConnectionKeySpecifier);
    fields?: ShippingCarrierPackagesConnectionFieldPolicy;
  };
  ShippingCarrierPackagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackagesEdgeKeySpecifier
      | (() => undefined | ShippingCarrierPackagesEdgeKeySpecifier);
    fields?: ShippingCarrierPackagesEdgeFieldPolicy;
  };
  ShippingCarrierPackageService?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackageServiceKeySpecifier
      | (() => undefined | ShippingCarrierPackageServiceKeySpecifier);
    fields?: ShippingCarrierPackageServiceFieldPolicy;
  };
  ShippingCarrierPackageServicesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackageServicesConnectionKeySpecifier
      | (() => undefined | ShippingCarrierPackageServicesConnectionKeySpecifier);
    fields?: ShippingCarrierPackageServicesConnectionFieldPolicy;
  };
  ShippingCarrierPackageServicesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierPackageServicesEdgeKeySpecifier
      | (() => undefined | ShippingCarrierPackageServicesEdgeKeySpecifier);
    fields?: ShippingCarrierPackageServicesEdgeFieldPolicy;
  };
  ShippingCarrierService?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingCarrierServiceKeySpecifier | (() => undefined | ShippingCarrierServiceKeySpecifier);
    fields?: ShippingCarrierServiceFieldPolicy;
  };
  ShippingCarrierServicesByShippingCarrierConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierServicesByShippingCarrierConnectionKeySpecifier
      | (() => undefined | ShippingCarrierServicesByShippingCarrierConnectionKeySpecifier);
    fields?: ShippingCarrierServicesByShippingCarrierConnectionFieldPolicy;
  };
  ShippingCarrierServicesByShippingCarrierEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierServicesByShippingCarrierEdgeKeySpecifier
      | (() => undefined | ShippingCarrierServicesByShippingCarrierEdgeKeySpecifier);
    fields?: ShippingCarrierServicesByShippingCarrierEdgeFieldPolicy;
  };
  ShippingCarrierServicesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierServicesConnectionKeySpecifier
      | (() => undefined | ShippingCarrierServicesConnectionKeySpecifier);
    fields?: ShippingCarrierServicesConnectionFieldPolicy;
  };
  ShippingCarrierServicesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCarrierServicesEdgeKeySpecifier
      | (() => undefined | ShippingCarrierServicesEdgeKeySpecifier);
    fields?: ShippingCarrierServicesEdgeFieldPolicy;
  };
  ShippingCustomerAddressNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingCustomerAddressNotFoundErrorKeySpecifier
      | (() => undefined | ShippingCustomerAddressNotFoundErrorKeySpecifier);
    fields?: ShippingCustomerAddressNotFoundErrorFieldPolicy;
  };
  ShippingMethod?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingMethodKeySpecifier | (() => undefined | ShippingMethodKeySpecifier);
    fields?: ShippingMethodFieldPolicy;
  };
  ShippingMethodsByShippingProfileConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingProfileConnectionKeySpecifier
      | (() => undefined | ShippingMethodsByShippingProfileConnectionKeySpecifier);
    fields?: ShippingMethodsByShippingProfileConnectionFieldPolicy;
  };
  ShippingMethodsByShippingProfileEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingProfileEdgeKeySpecifier
      | (() => undefined | ShippingMethodsByShippingProfileEdgeKeySpecifier);
    fields?: ShippingMethodsByShippingProfileEdgeFieldPolicy;
  };
  ShippingMethodsByShippingProfileGroupConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingProfileGroupConnectionKeySpecifier
      | (() => undefined | ShippingMethodsByShippingProfileGroupConnectionKeySpecifier);
    fields?: ShippingMethodsByShippingProfileGroupConnectionFieldPolicy;
  };
  ShippingMethodsByShippingProfileGroupEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingProfileGroupEdgeKeySpecifier
      | (() => undefined | ShippingMethodsByShippingProfileGroupEdgeKeySpecifier);
    fields?: ShippingMethodsByShippingProfileGroupEdgeFieldPolicy;
  };
  ShippingMethodsByShippingZoneConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingZoneConnectionKeySpecifier
      | (() => undefined | ShippingMethodsByShippingZoneConnectionKeySpecifier);
    fields?: ShippingMethodsByShippingZoneConnectionFieldPolicy;
  };
  ShippingMethodsByShippingZoneEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsByShippingZoneEdgeKeySpecifier
      | (() => undefined | ShippingMethodsByShippingZoneEdgeKeySpecifier);
    fields?: ShippingMethodsByShippingZoneEdgeFieldPolicy;
  };
  ShippingMethodsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingMethodsConnectionKeySpecifier
      | (() => undefined | ShippingMethodsConnectionKeySpecifier);
    fields?: ShippingMethodsConnectionFieldPolicy;
  };
  ShippingMethodsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingMethodsEdgeKeySpecifier | (() => undefined | ShippingMethodsEdgeKeySpecifier);
    fields?: ShippingMethodsEdgeFieldPolicy;
  };
  ShippingPackageResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingPackageResponseKeySpecifier | (() => undefined | ShippingPackageResponseKeySpecifier);
    fields?: ShippingPackageResponseFieldPolicy;
  };
  ShippingProfile?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingProfileKeySpecifier | (() => undefined | ShippingProfileKeySpecifier);
    fields?: ShippingProfileFieldPolicy;
  };
  ShippingProfileGroup?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingProfileGroupKeySpecifier | (() => undefined | ShippingProfileGroupKeySpecifier);
    fields?: ShippingProfileGroupFieldPolicy;
  };
  ShippingProfileGroupsByProfileConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfileGroupsByProfileConnectionKeySpecifier
      | (() => undefined | ShippingProfileGroupsByProfileConnectionKeySpecifier);
    fields?: ShippingProfileGroupsByProfileConnectionFieldPolicy;
  };
  ShippingProfileGroupsByProfileEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfileGroupsByProfileEdgeKeySpecifier
      | (() => undefined | ShippingProfileGroupsByProfileEdgeKeySpecifier);
    fields?: ShippingProfileGroupsByProfileEdgeFieldPolicy;
  };
  ShippingProfileGroupsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfileGroupsConnectionKeySpecifier
      | (() => undefined | ShippingProfileGroupsConnectionKeySpecifier);
    fields?: ShippingProfileGroupsConnectionFieldPolicy;
  };
  ShippingProfileGroupsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfileGroupsEdgeKeySpecifier
      | (() => undefined | ShippingProfileGroupsEdgeKeySpecifier);
    fields?: ShippingProfileGroupsEdgeFieldPolicy;
  };
  ShippingProfileNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfileNotFoundErrorKeySpecifier
      | (() => undefined | ShippingProfileNotFoundErrorKeySpecifier);
    fields?: ShippingProfileNotFoundErrorFieldPolicy;
  };
  ShippingProfilesByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfilesByShopConnectionKeySpecifier
      | (() => undefined | ShippingProfilesByShopConnectionKeySpecifier);
    fields?: ShippingProfilesByShopConnectionFieldPolicy;
  };
  ShippingProfilesByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfilesByShopEdgeKeySpecifier
      | (() => undefined | ShippingProfilesByShopEdgeKeySpecifier);
    fields?: ShippingProfilesByShopEdgeFieldPolicy;
  };
  ShippingProfilesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingProfilesConnectionKeySpecifier
      | (() => undefined | ShippingProfilesConnectionKeySpecifier);
    fields?: ShippingProfilesConnectionFieldPolicy;
  };
  ShippingProfilesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingProfilesEdgeKeySpecifier | (() => undefined | ShippingProfilesEdgeKeySpecifier);
    fields?: ShippingProfilesEdgeFieldPolicy;
  };
  ShippingRate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingRateKeySpecifier | (() => undefined | ShippingRateKeySpecifier);
    fields?: ShippingRateFieldPolicy;
  };
  ShippingRegion?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingRegionKeySpecifier | (() => undefined | ShippingRegionKeySpecifier);
    fields?: ShippingRegionFieldPolicy;
  };
  ShippingRegionsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingRegionsConnectionKeySpecifier
      | (() => undefined | ShippingRegionsConnectionKeySpecifier);
    fields?: ShippingRegionsConnectionFieldPolicy;
  };
  ShippingRegionsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingRegionsEdgeKeySpecifier | (() => undefined | ShippingRegionsEdgeKeySpecifier);
    fields?: ShippingRegionsEdgeFieldPolicy;
  };
  ShippingUserPackage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingUserPackageKeySpecifier | (() => undefined | ShippingUserPackageKeySpecifier);
    fields?: ShippingUserPackageFieldPolicy;
  };
  ShippingZone?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingZoneKeySpecifier | (() => undefined | ShippingZoneKeySpecifier);
    fields?: ShippingZoneFieldPolicy;
  };
  ShippingZonesByGroupConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShippingZonesByGroupConnectionKeySpecifier
      | (() => undefined | ShippingZonesByGroupConnectionKeySpecifier);
    fields?: ShippingZonesByGroupConnectionFieldPolicy;
  };
  ShippingZonesByGroupEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingZonesByGroupEdgeKeySpecifier | (() => undefined | ShippingZonesByGroupEdgeKeySpecifier);
    fields?: ShippingZonesByGroupEdgeFieldPolicy;
  };
  ShippingZonesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingZonesConnectionKeySpecifier | (() => undefined | ShippingZonesConnectionKeySpecifier);
    fields?: ShippingZonesConnectionFieldPolicy;
  };
  ShippingZonesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShippingZonesEdgeKeySpecifier | (() => undefined | ShippingZonesEdgeKeySpecifier);
    fields?: ShippingZonesEdgeFieldPolicy;
  };
  Shop?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopKeySpecifier | (() => undefined | ShopKeySpecifier);
    fields?: ShopFieldPolicy;
  };
  ShopCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopCategoriesConnectionKeySpecifier | (() => undefined | ShopCategoriesConnectionKeySpecifier);
    fields?: ShopCategoriesConnectionFieldPolicy;
  };
  ShopCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopCategoriesEdgeKeySpecifier | (() => undefined | ShopCategoriesEdgeKeySpecifier);
    fields?: ShopCategoriesEdgeFieldPolicy;
  };
  ShopCategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopCategoryKeySpecifier | (() => undefined | ShopCategoryKeySpecifier);
    fields?: ShopCategoryFieldPolicy;
  };
  ShopCustomization?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopCustomizationKeySpecifier | (() => undefined | ShopCustomizationKeySpecifier);
    fields?: ShopCustomizationFieldPolicy;
  };
  ShopImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopImageKeySpecifier | (() => undefined | ShopImageKeySpecifier);
    fields?: ShopImageFieldPolicy;
  };
  ShopLocation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopLocationKeySpecifier | (() => undefined | ShopLocationKeySpecifier);
    fields?: ShopLocationFieldPolicy;
  };
  ShopLocationNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopLocationNotFoundErrorKeySpecifier
      | (() => undefined | ShopLocationNotFoundErrorKeySpecifier);
    fields?: ShopLocationNotFoundErrorFieldPolicy;
  };
  ShopLocationsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopLocationsByShopConnectionKeySpecifier
      | (() => undefined | ShopLocationsByShopConnectionKeySpecifier);
    fields?: ShopLocationsByShopConnectionFieldPolicy;
  };
  ShopLocationsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopLocationsByShopEdgeKeySpecifier | (() => undefined | ShopLocationsByShopEdgeKeySpecifier);
    fields?: ShopLocationsByShopEdgeFieldPolicy;
  };
  ShopLocationsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopLocationsConnectionKeySpecifier | (() => undefined | ShopLocationsConnectionKeySpecifier);
    fields?: ShopLocationsConnectionFieldPolicy;
  };
  ShopLocationsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopLocationsEdgeKeySpecifier | (() => undefined | ShopLocationsEdgeKeySpecifier);
    fields?: ShopLocationsEdgeFieldPolicy;
  };
  ShopNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopNotFoundErrorKeySpecifier | (() => undefined | ShopNotFoundErrorKeySpecifier);
    fields?: ShopNotFoundErrorFieldPolicy;
  };
  ShopOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopOrderKeySpecifier | (() => undefined | ShopOrderKeySpecifier);
    fields?: ShopOrderFieldPolicy;
  };
  ShopOrdersByOrderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopOrdersByOrderConnectionKeySpecifier
      | (() => undefined | ShopOrdersByOrderConnectionKeySpecifier);
    fields?: ShopOrdersByOrderConnectionFieldPolicy;
  };
  ShopOrdersByOrderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopOrdersByOrderEdgeKeySpecifier | (() => undefined | ShopOrdersByOrderEdgeKeySpecifier);
    fields?: ShopOrdersByOrderEdgeFieldPolicy;
  };
  ShopOrdersByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopOrdersByShopConnectionKeySpecifier
      | (() => undefined | ShopOrdersByShopConnectionKeySpecifier);
    fields?: ShopOrdersByShopConnectionFieldPolicy;
  };
  ShopOrdersByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopOrdersByShopEdgeKeySpecifier | (() => undefined | ShopOrdersByShopEdgeKeySpecifier);
    fields?: ShopOrdersByShopEdgeFieldPolicy;
  };
  ShopOrdersConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopOrdersConnectionKeySpecifier | (() => undefined | ShopOrdersConnectionKeySpecifier);
    fields?: ShopOrdersConnectionFieldPolicy;
  };
  ShopOrdersEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopOrdersEdgeKeySpecifier | (() => undefined | ShopOrdersEdgeKeySpecifier);
    fields?: ShopOrdersEdgeFieldPolicy;
  };
  ShopPayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopPaymentKeySpecifier | (() => undefined | ShopPaymentKeySpecifier);
    fields?: ShopPaymentFieldPolicy;
  };
  ShopPaymentsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopPaymentsConnectionKeySpecifier | (() => undefined | ShopPaymentsConnectionKeySpecifier);
    fields?: ShopPaymentsConnectionFieldPolicy;
  };
  ShopPaymentsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopPaymentsEdgeKeySpecifier | (() => undefined | ShopPaymentsEdgeKeySpecifier);
    fields?: ShopPaymentsEdgeFieldPolicy;
  };
  ShoppingCategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShoppingCategoryKeySpecifier | (() => undefined | ShoppingCategoryKeySpecifier);
    fields?: ShoppingCategoryFieldPolicy;
  };
  ShoppingSubcategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShoppingSubcategoryKeySpecifier | (() => undefined | ShoppingSubcategoryKeySpecifier);
    fields?: ShoppingSubcategoryFieldPolicy;
  };
  ShopRefund?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopRefundKeySpecifier | (() => undefined | ShopRefundKeySpecifier);
    fields?: ShopRefundFieldPolicy;
  };
  ShopRefundsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopRefundsConnectionKeySpecifier | (() => undefined | ShopRefundsConnectionKeySpecifier);
    fields?: ShopRefundsConnectionFieldPolicy;
  };
  ShopRefundsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopRefundsEdgeKeySpecifier | (() => undefined | ShopRefundsEdgeKeySpecifier);
    fields?: ShopRefundsEdgeFieldPolicy;
  };
  ShopsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopsConnectionKeySpecifier | (() => undefined | ShopsConnectionKeySpecifier);
    fields?: ShopsConnectionFieldPolicy;
  };
  ShopsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopsEdgeKeySpecifier | (() => undefined | ShopsEdgeKeySpecifier);
    fields?: ShopsEdgeFieldPolicy;
  };
  ShopShoppingCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopShoppingCategoriesConnectionKeySpecifier
      | (() => undefined | ShopShoppingCategoriesConnectionKeySpecifier);
    fields?: ShopShoppingCategoriesConnectionFieldPolicy;
  };
  ShopShoppingCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopShoppingCategoriesEdgeKeySpecifier
      | (() => undefined | ShopShoppingCategoriesEdgeKeySpecifier);
    fields?: ShopShoppingCategoriesEdgeFieldPolicy;
  };
  ShopShoppingCategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopShoppingCategoryKeySpecifier | (() => undefined | ShopShoppingCategoryKeySpecifier);
    fields?: ShopShoppingCategoryFieldPolicy;
  };
  ShopShoppingSubcategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopShoppingSubcategoryKeySpecifier | (() => undefined | ShopShoppingSubcategoryKeySpecifier);
    fields?: ShopShoppingSubcategoryFieldPolicy;
  };
  ShopSlugAlreadyExistsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShopSlugAlreadyExistsErrorKeySpecifier
      | (() => undefined | ShopSlugAlreadyExistsErrorKeySpecifier);
    fields?: ShopSlugAlreadyExistsErrorFieldPolicy;
  };
  ShopTransaction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopTransactionKeySpecifier | (() => undefined | ShopTransactionKeySpecifier);
    fields?: ShopTransactionFieldPolicy;
  };
  ShopUser?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopUserKeySpecifier | (() => undefined | ShopUserKeySpecifier);
    fields?: ShopUserFieldPolicy;
  };
  ShopUsersConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopUsersConnectionKeySpecifier | (() => undefined | ShopUsersConnectionKeySpecifier);
    fields?: ShopUsersConnectionFieldPolicy;
  };
  ShopUsersEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShopUsersEdgeKeySpecifier | (() => undefined | ShopUsersEdgeKeySpecifier);
    fields?: ShopUsersEdgeFieldPolicy;
  };
  Show?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowKeySpecifier | (() => undefined | ShowKeySpecifier);
    fields?: ShowFieldPolicy;
  };
  ShowCard?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowCardKeySpecifier | (() => undefined | ShowCardKeySpecifier);
    fields?: ShowCardFieldPolicy;
  };
  ShowCardsByShowConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShowCardsByShowConnectionKeySpecifier
      | (() => undefined | ShowCardsByShowConnectionKeySpecifier);
    fields?: ShowCardsByShowConnectionFieldPolicy;
  };
  ShowCardsByShowEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowCardsByShowEdgeKeySpecifier | (() => undefined | ShowCardsByShowEdgeKeySpecifier);
    fields?: ShowCardsByShowEdgeFieldPolicy;
  };
  ShowCardsByShowSlugConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShowCardsByShowSlugConnectionKeySpecifier
      | (() => undefined | ShowCardsByShowSlugConnectionKeySpecifier);
    fields?: ShowCardsByShowSlugConnectionFieldPolicy;
  };
  ShowCardsByShowSlugEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowCardsByShowSlugEdgeKeySpecifier | (() => undefined | ShowCardsByShowSlugEdgeKeySpecifier);
    fields?: ShowCardsByShowSlugEdgeFieldPolicy;
  };
  ShowCardsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowCardsConnectionKeySpecifier | (() => undefined | ShowCardsConnectionKeySpecifier);
    fields?: ShowCardsConnectionFieldPolicy;
  };
  ShowCardsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowCardsEdgeKeySpecifier | (() => undefined | ShowCardsEdgeKeySpecifier);
    fields?: ShowCardsEdgeFieldPolicy;
  };
  ShowImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowImageKeySpecifier | (() => undefined | ShowImageKeySpecifier);
    fields?: ShowImageFieldPolicy;
  };
  ShowNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowNotFoundErrorKeySpecifier | (() => undefined | ShowNotFoundErrorKeySpecifier);
    fields?: ShowNotFoundErrorFieldPolicy;
  };
  ShowsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowsByShopConnectionKeySpecifier | (() => undefined | ShowsByShopConnectionKeySpecifier);
    fields?: ShowsByShopConnectionFieldPolicy;
  };
  ShowsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowsByShopEdgeKeySpecifier | (() => undefined | ShowsByShopEdgeKeySpecifier);
    fields?: ShowsByShopEdgeFieldPolicy;
  };
  ShowsByShopSlugConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShowsByShopSlugConnectionKeySpecifier
      | (() => undefined | ShowsByShopSlugConnectionKeySpecifier);
    fields?: ShowsByShopSlugConnectionFieldPolicy;
  };
  ShowsByShopSlugEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowsByShopSlugEdgeKeySpecifier | (() => undefined | ShowsByShopSlugEdgeKeySpecifier);
    fields?: ShowsByShopSlugEdgeFieldPolicy;
  };
  ShowsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowsConnectionKeySpecifier | (() => undefined | ShowsConnectionKeySpecifier);
    fields?: ShowsConnectionFieldPolicy;
  };
  ShowsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ShowsEdgeKeySpecifier | (() => undefined | ShowsEdgeKeySpecifier);
    fields?: ShowsEdgeFieldPolicy;
  };
  ShowSlugAlreadyExistsError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ShowSlugAlreadyExistsErrorKeySpecifier
      | (() => undefined | ShowSlugAlreadyExistsErrorKeySpecifier);
    fields?: ShowSlugAlreadyExistsErrorFieldPolicy;
  };
  StockLocation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StockLocationKeySpecifier | (() => undefined | StockLocationKeySpecifier);
    fields?: StockLocationFieldPolicy;
  };
  Stream?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StreamKeySpecifier | (() => undefined | StreamKeySpecifier);
    fields?: StreamFieldPolicy;
  };
  StreamsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StreamsConnectionKeySpecifier | (() => undefined | StreamsConnectionKeySpecifier);
    fields?: StreamsConnectionFieldPolicy;
  };
  StreamsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StreamsEdgeKeySpecifier | (() => undefined | StreamsEdgeKeySpecifier);
    fields?: StreamsEdgeFieldPolicy;
  };
  StripePayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StripePaymentKeySpecifier | (() => undefined | StripePaymentKeySpecifier);
    fields?: StripePaymentFieldPolicy;
  };
  StripeRefund?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StripeRefundKeySpecifier | (() => undefined | StripeRefundKeySpecifier);
    fields?: StripeRefundFieldPolicy;
  };
  StripeShopPayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StripeShopPaymentKeySpecifier | (() => undefined | StripeShopPaymentKeySpecifier);
    fields?: StripeShopPaymentFieldPolicy;
  };
  StripeShopRefund?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StripeShopRefundKeySpecifier | (() => undefined | StripeShopRefundKeySpecifier);
    fields?: StripeShopRefundFieldPolicy;
  };
  StripeShopTransaction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | StripeShopTransactionKeySpecifier | (() => undefined | StripeShopTransactionKeySpecifier);
    fields?: StripeShopTransactionFieldPolicy;
  };
  Subscription?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier);
    fields?: SubscriptionFieldPolicy;
  };
  TaxCategoriesByCategoryConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TaxCategoriesByCategoryConnectionKeySpecifier
      | (() => undefined | TaxCategoriesByCategoryConnectionKeySpecifier);
    fields?: TaxCategoriesByCategoryConnectionFieldPolicy;
  };
  TaxCategoriesByCategoryEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TaxCategoriesByCategoryEdgeKeySpecifier
      | (() => undefined | TaxCategoriesByCategoryEdgeKeySpecifier);
    fields?: TaxCategoriesByCategoryEdgeFieldPolicy;
  };
  TaxCategoriesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TaxCategoriesConnectionKeySpecifier | (() => undefined | TaxCategoriesConnectionKeySpecifier);
    fields?: TaxCategoriesConnectionFieldPolicy;
  };
  TaxCategoriesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TaxCategoriesEdgeKeySpecifier | (() => undefined | TaxCategoriesEdgeKeySpecifier);
    fields?: TaxCategoriesEdgeFieldPolicy;
  };
  TaxCategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TaxCategoryKeySpecifier | (() => undefined | TaxCategoryKeySpecifier);
    fields?: TaxCategoryFieldPolicy;
  };
  TaxCategoryNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TaxCategoryNotFoundErrorKeySpecifier | (() => undefined | TaxCategoryNotFoundErrorKeySpecifier);
    fields?: TaxCategoryNotFoundErrorFieldPolicy;
  };
  TextOptionValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TextOptionValueKeySpecifier | (() => undefined | TextOptionValueKeySpecifier);
    fields?: TextOptionValueFieldPolicy;
  };
  UnableToUpdateQuantityError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UnableToUpdateQuantityErrorKeySpecifier
      | (() => undefined | UnableToUpdateQuantityErrorKeySpecifier);
    fields?: UnableToUpdateQuantityErrorFieldPolicy;
  };
  UnarchiveProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UnarchiveProductPayloadKeySpecifier | (() => undefined | UnarchiveProductPayloadKeySpecifier);
    fields?: UnarchiveProductPayloadFieldPolicy;
  };
  UnfulfillOrderShipmentLineItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UnfulfillOrderShipmentLineItemPayloadKeySpecifier
      | (() => undefined | UnfulfillOrderShipmentLineItemPayloadKeySpecifier);
    fields?: UnfulfillOrderShipmentLineItemPayloadFieldPolicy;
  };
  UnpublishProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UnpublishProductPayloadKeySpecifier | (() => undefined | UnpublishProductPayloadKeySpecifier);
    fields?: UnpublishProductPayloadFieldPolicy;
  };
  UpdateCartItemCustomizationPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateCartItemCustomizationPayloadKeySpecifier
      | (() => undefined | UpdateCartItemCustomizationPayloadKeySpecifier);
    fields?: UpdateCartItemCustomizationPayloadFieldPolicy;
  };
  UpdateCartItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateCartItemPayloadKeySpecifier | (() => undefined | UpdateCartItemPayloadKeySpecifier);
    fields?: UpdateCartItemPayloadFieldPolicy;
  };
  UpdateCartItemPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateCartItemPosPayloadKeySpecifier | (() => undefined | UpdateCartItemPosPayloadKeySpecifier);
    fields?: UpdateCartItemPosPayloadFieldPolicy;
  };
  UpdateCheckoutPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateCheckoutPayloadKeySpecifier | (() => undefined | UpdateCheckoutPayloadKeySpecifier);
    fields?: UpdateCheckoutPayloadFieldPolicy;
  };
  UpdateCheckoutPosPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateCheckoutPosPayloadKeySpecifier | (() => undefined | UpdateCheckoutPosPayloadKeySpecifier);
    fields?: UpdateCheckoutPosPayloadFieldPolicy;
  };
  UpdateCustomerAddressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateCustomerAddressPayloadKeySpecifier
      | (() => undefined | UpdateCustomerAddressPayloadKeySpecifier);
    fields?: UpdateCustomerAddressPayloadFieldPolicy;
  };
  UpdateCustomerPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateCustomerPayloadKeySpecifier | (() => undefined | UpdateCustomerPayloadKeySpecifier);
    fields?: UpdateCustomerPayloadFieldPolicy;
  };
  UpdateEmailAddressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateEmailAddressPayloadKeySpecifier
      | (() => undefined | UpdateEmailAddressPayloadKeySpecifier);
    fields?: UpdateEmailAddressPayloadFieldPolicy;
  };
  UpdateEmailAddressResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateEmailAddressResponseKeySpecifier
      | (() => undefined | UpdateEmailAddressResponseKeySpecifier);
    fields?: UpdateEmailAddressResponseFieldPolicy;
  };
  UpdateExternalAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateExternalAccountPayloadKeySpecifier
      | (() => undefined | UpdateExternalAccountPayloadKeySpecifier);
    fields?: UpdateExternalAccountPayloadFieldPolicy;
  };
  UpdateImagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateImagePayloadKeySpecifier | (() => undefined | UpdateImagePayloadKeySpecifier);
    fields?: UpdateImagePayloadFieldPolicy;
  };
  UpdateInventoryItemPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateInventoryItemPayloadKeySpecifier
      | (() => undefined | UpdateInventoryItemPayloadKeySpecifier);
    fields?: UpdateInventoryItemPayloadFieldPolicy;
  };
  UpdateLocationInventoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateLocationInventoryPayloadKeySpecifier
      | (() => undefined | UpdateLocationInventoryPayloadKeySpecifier);
    fields?: UpdateLocationInventoryPayloadFieldPolicy;
  };
  UpdateOptionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateOptionPayloadKeySpecifier | (() => undefined | UpdateOptionPayloadKeySpecifier);
    fields?: UpdateOptionPayloadFieldPolicy;
  };
  UpdateOrderAddressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateOrderAddressPayloadKeySpecifier
      | (() => undefined | UpdateOrderAddressPayloadKeySpecifier);
    fields?: UpdateOrderAddressPayloadFieldPolicy;
  };
  UpdateOrderPaymentMethodPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateOrderPaymentMethodPayloadKeySpecifier
      | (() => undefined | UpdateOrderPaymentMethodPayloadKeySpecifier);
    fields?: UpdateOrderPaymentMethodPayloadFieldPolicy;
  };
  UpdatePackagePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdatePackagePayloadKeySpecifier | (() => undefined | UpdatePackagePayloadKeySpecifier);
    fields?: UpdatePackagePayloadFieldPolicy;
  };
  UpdatePasswordPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdatePasswordPayloadKeySpecifier | (() => undefined | UpdatePasswordPayloadKeySpecifier);
    fields?: UpdatePasswordPayloadFieldPolicy;
  };
  UpdatePasswordResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdatePasswordResponseKeySpecifier | (() => undefined | UpdatePasswordResponseKeySpecifier);
    fields?: UpdatePasswordResponseFieldPolicy;
  };
  UpdatePaymentPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdatePaymentPayloadKeySpecifier | (() => undefined | UpdatePaymentPayloadKeySpecifier);
    fields?: UpdatePaymentPayloadFieldPolicy;
  };
  UpdatePhonePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdatePhonePayloadKeySpecifier | (() => undefined | UpdatePhonePayloadKeySpecifier);
    fields?: UpdatePhonePayloadFieldPolicy;
  };
  UpdateProductPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateProductPayloadKeySpecifier | (() => undefined | UpdateProductPayloadKeySpecifier);
    fields?: UpdateProductPayloadFieldPolicy;
  };
  UpdateReservationPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateReservationPayloadKeySpecifier | (() => undefined | UpdateReservationPayloadKeySpecifier);
    fields?: UpdateReservationPayloadFieldPolicy;
  };
  UpdateReservationQuantityPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateReservationQuantityPayloadKeySpecifier
      | (() => undefined | UpdateReservationQuantityPayloadKeySpecifier);
    fields?: UpdateReservationQuantityPayloadFieldPolicy;
  };
  UpdateShopCategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateShopCategoriesPayloadKeySpecifier
      | (() => undefined | UpdateShopCategoriesPayloadKeySpecifier);
    fields?: UpdateShopCategoriesPayloadFieldPolicy;
  };
  UpdateShopPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateShopPayloadKeySpecifier | (() => undefined | UpdateShopPayloadKeySpecifier);
    fields?: UpdateShopPayloadFieldPolicy;
  };
  UpdateShopSubcategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateShopSubcategoriesPayloadKeySpecifier
      | (() => undefined | UpdateShopSubcategoriesPayloadKeySpecifier);
    fields?: UpdateShopSubcategoriesPayloadFieldPolicy;
  };
  UpdateUserLiveExperiencePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UpdateUserLiveExperiencePayloadKeySpecifier
      | (() => undefined | UpdateUserLiveExperiencePayloadKeySpecifier);
    fields?: UpdateUserLiveExperiencePayloadFieldPolicy;
  };
  UpdateUserNamesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateUserNamesPayloadKeySpecifier | (() => undefined | UpdateUserNamesPayloadKeySpecifier);
    fields?: UpdateUserNamesPayloadFieldPolicy;
  };
  UpdateUserRolePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateUserRolePayloadKeySpecifier | (() => undefined | UpdateUserRolePayloadKeySpecifier);
    fields?: UpdateUserRolePayloadFieldPolicy;
  };
  UpdateVariantPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UpdateVariantPayloadKeySpecifier | (() => undefined | UpdateVariantPayloadKeySpecifier);
    fields?: UpdateVariantPayloadFieldPolicy;
  };
  User?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserKeySpecifier | (() => undefined | UserKeySpecifier);
    fields?: UserFieldPolicy;
  };
  UserDemographic?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserDemographicKeySpecifier | (() => undefined | UserDemographicKeySpecifier);
    fields?: UserDemographicFieldPolicy;
  };
  UserImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserImageKeySpecifier | (() => undefined | UserImageKeySpecifier);
    fields?: UserImageFieldPolicy;
  };
  UserNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserNotFoundErrorKeySpecifier | (() => undefined | UserNotFoundErrorKeySpecifier);
    fields?: UserNotFoundErrorFieldPolicy;
  };
  UsersByEmailConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UsersByEmailConnectionKeySpecifier | (() => undefined | UsersByEmailConnectionKeySpecifier);
    fields?: UsersByEmailConnectionFieldPolicy;
  };
  UsersByEmailEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UsersByEmailEdgeKeySpecifier | (() => undefined | UsersByEmailEdgeKeySpecifier);
    fields?: UsersByEmailEdgeFieldPolicy;
  };
  UserShippingPackagesForShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UserShippingPackagesForShopConnectionKeySpecifier
      | (() => undefined | UserShippingPackagesForShopConnectionKeySpecifier);
    fields?: UserShippingPackagesForShopConnectionFieldPolicy;
  };
  UserShippingPackagesForShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UserShippingPackagesForShopEdgeKeySpecifier
      | (() => undefined | UserShippingPackagesForShopEdgeKeySpecifier);
    fields?: UserShippingPackagesForShopEdgeFieldPolicy;
  };
  UserShoppingCategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserShoppingCategoryKeySpecifier | (() => undefined | UserShoppingCategoryKeySpecifier);
    fields?: UserShoppingCategoryFieldPolicy;
  };
  UserShoppingSubcategory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserShoppingSubcategoryKeySpecifier | (() => undefined | UserShoppingSubcategoryKeySpecifier);
    fields?: UserShoppingSubcategoryFieldPolicy;
  };
  Variant?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantKeySpecifier | (() => undefined | VariantKeySpecifier);
    fields?: VariantFieldPolicy;
  };
  VariantImage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantImageKeySpecifier | (() => undefined | VariantImageKeySpecifier);
    fields?: VariantImageFieldPolicy;
  };
  VariantImagesConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantImagesConnectionKeySpecifier | (() => undefined | VariantImagesConnectionKeySpecifier);
    fields?: VariantImagesConnectionFieldPolicy;
  };
  VariantImagesEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantImagesEdgeKeySpecifier | (() => undefined | VariantImagesEdgeKeySpecifier);
    fields?: VariantImagesEdgeFieldPolicy;
  };
  VariantNotFoundError?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantNotFoundErrorKeySpecifier | (() => undefined | VariantNotFoundErrorKeySpecifier);
    fields?: VariantNotFoundErrorFieldPolicy;
  };
  VariantOptionValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantOptionValueKeySpecifier | (() => undefined | VariantOptionValueKeySpecifier);
    fields?: VariantOptionValueFieldPolicy;
  };
  VariantsByProductConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | VariantsByProductConnectionKeySpecifier
      | (() => undefined | VariantsByProductConnectionKeySpecifier);
    fields?: VariantsByProductConnectionFieldPolicy;
  };
  VariantsByProductEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantsByProductEdgeKeySpecifier | (() => undefined | VariantsByProductEdgeKeySpecifier);
    fields?: VariantsByProductEdgeFieldPolicy;
  };
  VariantsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantsConnectionKeySpecifier | (() => undefined | VariantsConnectionKeySpecifier);
    fields?: VariantsConnectionFieldPolicy;
  };
  VariantsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantsEdgeKeySpecifier | (() => undefined | VariantsEdgeKeySpecifier);
    fields?: VariantsEdgeFieldPolicy;
  };
  VariantShowCard?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VariantShowCardKeySpecifier | (() => undefined | VariantShowCardKeySpecifier);
    fields?: VariantShowCardFieldPolicy;
  };
  VerifyCodePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VerifyCodePayloadKeySpecifier | (() => undefined | VerifyCodePayloadKeySpecifier);
    fields?: VerifyCodePayloadFieldPolicy;
  };
  VerifyLoginResponse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VerifyLoginResponseKeySpecifier | (() => undefined | VerifyLoginResponseKeySpecifier);
    fields?: VerifyLoginResponseFieldPolicy;
  };
  VerifyUserLoginPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | VerifyUserLoginPayloadKeySpecifier | (() => undefined | VerifyUserLoginPayloadKeySpecifier);
    fields?: VerifyUserLoginPayloadFieldPolicy;
  };
  ViewerCartItemsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCartItemsByShopConnectionKeySpecifier
      | (() => undefined | ViewerCartItemsByShopConnectionKeySpecifier);
    fields?: ViewerCartItemsByShopConnectionFieldPolicy;
  };
  ViewerCartItemsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCartItemsByShopEdgeKeySpecifier
      | (() => undefined | ViewerCartItemsByShopEdgeKeySpecifier);
    fields?: ViewerCartItemsByShopEdgeFieldPolicy;
  };
  ViewerCartItemsByShopSlugConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCartItemsByShopSlugConnectionKeySpecifier
      | (() => undefined | ViewerCartItemsByShopSlugConnectionKeySpecifier);
    fields?: ViewerCartItemsByShopSlugConnectionFieldPolicy;
  };
  ViewerCartItemsByShopSlugEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCartItemsByShopSlugEdgeKeySpecifier
      | (() => undefined | ViewerCartItemsByShopSlugEdgeKeySpecifier);
    fields?: ViewerCartItemsByShopSlugEdgeFieldPolicy;
  };
  ViewerCartItemsConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCartItemsConnectionKeySpecifier
      | (() => undefined | ViewerCartItemsConnectionKeySpecifier);
    fields?: ViewerCartItemsConnectionFieldPolicy;
  };
  ViewerCartItemsEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ViewerCartItemsEdgeKeySpecifier | (() => undefined | ViewerCartItemsEdgeKeySpecifier);
    fields?: ViewerCartItemsEdgeFieldPolicy;
  };
  ViewerCheckoutsByShopConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCheckoutsByShopConnectionKeySpecifier
      | (() => undefined | ViewerCheckoutsByShopConnectionKeySpecifier);
    fields?: ViewerCheckoutsByShopConnectionFieldPolicy;
  };
  ViewerCheckoutsByShopEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCheckoutsByShopEdgeKeySpecifier
      | (() => undefined | ViewerCheckoutsByShopEdgeKeySpecifier);
    fields?: ViewerCheckoutsByShopEdgeFieldPolicy;
  };
  ViewerCheckoutsByShopSlugConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCheckoutsByShopSlugConnectionKeySpecifier
      | (() => undefined | ViewerCheckoutsByShopSlugConnectionKeySpecifier);
    fields?: ViewerCheckoutsByShopSlugConnectionFieldPolicy;
  };
  ViewerCheckoutsByShopSlugEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ViewerCheckoutsByShopSlugEdgeKeySpecifier
      | (() => undefined | ViewerCheckoutsByShopSlugEdgeKeySpecifier);
    fields?: ViewerCheckoutsByShopSlugEdgeFieldPolicy;
  };
  Weight?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | WeightKeySpecifier | (() => undefined | WeightKeySpecifier);
    fields?: WeightFieldPolicy;
  };
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;
