import { fil } from "date-fns/locale";
import { WeightUnit } from "../api";

export const ProductFields = {
  productName: {
    value: '',
    error: '',
    required: true,
    regex: /^[A-Za-z\s]+$/,
    errorMessage: ''
  },
  category: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  price: {
    value: '',
    error: '',
    required: true,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid price'
  },
  MSRP: {
    value: '',
    error: '',
    required: false,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid MSRP'
  },
  cost: {
    value: '',
    error: '',
    required: false,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid cost'
  },
  weight: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  quantity: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  selectAisle: {
    value: 'Aisle',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  selectBin: {
    value: 'Bin',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  aisle: {
    value: '0',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  bin: {
    value: '0',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  barcode: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  sku: {
    value: null,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  description: {
    value: null,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  unit: {
    value: WeightUnit.OUNCES,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  taxCategoryId: {
    value: null,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  images: {
    value: [],
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  printBarcodes: {
    value: true,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  }
};


export const VariantFields = {
  price: {
    value: '',
    error: '',
    required: true,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid price'
  },
  MSRP: {
    value: '',
    error: '',
    required: false,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid MSRP'
  },
  cost: {
    value: '',
    error: '',
    required: false,
    regex: /^\$?(\d+(\.\d{1,2})?)?$/,
    errorMessage: 'Enter valid cost'
  },
  weight: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  quantity: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  selectAisle: {
    value: 'Aisle',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  selectBin: {
    value: 'Bin',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  aisle: {
    value: '0',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  bin: {
    value: '0',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  barcode: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  sku: {
    value: null,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  unit: {
    value: WeightUnit.OUNCES,
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  images: {
    value: {src:'',file:null},
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  croppedimages: {
    value: {image:{croppedSrc:''}},
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  }
}