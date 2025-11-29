import { SnackbarStatus } from './components/forms/ShippingForm';
import { hsvaToHex, hexToHsva } from '@uiw/color-convert';
import { Slider } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import { Box, Divider, List, ListItemButton, ListItemIcon, TextField } from '@mui/material';

import { colors } from './theme/colors';
import { colorTokens } from './theme/color-tokens';
import styled from 'styled-components';
export type VariantType = {
  colors: Record<string, any>;
  size: Record<string, any>;
};
export type DefaultVariants = {
  open: boolean;
  variantType: VariantType;
};

export interface CircleProps {
  fillColor?: string | undefined;
}
export interface VariantOption {
  label: string;
  color?: string;
  size?: string;
}
export interface Category {
  __typename?: string;
  children: Category[];
  id: string;
  name: string;
  description: string | null;
  slug: string;
  path: {
    __typename?: string;
    id: string;
    name: string;
    slug: string;
  }[];
}

export const ProductTypes = ['Aisle', 'Bin', 'Floor', 'Rack', 'Section', 'Shelf', 'Table', 'Wall', 'Other'];
export const VariantTypes = [
  { name: 'Color' },
  { name: 'Size' }
  // { name: "Brand" }, { name: "Material" }, { name: "Age Group" }, { name: "Target Gender" }
];
export const defaultSnackbarStatus: SnackbarStatus = {
  description: '',
  open: false
};

export const defaultVariants = {
  open: false,
  variantType: {
    colors: {},
    size: {},
    brand: {},
    material: {},
    ageGroup: {},
    targetGender: {}
  }
};
export const capitalizeFirstLetter = (str: any) => str?.charAt(0)?.toUpperCase() + str?.slice(1)?.toLowerCase();
export const getProdDetails = (product: any) => {
  return {
    productName: product?.name,
    category: product?.category?.id,
    price: product?.defaultVariant?.prices?.price,
    MSRP: product?.defaultVariant?.prices?.retailPrice,
    cost: product?.defaultVariant?.inventoryItem?.cost?.amount || null,
    weight: product?.defaultVariant?.inventoryItem?.weight?.value,
    unit: product?.defaultVariant?.inventoryItem?.weight?.unit,
    quantity: product?.defaultVariant?.quantity?.available,
    selectAisle: capitalizeFirstLetter(
      product?.defaultVariant?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType2
    ),
    selectBin: capitalizeFirstLetter(
      product?.defaultVariant?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType1
    ),
    aisle:
    product?.defaultVariant?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation2,
    bin: product?.defaultVariant?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation1,
    sku: product?.defaultVariant?.inventoryItem?.sku,
    barcode: product?.defaultVariant?.inventoryItem?.barcode,
    description: product?.description,
    taxCategoryId: product?.defaultVariant?.taxCategoryId
  };
};

export const adjustColorLightness = (color: string, lightnessPercent: number) => {
  const hsva = hexToHsva(color);
  return hsvaToHex({ ...hsva, v: lightnessPercent });
};

export const lightenOrDarkenColor = (color: string, percent: number) => {
  const num = parseInt(color.slice(1), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) + amt,
    G = ((num >> 8) & 0x00ff) + amt,
    B = (num & 0x0000ff) + amt;
  return `#${(
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  )
    .toString(16)
    .slice(1)
    .toUpperCase()}`;
};

export const ColorSlider = styled(Slider)<{ slidecolor: string }>(({ slidecolor }) => {
  const lightColor = adjustColorLightness(slidecolor, 100);
  const darkColor = adjustColorLightness(slidecolor, 0);
  return {
    height: '22px',
    padding: '13px 0',
    width: '200px',
    '& .MuiSlider-track': {
      border: 'none',
      borderRadius: '2px',
      background: 'none'
    },
    '& .MuiSlider-rail': {
      opacity: 1,
      background: `linear-gradient(to right, ${lightColor}, ${darkColor})`,
      borderRadius: '2px'
    },
    '& .MuiSlider-thumb': {
      height: '22px',
      width: '22px',
      backgroundColor: '#fff',
      boxShadow: '0 0 4px rgba(0,0,0,0.4)',
      '&:focus, &:hover, &.Mui-active': {
        boxShadow: '0 0 10px rgba(0,0,0,0.3)'
      }
    }
  };
});

export const Circle = styled(Box)<CircleProps>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #d4d7e8;
  margin-right: 15.5px;
  background-color: ${({ fillColor = colors.white }) => fillColor};
`;
export const StyledCategoryBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  cursor: 'pointer',
  height: '3.5rem',
  paddingLeft: '1.25rem',
  paddingRight: '1.25rem',
  alignItems: 'center',
  '--removed-body-scroll-bar-size': '17px',
  justifyContent: 'space-between'
}));

export const StyledListItemButton = styled(ListItemButton)<{ selected: boolean }>`
  padding-top: 0px;
  padding-bottom: 0px;
  height: 51px;
  border: ${({ selected }) => (selected ? `1px solid ${colors.purple500}` : 'none')};
  background-color: ${({ selected }) => (selected ? colors.purple50 : 'transparent')};
`;
export const StyledTextField = styled(TextField)(({}) => ({
  width: '100%',
  maxWidth: '96vw',
  '& .MuiOutlinedInput-root': {
    fontSize: '16px',
    '& fieldset': {
      borderRadius: '8px',
      boxShadow: 'inset 0 3px 8px 0px rgba(141, 143, 168, 0.2)'
    },
    '&.Mui-focused fieldset': {
      borderColor: colorTokens.borderSelected,
      boxShadow: 'none'
    }
  },
  '& label.Mui-focused': {
    color: colorTokens.textSubtle,
    marginTop: '0',
    zIndex: '0'
  }
}));

export const ScrollableChipContainer = styled(Box)`
  display: flex;
  align-items: center;
  overflow-x: scroll;
  max-width: 100%;
  flex-wrap: nowrap;
  flex-shrink: 0;
  &::-webkit-scrollbar {
    width: 0px;
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0);
    outline: none;
  }
  scrollbar-width: none;
  -ms-overflow-style: none;
`;

export const StyledDivider = styled(Divider)`
  margin: 8px -16px 0px -16px;
`;

export const StyledList = styled(List)`
  padding-top: 0px;
  padding-bottom: 0px;
  height: 51px;
`;

export const StyledListItemIcon = styled(ListItemIcon)`
  min-width: auto;
`;

export const CheckIconStyled = styled(CheckIcon)`
  color: ${colors.purple500};
`;

export const SmallDivider = styled(Divider)`
  margin: 0px -16px;
`;
export const iconStyle = { cursor: 'pointer' };
export const GlobalStyleOverride = styled(Box)`
         .w-color-wheel-fill {
           width: 22px !important;x
           height: 22px !important;
           transform: translate(-11px, -11px) !important;
         }
       `;
export const InfoIcon = styled(InfoOutlinedIcon)`
  color: ${colorTokens.iconSubtle};
`;
export const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: colorTokens.backgroundScreen,
    color: colorTokens.textDefault,
    fontSize: '12px',
    padding: '8px',
    borderRadius: '4px'
  }
}));

export const StrikedText = styled.span`
  text-decoration: line-through;
`;
