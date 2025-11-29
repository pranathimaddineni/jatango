export enum PickupTypes {
  LOCAL_PICKUP = 'LOCAL_PICKUP',
  SHIPPING = 'SHIPPING'
}

export enum TimeRangeFilters {
  ALL_TIME = 'All Time',
  CUSTOM = 'Custom',
  LAST_7_DAYS = 'Last 7 Days',
  CURRENT_MONTH = 'Current Month',
  LAST_MONTH = 'Last Month',
  YEAR_TO_DATE = 'Year-to-Date'
}

export enum SubStatusFilters {
  PARTIALLY_PICKED = 'Partially Picked',
  READY_FOR_PACKING = 'Ready for Packing',
  READY_TO_PRINT_LABEL = 'Ready to Print Label',
  PARTIALLY_SHIPPED = 'Partially Shipped',
  IN_TRANSIT = 'In Transit',
  DELIVERED = 'Delivered',
  FULFILLED = 'Fulfilled',
  CANCELED = 'Canceled'
}

export enum StatusFilters {
  NEW = 'New',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed'
}

export enum OrderStatusType {
  PICKING = 'picking',
  PACKING = 'packing'
}

export enum CardBrand {
  AMEX = 'AMEX',
  DINERS = 'DINERS',
  DISCOVER = 'DISCOVER',
  JCB = 'JCB',
  MASTERCARD = 'MASTERCARD',
  UNIONPAY = 'UNIONPAY',
  UNKNOWN = 'UNKNOWN',
  VISA = 'VISA'
}

export enum SpliScreenBreakPoints {
  SMALL = '668px',
  STANDARD = '957px'
};

export enum MapShopCompletionToUrl {
  SELLER_TYPE = "shopdetails/activateshipping",
  CARRIER_TERMS = "shopdetails/store-address",
  SHIP_FROM_ADDRESS = "shopdetails/storetype",
  FINANCIAL_PERSONAL_INFO = "financialsetup/connectbank",
  PLAID_LINK = "sellerprofile/sellercategories",
  SHOP_CATEGORIES = "sellerprofile/revenue",
  COMPLETED = ""
};