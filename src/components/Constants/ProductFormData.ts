import { ChipValue } from '@jatango/design';
import { WeightUnit } from '../../api';

export const COLOR_SUGGESTIONS: ChipValue[] = [
  {
    color: '#FFFFFF',
    label: 'White'
  },
  {
    color: '#000000',
    label: 'Black'
  },
  {
    color: '#708090',
    label: 'Charcoal'
  },
  {
    color: '#808080',
    label: 'Gray'
  },
  {
    color: '#D3D3D3',
    label: 'Light Gray'
  },
  {
    color: '#000080',
    label: 'Navy Blue'
  },
  {
    color: '#4169E1',
    label: 'Royal Blue'
  },
  {
    color: '#0000FF',
    label: 'Blue'
  },
  {
    color: '#87CEEB',
    label: 'Sky Blue'
  },
  {
    color: '#40E0D0',
    label: 'Teal'
  },
  {
    color: '#00FF00',
    label: 'Lime Green'
  },
  {
    color: '#008000',
    label: 'Green'
  },
  {
    color: '#FFFFE0',
    label: 'Light Yellow'
  },
  {
    color: '#FFFF00',
    label: 'Yellow'
  },
  {
    color: '#BDB76B',
    label: 'Mustard'
  },
  {
    color: '#FF7F50',
    label: 'Coral'
  },
  {
    color: '#FFA500',
    label: 'Orange'
  },
  {
    color: '#FF4500',
    label: 'Deep Orange'
  },
  {
    color: '#FF0000',
    label: 'Red'
  },
  {
    color: '#DC143C',
    label: 'Crimson'
  },
  {
    color: '#FFB6C1',
    label: 'Light Pink'
  },
  {
    color: '#FF69B4',
    label: 'Pink'
  },
  {
    color: '#FF1493',
    label: 'Hot Pink'
  },
  {
    color: '#E6E6FA',
    label: 'Lavender'
  },
  {
    color: '#FF00FF',
    label: 'Fuchsia'
  },
  {
    color: '#663399',
    label: 'Purple'
  },
  {
    color: '#4B0082',
    label: 'Indigo'
  },
  {
    color: '#A52A2A',
    label: 'Brown'
  },
  {
    color: '#D2B48C',
    label: 'Tan'
  },
  {
    color: '#FFEBCD',
    label: 'Cream'
  },
  {
    color: '#FFD700',
    label: 'Gold'
  },
  {
    color: '#C0C0C0',
    label: 'Silver'
  },
  {
    color: '#B8860B',
    label: 'Bronze'
  },
  {
    color: '#D2691E',
    label: 'Copper'
  }
];

export const SIZE_SUGGESTIONS: ChipValue[] = [
  {
    label: 'XXS'
  },
  {
    label: 'XS'
  },
  {
    label: 'S'
  },
  {
    label: 'M'
  },
  {
    label: 'L'
  },
  {
    label: 'XL'
  },
  {
    label: '1XL'
  },
  {
    label: '2XL'
  },
  {
    label: '3XL'
  },
  {
    label: '4XL'
  },
  {
    label: '5XL'
  },
  {
    label: '6XL'
  }
];

export const MATERIAL_SUGGESTIONS: ChipValue[] = [
  {
    label: 'Cotton'
  },
  {
    label: 'Silk'
  },
  {
    label: 'Wool'
  },
  {
    label: 'Nylon'
  },
  {
    label: 'Rayon'
  },
  {
    label: 'Leather'
  },
  {
    label: 'Latex'
  },
  {
    label: 'Schiffon'
  },
  {
    label: 'Georgette'
  }
];
export const DEFAULT_VARIANT_VALUE = {
  price: '',
  retailPrice: null,
  weight: '',
  weightUnit: WeightUnit.OUNCES,
  cost: null,
  quantity: 0,
  maxReservable: 100,
  barcode: null,
  sku: null,
  optionValues: [],
  images: []
};
