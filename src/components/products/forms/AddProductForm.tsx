import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import RedTrash from '../../../img/red-trash.svg';
import Close from '@mui/icons-material/Close';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import SaveIcon from '../../../img/save-icon.svg';
import { Box, Chip, IconButton, InputAdornment, ListItemText, ThemeProvider, createTheme } from '@mui/material';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import _ from 'lodash';
import {
  CurrencyCode,
  ProductStatus,
  StorageLocationType,
  useAddProductImages,
  useArchiveProduct,
  useCreateImageUploads,
  useDeleteProductImage,
  useFilterTaxCategories,
  useRootCategories,
  useShopBySlug,
  useUpdateInventoryItem,
  useUpdateLocationInventory,
  useUpdateProduct,
  useUpdateVariant,
  WeightUnit,
  useAddOptionValue,
  useCreateVariant
} from '../../../api';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import OutlineButton from '../../../componentsV2/buttons/OutlineButton';
import FilterChip from '../../../componentsV2/chips/FilterChip';
import VariantDetailsForm from '../../../componentsV2/forms/VariantDetailsForm';
import Input from '../../../componentsV2/inputs/Input';
import PrimaryInputs from '../../../componentsV2/inputs/PrimaryInputs';
import { colorTokens } from '../../../theme/color-tokens';
import { colors } from '../../../theme/colors';
import { Overline, Paragraph } from '../../../theme/text-variants';
import { COLOR_SUGGESTIONS, SIZE_SUGGESTIONS, MATERIAL_SUGGESTIONS } from '../../Constants/ProductFormData';
import BottomSheet from '../../../components/Dialogs/BottomSheet';
import AddProductImages from './AddProductImages';
import Wheel from '@uiw/react-color-wheel';
import { ChevronLeft } from '@mui/icons-material';
import { hsvaToHex } from '@uiw/color-convert';
import { ProductDetailsFragment } from '../../../api';
import { ProductFields } from '../../../FormUtils/productForm';
import React from 'react';
import { useCreateProduct } from '../../../api';
import { useRouter } from 'next/router';
import ScanItem from '../../../img/scanner-icon.svg';
import ProgressSpinner from '../../ProgressSpinner';
import ProductLayout from '../../../layouts/ProductLayout';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import CreateCustomisation from './CreateCustomisationForm';
import {
  adjustColorLightness,
  capitalizeFirstLetter,
  Category,
  CheckIconStyled,
  Circle,
  ColorSlider,
  defaultSnackbarStatus,
  defaultVariants,
  DefaultVariants,
  getProdDetails,
  GlobalStyleOverride,
  iconStyle,
  InfoIcon,
  lightenOrDarkenColor,
  LightTooltip,
  ProductTypes,
  ScrollableChipContainer,
  SmallDivider,
  StrikedText,
  StyledCategoryBox,
  StyledDivider,
  StyledList,
  StyledListItemButton,
  StyledListItemIcon,
  StyledTextField,
  VariantOption,
  VariantTypes
} from '../../../ProductUtils';
import { SnackbarStatus } from '../../forms/ShippingForm';
import TaxCategories from '../TaxCategories';
interface AddProductFormProps {
  product?: ProductDetailsFragment | null;
  editMode?: boolean;
  accessToken?: string;
}
import axios from 'axios';

const AddProductForm: FC<AddProductFormProps> = ({ editMode, product, accessToken }) => {
  const theme = useMemo(() => createTheme(), []);
  const { t: tCommon } = useTranslation('common');
  const unitMapping = {
    [tCommon('units.weight.ounces.short')]: WeightUnit.OUNCES,
    [tCommon('units.weight.pounds.short')]: WeightUnit.POUNDS,
    [tCommon('units.weight.grams.short')]: WeightUnit.GRAMS,
    [tCommon('units.weight.kilograms.short')]: WeightUnit.KILOGRAMS
  };
  const reverseUnitMapping = Object.fromEntries(Object.entries(unitMapping).map(([key, value]) => [value, key]));
  const [quantity, setQuantity] = useState<number>(
    product?.variants?.nodes?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.quantity?.available || 0
  );
  const VariantChips = !editMode ? VariantTypes : product?.options?.nodes?.map((x) => ({ name: x?.name }));
  const [previousVariants, setPreviousVariants] = useState<DefaultVariants>(defaultVariants);
  const [openCategories, setOpenCategories] = useState<boolean>(false);
  const [openTaxCategories, setOpenTaxCategories] = useState<boolean>(false);
  const [createCustomization, setCreateCustomization] = useState<boolean>(false);
  const [variantName, setVariantName] = useState<string>('');
  const [selectedVariants, setSelectedVariants] = useState<VariantOption[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [prodImages, setProdImages] = useState<any[]>([]);
  const [childElement, setChildElement] = useState<any>(COLOR_SUGGESTIONS);
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [AddonVariants, setAddonVariants] = useState<any[]>([]);
  const [addOptionValue] = useAddOptionValue();
  const [createVariant] = useCreateVariant();
  const { query, push, replace } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [usecreateImageUploads] = useCreateImageUploads();
  const [updateProduct] = useUpdateProduct();
  const [updateVariant] = useUpdateVariant();
  const [deleteProductImage] = useDeleteProductImage();
  const [addProductImages] = useAddProductImages();
  const [updateInventoryItem] = useUpdateInventoryItem();
  const [updateLocationInventory] = useUpdateLocationInventory();
  const [archiveProduct] = useArchiveProduct();
  const [variants, setVariants] = useState<DefaultVariants>(defaultVariants);
  const [combinations, setCombinations] = useState<any[]>([]);
  const { taxCategories, hasMoreTaxCategories, fetchingMoreTaxCategories, fetchMoreTaxCategories, setSearchQuery } =
    useFilterTaxCategories();
  const [ButtonLoader, setButtonLoader] = useState({
    topSaveandClose: false,
    bottomSaveandClose: false,
    topAddAnother: false,
    bottomAddAnother: false,
    editLoader: false
  });

  const handleVariants = (openOption: { name: any }) => {
    setVariants((prevVariants) => ({
      ...prevVariants,
      open: true
    }));
    setVariantName(openOption?.name);
    if (openOption?.name === 'Color') {
      setChildElement(COLOR_SUGGESTIONS);
      setFilteredColors(COLOR_SUGGESTIONS);
      const selectedColors = variants.variantType.colors;
      if (Object.keys(selectedColors).length > 0) {
        setSelectedVariants(
          Object.entries(selectedColors).map(([_, value]) => ({
            label: value.label,
            color: value.value
          }))
        );
      } else {
        setSelectedVariants([]);
      }
    } else if (openOption?.name === 'Size') {
      setChildElement(SIZE_SUGGESTIONS);
      setFilteredColors(SIZE_SUGGESTIONS);
      const selectedSizes = variants.variantType.size;
      if (Object.keys(selectedSizes).length > 0) {
        setSelectedVariants(
          Object.entries(selectedSizes).map(([_, value]) => ({
            label: value.label,
            size: value.value
          }))
        );
      } else {
        setSelectedVariants([]);
      }
    } else {
      setChildElement([]);
      setSelectedVariants([]);
    }
  };
  const [isFormValid, setIsFormValid] = useState(false);
  const [isExpanded, setIsExpanded] = useState<number[]>([]);
  const [categoryName, setCategoryName] = useState<string>('');
  const [openColourPickerComponent, setOpenColourPickerComponent] = useState<boolean>(false);
  const [categoryStack, setCategoryStack] = useState<Category[]>([]);
  const [DollarsFocused, setDollarsFocused] = useState<Record<string, boolean>>({});
  const [hsva, setHsva] = useState({ h: 214, s: 43, v: 90, a: 1 });
  const [sliderValue, setSliderValue] = useState<number>(0);
  const taxCategoryListRef = useRef<HTMLDivElement | null>(null);
  const { categories, loading: loadingCategories } = useRootCategories();
  const [formState, setFormState] = useState({
    ...ProductFields,
    aisle: {
      ...ProductFields.aisle,
      value: ''
    },
    bin: {
      ...ProductFields.bin,
      value: ''
    }
  });
  const [CustomProducts, setCustomProducts] = useState<any[]>([]);
  const [filteredColors, setFilteredColors] = useState(childElement);
  const [createProduct] = useCreateProduct();
  const [categoryDisplayValue, setCategoryDisplayValue] = useState<any>(
    product?.category?.id ? { id: product?.category?.id, name: product?.category?.slug } : null
  );
  const [removedImages, setRemovedImages] = useState<any[]>([]);
  const handleRemoveCustomisation = (index: number) => {
    setCustomProducts((prev) => prev.filter((_, i) => i !== index));
  };
  const uploadImage = async (blob: Blob, uploadUrl: string): Promise<boolean> => {
    try {
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        body: blob,
        headers: {
          'Content-Type': blob.type
        }
      });
      return response.ok;
    } catch (error) {
      console.error('Error uploading image:', error);
      return false;
    }
  };
  const ProductDetails = getProdDetails(product);

  const onArchive = useCallback(
    async (productId: any) => {
      try {
        await archiveProduct({ productId });
        push(`/${query.shopSlug}/products?archive=true`);
      } catch (error) {
        console.error('Error archiving product:', error);
      }
    },
    [archiveProduct, push, query.shopSlug]
  );

  const formattedImages = prodImages?.map(({ image }) => ({
    filename: image?.file?.name || 'default_filename.jpeg',
    focusRegion:
      { width: image?.width, height: image?.height, x: image?.focusRegion?.x, y: image?.focusRegion?.y } || null,
    removeBackground: false
  }));

  useEffect(() => {
    validateForm();
  }, [formState]);

  const formatDecimalNumber = (value: string | null): string => {
    if (!value || typeof value !== 'string') return '0.00'; // Ensure value is a string
    const numericValue = parseFloat(value.replace(/[^\d.-]/g, ''));
    return isNaN(numericValue) ? '0.00' : numericValue.toFixed(2);
  };

  const generateBarcode = async () => {
    try {
      const response = await axios.get('/api/barcodes/generate', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.value;
    } catch (error) {
      console.error('Error Generating barcode:', error);
      return false;
    }
  };

  const validateCombinations = (combination: any) => {
    if (editMode && combination.price?.length && combination.quantity && combination.weight) {
      return true;
    }
    return false;
  };

  const validateForm = () => {
    let isValid = true;
    for (const field in formState) {
      const value = formState[field as keyof typeof formState].value;
      const error = formState[field as keyof typeof formState].error;
      const required = formState[field as keyof typeof formState].required;
      if (required && (!value || error)) {
        isValid = false;
        break;
      }
    }
    const msrpValue = parseFloat(formState.MSRP.value || '');
    const priceValue = parseFloat(formState.price.value || '');

    if (formState.MSRP.value && formState.price.value && msrpValue < priceValue) {
      isValid = false;
    }
    const isValidCombination = combinations?.every(validateCombinations);
    isValid = isValidCombination;
    setIsFormValid(isValid);
    return isValid;
  };

  const getCombinations =
    product?.variants?.nodes
      ?.filter((x) => x?.optionValues?.nodes && x?.optionValues?.nodes?.length > 0)
      ?.map((node, index) => ({
        MSRP: node?.prices?.retailPrice || null,
        price: node?.prices?.price || null,
        weight: node?.inventoryItem?.weight?.value || null,
        unit: node?.inventoryItem?.weight?.unit || null,
        archived: node?.archived,
        index: index,
        cost: node?.inventoryItem?.cost || null,
        quantity: Number(node?.quantity?.available) || 0,
        colorLabel: node?.optionValues?.nodes?.[0]?.label,
        colorValue: (
          node?.optionValues?.nodes &&
          (node?.optionValues?.nodes.find((node: any) => node?.__typename === 'ColorOptionValue') as { color?: string })
        )?.color,
        sizeLabel: node?.optionValues?.nodes?.[1]?.label,
        sizeValue: node?.optionValues?.nodes?.[1]?.label,
        selectAisle: node?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType2 || '',
        selectBin: node?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType1 || '',
        aisle: node?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation2 || '',
        bin: node?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation1 || '',
        sku: node?.inventoryItem?.sku || null,
        barcode: node?.inventoryItem?.barcode || null,
        croppedimages: { image: { croppedSrc: node?.variantImages?.nodes?.[0]?.image?.croppedSrc } }
      })) || [];
  // ?.filter(
  //   (combination) =>
  //     (combination.colorLabel && combination.colorValue) || (combination.sizeLabel && combination.sizeValue)
  // );

  function omitCroppedImages(combination: any) {
    if (combination) {
      const { croppedimages, ...combinationWithoutImage } = combination;
      return combinationWithoutImage;
    }
  }

  function getChangedCombinations(oldCombinations: any, updatedCombinations: any) {
    if (product?.id && product?.variants?.nodes && product?.variants?.nodes?.length > 0) {
      if (!Array.isArray(oldCombinations) || !Array.isArray(updatedCombinations)) {
        throw new Error('Both arguments must be arrays.');
      }
      const changedCombinations = [];
      for (let i = 0; i < oldCombinations.length; i++) {
        const oldCombination = omitCroppedImages(oldCombinations[i]);
        const updatedCombination = omitCroppedImages(updatedCombinations[i]);

        if (!updatedCombination) continue;

        if (JSON.stringify(oldCombination) !== JSON.stringify(updatedCombination)) {
          changedCombinations.push(updatedCombination);
        }
      }
      return changedCombinations;
    } else {
      return [];
    }
  }

  const changes = getChangedCombinations(getCombinations, combinations);
  const filteredVariants = product?.variants?.nodes?.filter(
    (combination) => combination?.optionValues?.nodes?.[0]?.label
  );
  const variantsToUpdate = changes?.map((change) => {
    const variant = filteredVariants?.filter(
      (variant) =>
        variant?.optionValues?.nodes?.[0]?.label === change.colorLabel &&
        variant?.optionValues?.nodes?.[1]?.label === change?.sizeLabel
    );
    if (variant?.[0] && variant?.length > 0) {
      return {
        ...change,
        variantId: variant?.[0]?.id,
        inventoryItemId: variant?.[0]?.inventoryItem?.id,
        locationInventoryId: variant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.id
      };
    } else {
      return null;
    }
  });

  const Addons: any = combinations?.filter(
    (obj2) => !getCombinations?.some((obj1) => obj1.colorLabel === obj2.colorLabel && obj1.sizeLabel === obj2.sizeLabel)
  );

  const handleUpdateProduct = useCallback(async () => {
    if (product) {
      const updateProductCompare = {
        productName: formState?.productName?.value,
        categoryId: formState?.category?.value,
        description: formState?.description?.value
      };
      const variantProductCompare = {
        price: formState?.price?.value,
        MSRP: formState?.MSRP?.value,
        taxCategoryId: formState?.taxCategoryId?.value
      };
      const InventoryProductCompare = {
        sku: formState?.sku?.value,
        weight: formState?.weight?.value,
        unit: formState?.unit?.value,
        cost: formState?.cost?.value
      };
      const LocationInventoryProductCompare = {
        quantity: formState?.quantity?.value,
        selectAisle: formState?.selectAisle?.value,
        selectBin: formState?.selectBin?.value,
        aisle: formState.aisle.value,
        bin: formState.bin.value
      };
      const ProducthasChanged = Object.entries(updateProductCompare).some(
        ([key, value]) => value !== (ProductDetails as any)[key]
      );
      const VarianthasChanged = Object.entries(variantProductCompare).some(
        ([key, value]) => value !== (ProductDetails as any)[key]
      );
      const InventoryhasChanged = Object.entries(InventoryProductCompare).some(
        ([key, value]) => value !== (ProductDetails as any)[key]
      );
      const LocationInventoryhasChanged = Object.entries(LocationInventoryProductCompare).some(
        ([key, value]) => value !== (ProductDetails as any)[key]
      );
      if (ProducthasChanged && product?.id) {
        await updateProduct({
          name: updateProductCompare.productName,
          categoryId: updateProductCompare.categoryId,
          description: updateProductCompare.description,
          productId: product?.id
        }).then(() => {
          push(`/${query.shopSlug}/products`);
        });
      }

      if (variantsToUpdate && variantsToUpdate.length > 0) {
        for (const variant of variantsToUpdate) {
          const variantDetails = {
            variantId: variant?.variantId,
            prices: {
              basePrice: formatDecimalNumber(variant?.price),
              retailPrice: variant?.MSRP ? formatDecimalNumber(variant.MSRP) : '0.00'
            },
            shippingProfileId: shop?.defaultShippingProfileId,
            taxCategoryId: variant?.taxCategoryId
          };
          const OldVariant = product?.variants?.nodes?.filter((x) => x?.id === variant.variantId);
          const OldVariantDetails = {
            variantId: OldVariant?.[0]?.id,
            prices: {
              basePrice: formatDecimalNumber(OldVariant?.[0]?.prices?.basePrice || '0.00'),
              retailPrice: variant?.MSRP ? formatDecimalNumber(OldVariant?.[0]?.prices?.basePrice || '0.00') : '0.00'
            },
            shippingProfileId: shop?.defaultShippingProfileId,
            taxCategoryId: variant?.taxCategoryId
          };
          const SubVarianthasChanged = !_.isEqual(variantDetails, OldVariantDetails);
          try {
            if (SubVarianthasChanged) {
              await updateVariant(variantDetails);
            }
          } catch (error) {
            console.error(`Failed to update variant with ID: ${variant?.variantId}`, error);
          }
        }

        push(`/${query.shopSlug}/products`);
      }
      if (VarianthasChanged && product?.defaultVariantId) {
        updateVariant({
          variantId: product?.defaultVariantId,
          prices: {
            basePrice: formatDecimalNumber(variantProductCompare?.price),
            retailPrice: variantProductCompare?.MSRP ? formatDecimalNumber(variantProductCompare.MSRP) : '0.00'
          },
          shippingProfileId: shop?.defaultShippingProfileId,
          taxCategoryId: variantProductCompare.taxCategoryId
        }).then(() => {
          push(`/${query.shopSlug}/products`);
        });
      }
      if (InventoryhasChanged && product?.variants?.nodes?.[0]?.inventoryItem?.id) {
        updateInventoryItem({
          inventoryItemId: product?.variants?.nodes?.[0]?.inventoryItem?.id,
          sku: InventoryProductCompare.sku,
          barcode: product?.variants?.nodes?.[0]?.inventoryItem.barcode,
          maxReservable: null,
          weight: {
            value: Number(InventoryProductCompare.weight),
            unit: InventoryProductCompare?.unit
          },
          cost: InventoryProductCompare?.cost
            ? { amount: (InventoryProductCompare?.cost as string).replace('', ''), currency: CurrencyCode.USD }
            : null
        }).then(() => {
          push(`/${query.shopSlug}/products`);
        });
      }
      if (variantsToUpdate && variantsToUpdate.length > 0) {
        for (const variant of variantsToUpdate) {
          const variantDetails = {
            inventoryItemId: variant?.inventoryItemId,
            sku: variant.sku,
            barcode: variant.barcode,
            maxReservable: null,
            weight: {
              value: Number(variant.weight),
              unit: (unitMapping[variant?.unit] as WeightUnit) || variant?.unit
            },
            cost: variant?.cost
              ? { amount: (variant?.cost as string).replace('', ''), currency: CurrencyCode.USD }
              : null
          };
          const OldVariant = product?.variants?.nodes?.filter((x) => x?.id === variant.variantId);
          const OldVariantDetails = {
            inventoryItemId: OldVariant?.[0]?.inventoryItem?.id,
            sku: OldVariant?.[0]?.inventoryItem?.sku,
            barcode: OldVariant?.[0]?.inventoryItem?.barcode,
            maxReservable: OldVariant?.[0]?.inventoryItem?.maxReservable,
            weight: {
              value: Number(OldVariant?.[0]?.inventoryItem?.weight?.value),
              unit: OldVariant?.[0]?.inventoryItem?.weight?.unit
            },
            cost: OldVariant?.[0]?.inventoryItem?.cost
              ? { amount: OldVariant?.[0]?.inventoryItem?.cost, currency: CurrencyCode.USD }
              : null
          };
          const SubVarianthasChanged = !_.isEqual(variantDetails, OldVariantDetails);
          try {
            if (SubVarianthasChanged) {
              await updateInventoryItem(variantDetails);
            }
          } catch (error) {
            console.error(`Failed to update variant with ID: ${variant?.variantId}`, error);
          }
        }

        push(`/${query.shopSlug}/products`);
      }
      if (
        LocationInventoryhasChanged &&
        product?.variants?.nodes?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.id
      ) {
        updateLocationInventory({
          locationInventoryId: product?.variants?.nodes?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.id,
          quantity: quantity,
          stockLocation: {
            storageLocationType2: LocationInventoryProductCompare.selectAisle.toUpperCase() as StorageLocationType,
            storageLocationType1: LocationInventoryProductCompare.selectBin.toUpperCase() as StorageLocationType,
            storageLocation2: LocationInventoryProductCompare.aisle,
            storageLocation1: LocationInventoryProductCompare.bin
          },
          incoming: 0
        }).then(() => {
          push(`/${query.shopSlug}/products`);
        });
      }
      if (variantsToUpdate && variantsToUpdate.length > 0) {
        for (const variant of variantsToUpdate) {
          const variantDetails = {
            locationInventoryId: variant?.locationInventoryId,
            quantity: Number(variant?.quantity),
            stockLocation: {
              storageLocationType2: variant.selectAisle.toUpperCase() as StorageLocationType,
              storageLocationType1: variant.selectBin.toUpperCase() as StorageLocationType,
              storageLocation2: variant.bin,
              storageLocation1: variant.aisle
            },
            incoming: 0
          };
          const OldVariant = product?.variants?.nodes?.filter((x) => x?.id === variant.variantId);
          const OldVariantDetails = {
            locationInventoryId: OldVariant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.id,
            quantity: Number(OldVariant?.[0]?.quantity?.available),
            stockLocation: {
              storageLocationType2:
                OldVariant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType2,
              storageLocationType1:
                OldVariant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocationType1,
              storageLocation2:
                OldVariant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation2,
              storageLocation1:
                OldVariant?.[0]?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation?.storageLocation1
            },
            incoming: 0
          };
          const SubVarianthasChanged = !_.isEqual(variantDetails, OldVariantDetails);
          try {
            if (SubVarianthasChanged) {
              await updateLocationInventory(variantDetails);
            }
          } catch (error) {
            console.error(`Failed to update variant with ID: ${variant?.variantId}`, error);
          }
        }

        push(`/${query.shopSlug}/products`);
      }
    }
  }, [product, formState, variantsToUpdate]);

  const SelectedOptions: any[] = [];
  if (variants?.variantType?.colors && variants?.variantType?.colors.length > 0) {
    SelectedOptions.push({
      selectOption: {
        name: 'Color',
        required: true,
        values: variants?.variantType?.colors.map((color: any) => ({
          colorOptionValue: {
            id: color.label,
            label: color.label,
            color: color.value
          }
        }))
      }
    });
  } else {
    SelectedOptions.push({
      selectOption: {
        name: 'Color',
        required: true,
        values: []
      }
    });
  }

  if (variants?.variantType?.size && variants?.variantType?.size.length > 0) {
    SelectedOptions.push({
      selectOption: {
        name: 'Size',
        required: true,
        values: variants?.variantType?.size.map((size: any) => ({
          textOptionValue: {
            id: size.label,
            label: size.label
          }
        }))
      }
    });
  } else {
    SelectedOptions.push({
      selectOption: {
        name: 'Size',
        required: true,
        values: []
      }
    });
  }

  const addVariants = combinations
    .filter((item) => item.removed !== true && item.price && item.quantity && item.weight)
    .map((item, index) => ({
      optionValueIds: [...(item.colorLabel ? [item.colorLabel] : []), ...(item.sizeLabel ? [item.sizeLabel] : [])],
      prices: {
        basePrice: formatDecimalNumber(item?.price),
        retailPrice: item?.MSRP ? formatDecimalNumber(item.MSRP) : null,
        currency: CurrencyCode.USD
      },
      shippingProfileId: shop?.defaultShippingProfileId,
      taxCategoryId: formState?.taxCategoryId?.value,
      images: item.croppedimages || [],
      inventoryItem: {
        sku: item.sku,
        barcode: item.barcode,
        maxReservable: null,
        weight: {
          value: Number(item.weight),
          unit: item?.unit
        },
        cost: item?.cost
          ? {
              amount: formatDecimalNumber(item?.cost),
              currency: CurrencyCode.USD
            }
          : null,
        locationInventories: [
          {
            shopLocationId: shop?.defaultShopLocationId || '',
            quantity: Number(item?.quantity) || 0,
            incoming: 0,
            stockLocation:
              item?.selectAisle && item?.selectBin
                ? {
                    storageLocationType2: item?.selectAisle.toUpperCase() as StorageLocationType,
                    storageLocationType1: item?.selectBin?.toUpperCase() as StorageLocationType,
                    storageLocation1: item?.bin,
                    storageLocation2: item?.aisle
                  }
                : undefined
          }
        ]
      }
    }));

  useEffect(() => {
    if (product?.options?.nodes && product?.options?.nodes?.length > 0) {
      setVariants((prevVariants) => {
        const updatedVariantType = { ...prevVariants.variantType };
        product?.options?.nodes?.forEach((option) => {
          if (option?.name === 'Color') {
            updatedVariantType.colors =
              option?.optionValues?.nodes?.map((value) => ({
                label: value?.label,
                value: value && 'color' in value ? value.color : ''
              })) || [];
          } else if (option?.name === 'Size') {
            updatedVariantType.size =
              option?.optionValues?.nodes?.map((value) => ({
                label: value?.label,
                value: value?.label
              })) || [];
          }
        });
        return {
          ...prevVariants,
          variantType: updatedVariantType,
          open: false
        };
      });
      setPreviousVariants((prevVariants) => {
        const updatedVariantType = { ...prevVariants.variantType };
        product?.options?.nodes?.forEach((option) => {
          if (option?.name === 'Color') {
            updatedVariantType.colors =
              option?.optionValues?.nodes?.map((value) => ({
                label: value?.label,
                value: value && 'color' in value ? value.color : ''
              })) || [];
          } else if (option?.name === 'Size') {
            updatedVariantType.size =
              option?.optionValues?.nodes?.map((value) => ({
                label: value?.label,
                value: value?.label
              })) || [];
          }
        });
        return {
          ...prevVariants,
          variantType: updatedVariantType,
          open: false
        };
      });
    }
  }, [product?.options?.nodes]);

  useEffect(() => {
    if (product && AddonVariants && AddonVariants.length > 0) {
      const productOptions = product?.options?.nodes?.flatMap((option) => option?.optionValues?.nodes || []);
      const FilterAddonVariants = AddonVariants?.filter(
        (item) => item.removed !== true && item.price && item.quantity && item.weight
      );
      FilterAddonVariants.forEach(async (variant) => {
        const variantDetails = {
          productId: product.id,
          optionValueIds: [
            variant.optionValues?.colors || productOptions?.filter((x) => x?.label === variant?.colorLabel)?.[0]?.id,
            variant.optionValues?.size || productOptions?.filter((x) => x?.label === variant?.sizeLabel)?.[0]?.id
          ],
          prices: {
            basePrice: formatDecimalNumber(variant?.price),
            retailPrice: variant?.MSRP ? formatDecimalNumber(variant?.MSRP) : null,
            currency: CurrencyCode.USD
          },
          shippingProfileId: shop?.defaultShippingProfileId,
          taxCategoryId: null,
          images: [],
          inventoryItem: {
            sku: variant?.sku || null,
            barcode: variant?.barcode,
            maxReservable: null,
            weight: {
              value: Number(variant?.weight),
              unit: variant?.unit
            },
            ...(variant?.cost && {
              cost: {
                amount: variant?.cost,
                currency: CurrencyCode.USD
              }
            }),
            locationInventories: [
              {
                shopLocationId: shop?.defaultShopLocationId || '',
                quantity: variant?.quantity,
                incoming: 0,
                stockLocation: {
                  storageLocationType2: variant?.selectAisle.toUpperCase() as StorageLocationType,
                  storageLocationType1: variant?.selectBin.toUpperCase() as StorageLocationType,
                  storageLocation1: variant?.bin,
                  storageLocation2: variant?.aisle
                }
              }
            ]
          }
        };
        try {
          await createVariant(variantDetails);
        } catch (error) {
          console.error(`Failed to update variant with ID: ${variant?.variantId}`, error);
        }
      });
    }
  }, [AddonVariants]);

  const handleCreateProduct = async (addAnother: boolean, buttonType: string) => {
    if (shop && isFormValid && prodImages.length > 0) {
      try {
        setButtonLoader({ ...ButtonLoader, [buttonType]: true });
        const newImages = prodImages?.filter((x) => x.type === 'new');
        const newImagesFormatted = newImages?.map(({ image }) => ({
          filename: image?.file?.name || 'default_filename.jpeg',
          focusRegion: { width: image.width, height: image.height, x: image?.focusRegion?.x, y: image?.focusRegion?.y },
          removeBackground: false
        }));
        const VariantImages = combinations
          .filter(
            (item) =>
              item.removed !== true &&
              item.price &&
              item.quantity &&
              item.weight &&
              item?.croppedimages?.image?.file?.name
          )
          .map((item) => ({
            filename: item?.croppedimages?.image?.file?.name || 'default_filename.jpeg',
            focusRegion: {
              width: item?.croppedimages?.image?.focusRegion?.width,
              height: item?.croppedimages?.image?.focusRegion?.height,
              x: item?.croppedimages?.image?.focusRegion?.x,
              y: item?.croppedimages?.image?.focusRegion?.y
            },
            removeBackground: false
          }))
          .filter((value, index, self) => self.findIndex((v) => v.filename === value.filename) === index);
        const result =
          !editMode && formattedImages?.length > 0
            ? await usecreateImageUploads({
                shopId: shop?.id,
                images: formattedImages
              })
            : null;
        const variantImagesResult =
          VariantImages?.length > 0
            ? await usecreateImageUploads({
                shopId: shop?.id,
                images: VariantImages
              })
            : null;

        if (result && result?.imageUploads && result?.imageUploads?.length === prodImages?.length && !editMode) {
          await Promise.all(
            prodImages.map((prodImage, index) => {
              const file = prodImage.image.file;
              const url = result?.imageUploads?.[index]?.uploadUrl;
              if (file && url) {
                return uploadImage(file, url);
              }
            })
          );
        }
        if (
          variantImagesResult &&
          variantImagesResult?.imageUploads &&
          variantImagesResult?.imageUploads?.length === VariantImages?.length
        ) {
          await Promise.all(
            combinations
              .filter(
                (item) =>
                  item.removed !== true &&
                  item.price &&
                  item.quantity &&
                  item.weight &&
                  item?.croppedimages?.image?.file?.name
              )
              .map((prodImage, index) => {
                const file = prodImage?.croppedimages?.image?.file;
                const url = variantImagesResult?.imageUploads?.[index]?.uploadUrl;
                if (file && url) {
                  return uploadImage(file, url);
                }
              })
          );
        }
        if ((addedVariants?.colors?.length > 0 || addedVariants?.size?.length > 0) && product?.options) {
          const allAddedVariants = [...addedVariants.colors, ...addedVariants.size];
          function isHexCode(str: any) {
            const hexCodeRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
            return hexCodeRegex.test(str);
          }
          const results = await Promise.all(
            allAddedVariants.map((v) =>
              addOptionValue({
                optionId: product?.options?.nodes?.filter((o: any) =>
                  isHexCode(v.value) ? o.name === 'Color' : o.name === 'Size'
                )?.[0]?.id!,
                addOptionValue: isHexCode(v.value)
                  ? {
                      colorOptionValue: {
                        id: v.label,
                        color: v.value,
                        label: v.label
                      }
                    }
                  : {
                      textOptionValue: {
                        id: v.label,
                        label: v.label
                      }
                    }
              })
            )
          );
          const updatedAddons = Addons.map((addon: any) => {
            const matchingColor = results.find(
              (res) =>
                res?.optionValue?.__typename === 'ColorOptionValue' && res?.optionValue?.label === addon.colorLabel
            );
            const matchingSize = results.find(
              (res) => res?.optionValue?.__typename === 'TextOptionValue' && res?.optionValue?.label === addon.sizeLabel
            );
            return {
              ...addon,
              optionValues: {
                colors: matchingColor?.optionValue?.id,
                size: matchingSize?.optionValue?.id
              }
            };
          });
          const newAddonVariants = [
            ...AddonVariants.filter(
              (prevAddon) =>
                !Addons.some(
                  (addon: any) => addon.colorLabel === prevAddon.colorLabel || addon.sizeLabel === prevAddon.sizeLabel
                )
            ),
            ...updatedAddons
          ];

          setAddonVariants(newAddonVariants);
        }
        const NewImagesresult =
          editMode && newImagesFormatted?.length > 0
            ? await usecreateImageUploads({
                shopId: shop?.id,
                images: newImagesFormatted
              })
            : null;
        if (editMode && newImagesFormatted?.length > 0) {
          if (
            NewImagesresult &&
            NewImagesresult?.imageUploads &&
            NewImagesresult?.imageUploads?.length === newImages?.length
          ) {
            await Promise.all(
              newImages.map((prodImage, index) => {
                const file = prodImage.image.file;
                const url = NewImagesresult?.imageUploads?.[index]?.uploadUrl;
                if (file && url) {
                  return uploadImage(file, url);
                }
              })
            );
          }
        }
        const imageUploads = result?.imageUploads?.map((x) => ({ imageId: x.imageId }));
        const NewImagesUploads = NewImagesresult?.imageUploads?.map((x) => ({ imageId: x.imageId }));
        const VariantImageUploads = variantImagesResult?.imageUploads?.map((x) => ({ imageId: x.imageId }));
        const updatedAddVariants =
          VariantImageUploads && VariantImageUploads?.length > 0
            ? addVariants.map((variant, index) => ({
                ...variant,
                images: variant?.images?.image?.file?.name
                  ? [
                      {
                        imageId:
                          variantImagesResult?.imageUploads?.find(
                            (x) => x.filename === variant?.images?.image?.file?.name
                          )?.imageId || ''
                      }
                    ]
                  : []
              }))
            : addVariants;
        if (editMode && product) {
          await handleUpdateProduct();
          if (removedImages && removedImages.length > 0) {
            await Promise.all(
              removedImages?.map((i) =>
                deleteProductImage({
                  productId: product!.id,
                  imageId: i
                })
              )
            );
          }
          if (NewImagesUploads && NewImagesUploads?.length > 0) {
            await addProductImages({
              productId: product!.id,
              images: NewImagesUploads || []
            });
          }
        } else {
          if (imageUploads && imageUploads?.length > 0) {
            await createProduct({
              name: formState?.productName?.value,
              shopId: shop?.id,
              images: imageUploads,
              status: ProductStatus.PUBLISHED,
              categoryId: formState?.category?.value,
              description: formState?.description?.value,
              options: [
                ...CustomProducts.map((product) => ({
                  customizationOption: {
                    id: product.customizationName,
                    name: product.customizationName,
                    required: true,
                    maxLength: product.maxLength || 100,
                    minLength: product.minLength || 1,
                    enableEmojis: product.inputType.includes('Emojis'),
                    enableLetters: product.inputType.includes('Letters'),
                    enableNumbers: product.inputType.includes('Numbers'),
                    uppercaseOnly: product.capitalization === 'Uppercase Only'
                  }
                })),
                ...SelectedOptions
              ],

              variants: [
                {
                  prices: {
                    basePrice: formatDecimalNumber(formState?.price?.value),
                    retailPrice: formState?.MSRP?.value ? formatDecimalNumber(formState.MSRP.value) : null,
                    currency: CurrencyCode.USD
                  },
                  shippingProfileId: shop?.defaultShippingProfileId,
                  taxCategoryId: formState?.taxCategoryId?.value,
                  inventoryItem: {
                    sku: formState.sku.value,
                    barcode: formState.barcode.value,
                    maxReservable: null,
                    weight: {
                      value: Number(formState.weight.value),
                      unit: formState?.unit?.value
                    },
                    cost: formState?.cost?.value
                      ? {
                          amount: formatDecimalNumber(formState?.cost?.value),
                          currency: CurrencyCode.USD
                        }
                      : null,
                    locationInventories: [
                      {
                        shopLocationId: shop?.defaultShopLocationId || '',
                        quantity: Number(formState?.quantity?.value) || 0,
                        incoming: 0,
                        stockLocation:
                          formState?.selectAisle?.value && formState?.selectBin?.value
                            ? {
                                storageLocationType2:
                                  formState?.selectAisle?.value.toUpperCase() as StorageLocationType,
                                storageLocationType1: formState?.selectBin?.value.toUpperCase() as StorageLocationType,
                                storageLocation1: formState?.bin?.value,
                                storageLocation2: formState?.aisle?.value
                              }
                            : undefined
                      }
                    ]
                  }
                },
                ...updatedAddVariants
              ]
            }).then(() => {
              if (addAnother) {
                push(`/${query.shopSlug}/products/create?success=true`);
              } else {
                push(`/${query.shopSlug}/products?success=true`);
              }
            });
          }
        }
      } catch (error) {
        setButtonLoader({ ...ButtonLoader, [buttonType]: false });
        console.error('Error creating product:', error);
      }
    }
  };

  useEffect(() => {
    if (query.success) {
      setOpenSnackbar({
        open: true,
        description: 'Product successfully created'
      });
      setTimeout(() => {
        setOpenSnackbar(defaultSnackbarStatus);
        replace({ pathname: window.location.pathname, query: {} }, undefined, { shallow: true });
      }, 3000);
    }
  }, [query.success]);

  const isSelected = (label: string) => {
    return selectedVariants.some((variant) => variant.label === label);
  };

  const isOldCombination = (label: string) => {
    return getCombinations?.some((variant) => variant.colorLabel === label || variant.sizeLabel === label);
  };

  const taxCategoryMatch = taxCategories?.find((x: any) => x?.id === formState?.taxCategoryId?.value);

  const handleToggleExpand = (index: number) => {
    setIsExpanded((prevExpandedBoxes) =>
      prevExpandedBoxes.includes(index) ? prevExpandedBoxes.filter((i) => i !== index) : [...prevExpandedBoxes, index]
    );
  };

  const handleQuantityChange = (change: number) => {
    setQuantity((prevQuantity) => Math.max(0, prevQuantity + change));
    setFormState((prevState) => ({
      ...prevState,
      quantity: {
        ...prevState.quantity,
        value: Math.max(0, Number(prevState.quantity.value) + change).toString()
      }
    }));
  };

  const handleSelectVariant = (chosenVariant: VariantOption) => {
    setSelectedVariants((prev) => {
      const variantExists = prev.some((variant) => variant.label === chosenVariant.label);

      if (variantExists) {
        return prev.filter((variant) => variant.label !== chosenVariant.label);
      } else {
        return [...prev, chosenVariant];
      }
    });

    setVariants((prevVariants: any) => {
      const updatedVariantType = Object.fromEntries(
        Object.entries(prevVariants.variantType).map(([key, value]) => {
          if (Array.isArray(value)) {
            return [key, value.filter((variant) => variant.label !== chosenVariant.label)];
          }
          return [key, value];
        })
      );
      return {
        ...prevVariants,
        variantType: updatedVariantType
      };
    });
  };

  const hasStateChanged = useMemo(() => {
    const hasChanged =
      JSON.stringify(previousVariants.variantType) !== JSON.stringify(variants.variantType) ||
      getChangedCombinations(getCombinations, combinations)?.length > 0;
    return hasChanged;
  }, [variants, previousVariants, getCombinations, combinations]);

  useEffect(() => {
    if (product?.id && !hasStateChanged) {
      const updatedFormState: any = Object.keys(formState).reduce<Record<string, any>>((acc, key) => {
        acc[key] = {
          ...formState[key as keyof typeof formState],
          value:
            ProductDetails[key as keyof typeof ProductDetails] !== undefined
              ? ProductDetails[key as keyof typeof ProductDetails]
              : formState[key as keyof typeof formState].value
        };
        return acc;
      }, {});

      const formattedCategoryName = product?.category?.slug
        ?.replace(/-/g, ' ')
        ?.replace(/\b\w/g, (c) => c.toUpperCase())
        ?.trim();

      // setFormState({...updatedFormState, barcode: {
      //   ...updatedFormState.barcode,
      //   value: product.defaultVariant?.inventoryItem?.barcode?.length === 0 ? generateBarcode : product.defaultVariant?.inventoryItem?.barcode
      // }});
      setFormState(updatedFormState);
      setCategoryDisplayValue({
        id: product?.category?.id,
        name: formattedCategoryName || product?.category?.slug
      });
    } else {
      generateBarcode().then((barcode) => {
        setFormState((prev) => {
          return {
            ...prev,
            barcode: {
              ...prev.barcode,
              value: barcode
            }
          };
        });
      });
    }
  }, [product?.id, hasStateChanged]);

  const handleSaveVariants = () => {
    setVariants((prevVariants) => {
      const updatedVariantType = { ...prevVariants.variantType };
      if (variantName === 'Color') {
        updatedVariantType.colors = selectedVariants.map((variant) => ({
          label: variant.label,
          value: variant.color || ''
        }));
      } else if (variantName === 'Size') {
        updatedVariantType.size = selectedVariants.map((variant) => ({
          label: variant.label,
          value: variant.size || ''
        }));
      }
      // else if (variantName === 'Material') {
      //   updatedVariantType.material = selectedVariants.map((variant) => ({
      //     label: variant.label,
      //     value: variant.size || '',
      //   }));
      // } else if (variantName === 'Age Group') {
      //   updatedVariantType.ageGroup = selectedVariants.map((variant) => ({
      //     label: variant.label,
      //     value: variant.size || '',
      //   }));
      // } else if (variantName === 'Brand') {
      //   updatedVariantType.brand = selectedVariants.map((variant) => ({
      //     label: variant.label,
      //     value: variant.size || '',
      //   }));
      // } else if (variantName === 'Target Gender') {
      //   updatedVariantType.targetGender = selectedVariants.map((variant) => ({
      //     label: variant.label,
      //     value: variant.size || '',
      //   }));
      // }

      return {
        ...prevVariants,
        variantType: updatedVariantType,
        open: false
      };
    });
    handleCloseVariants();
  };

  useEffect(() => {
    if (!variants) return;
    const colorsCount = variants.variantType?.colors?.length || 1;
    const sizesCount = variants.variantType?.size?.length || 1;
    const totalCombinations = colorsCount * sizesCount;
    setIsExpanded(Array.from({ length: totalCombinations }, (_, index) => index));
  }, [variants]);

  const generateCombinations = (data: Record<string, any>): any[] => {
    const changes = getChangedCombinations(getCombinations, combinations);
    const UpdatedCombinations: any[] = [...changes];
    const ExistingColors = changes?.map((x) => x.colorLabel) || [];
    const ExistingSizes = changes?.map((x) => x.sizeLabel) || [];
    const colors = Array.isArray(data?.variantType?.colors) ? data.variantType.colors : [];
    const sizes = Array.isArray(data?.variantType?.size) ? data.variantType.size : [];
    const formValues = {
      price: formState.price.value,
      MSRP: formState.MSRP.value,
      cost: formState.cost.value,
      quantity: formState.quantity.value,
      weight: formState.weight.value,
      sku: formState.sku.value,
      selectAisle: formState.selectAisle.value,
      selectBin: formState.selectBin.value,
      aisle: formState.aisle.value,
      bin: formState.bin.value,
      unit: formState.unit.value
    };

    if (sizes.length === 0) {
      colors.forEach((color: any, index: number) => {
        if (!ExistingColors.includes(color.label)) {
          UpdatedCombinations.push({
            colorLabel: color.label || '',
            colorValue: color.value || '',
            index,
            ...formValues
          });
        }
      });
    }

    if (colors.length === 0) {
      sizes.forEach((size: any, index: number) => {
        if (!ExistingSizes.includes(size.label)) {
          UpdatedCombinations.push({
            sizeLabel: size.label || '',
            sizeValue: size.value || '',
            index,
            ...formValues
          });
        }
      });
    }

    let index = 0;
    for (const color of colors) {
      for (const size of sizes) {
        if (!changes.some((change) => change.colorLabel === color.label && change.sizeLabel === size.label)) {
          UpdatedCombinations.push({
            colorLabel: color.label || '',
            colorValue: color.value || '',
            sizeLabel: size.label || '',
            sizeValue: size.value || '',
            index,
            ...formValues
          });
          index++;
        }
      }
    }
    const UpdatedDefaultCombinations: any = UpdatedCombinations?.filter(
      (obj2) =>
        !changes?.some((obj1) => obj1.colorLabel === obj2.colorLabel && obj1.sizeLabel === obj2.sizeLabel) &&
        !getCombinations?.some((obj1) => obj1.colorLabel === obj2.colorLabel && obj1.sizeLabel === obj2.sizeLabel)
    );
    return [...changes, ...UpdatedDefaultCombinations, ...getCombinations];
  };

  const addedVariants = useMemo(() => {
    const colorsArray = _.isArray(variants.variantType.colors) ? variants.variantType.colors : [];
    const previousColorsArray = _.isArray(previousVariants.variantType.colors)
      ? previousVariants.variantType.colors
      : [];
    const sizesArray = _.isArray(variants.variantType.size) ? variants.variantType.size : [];
    const previousSizesArray = _.isArray(previousVariants.variantType.size) ? previousVariants.variantType.size : [];
    const colors = colorsArray?.filter(
      (variant: any) => !previousColorsArray?.some((prev: any) => prev.label === variant.label)
    );
    const size = sizesArray?.filter(
      (variant: any) => !previousSizesArray?.some((prev: any) => prev.label === variant.label)
    );
    return { colors, size };
  }, [variants, previousVariants]);

  useEffect(() => {
    const updateCombinations = async () => {
      if (product?.id && getCombinations && !hasStateChanged) {
        setCombinations(getCombinations);
      } else {
        const convertedVariants = generateCombinations(variants);
        const newCombinations = Object.values(convertedVariants).filter(
          (value, index, self) =>
            index === self.findIndex((t) => t.colorLabel === value.colorLabel && t.sizeLabel === value.sizeLabel)
        );
        const updatedCombinations = await Promise.all(
          newCombinations.map(async (newCombo, index) => {
            const barcode = index === 0 ? formState.barcode.value : await generateBarcode();
            const existingCombo = combinations.find(
              (combo) => combo.colorLabel === newCombo.colorLabel && combo.sizeLabel === newCombo.sizeLabel
            );
            return existingCombo && existingCombo.removed
              ? { ...newCombo, barcode, removed: true }
              : { ...newCombo, barcode };
          })
        );

        setCombinations(updatedCombinations);
      }
    };

    updateCombinations();
  }, [variants]);

  const handleCloseVariants = () => {
    setVariants((prevVariants) => ({
      ...prevVariants,
      open: false
    }));
  };

  useEffect(() => {
    if (categories?.length && !selectedCategories.length) {
      setSelectedCategories(categories as Category[]);
    }
  }, [categories, selectedCategories, categoryName]);

  const handleCategoryClick = (item: Category) => {
    const chosenCategories = {
      id: item?.path?.[item.path.length - 1]?.id ?? '',
      name: item?.path.map((category) => category.name).join('/') ?? ''
    };
    if (item?.children?.length > 0) {
      setCategoryStack((prev) => [...prev, item]);
      setSelectedCategories(item.children);
      setCategoryName(item.name);
    } else {
      setFormState((prevState) => ({
        ...prevState,
        category: {
          ...prevState.category,
          value: chosenCategories?.id,
          error: ''
        }
      }));
      setOpenCategories(false);
      setCategoryDisplayValue(chosenCategories);
    }
  };

  const handleScroll = useCallback(() => {
    if (taxCategoryListRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = taxCategoryListRef.current;

      if (scrollTop + clientHeight >= scrollHeight - 50) {
        if (hasMoreTaxCategories && !fetchingMoreTaxCategories) {
          fetchMoreTaxCategories();
        }
      }
    }
  }, [hasMoreTaxCategories, fetchingMoreTaxCategories, fetchMoreTaxCategories]);
  useEffect(() => {
    const scrollElement = taxCategoryListRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [handleScroll]);

  const transformToCategory = (fragment: any): any => {
    return {
      id: fragment.id,
      name: fragment.name,
      description: fragment.description ?? null,
      slug: fragment.slug,
      path: fragment.path,
      children:
        Array.isArray(fragment?.children) && fragment?.children?.length > 0
          ? fragment?.children?.map(transformToCategory)
          : []
    };
  };

  const handleBackClick = () => {
    const newStack = [...categoryStack];
    newStack.pop();
    if (newStack.length > 0) {
      const parentCategory = newStack[newStack.length - 1];
      setSelectedCategories(parentCategory.children);
      setCategoryName(parentCategory.name);
    } else {
      setSelectedCategories(categories?.map(transformToCategory));
      setCategoryName('Select Category');
    }
    setCategoryStack(newStack);
  };

  const baseColor = hsvaToHex(hsva);

  const calculateColorFromSlider = (value: number) => {
    const percent = (value - 0) / 100;
    const color = lightenOrDarkenColor(baseColor, percent * -80);
    return color;
  };

  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    setSliderValue(newValue as number);
  };

  const currentColor = calculateColorFromSlider(sliderValue);

  useEffect(() => {
    if (inputValue) {
      const filtered = childElement?.filter((color: any) =>
        color.label.toLowerCase().includes(inputValue.toLowerCase())
      );
      setFilteredColors(filtered);
    } else {
      setFilteredColors(childElement);
    }
  }, [inputValue]);

  const handleCustomColor = (customColor: string) => {
    const filtered = COLOR_SUGGESTIONS.filter((color) => color.label.toLowerCase().includes(customColor.toLowerCase()));
    // setFilteredColors(filtered);
  };

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    let name: any;
    let value: any;

    if (fieldName === 'taxCategoryId') {
      value = event;
      name = 'taxCategoryId';
      setOpenTaxCategories(false);
    } else if (event.target) {
      ({ name, value } = event.target);
      if (fieldName === 'unit' && unitMapping[value]) {
        value = unitMapping[value];
      }
    }
    if (fieldName === 'price' || fieldName === 'MSRP' || fieldName === 'cost') {
      value = value.replace('$', '');
    }
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (regex && !regex.test(value)) {
      error = errorMessage;
    }
    if (required && !value.trim()) {
      error = `${event.target.id} is required.`;
    }
    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  const VariantField = ({ label, variants, handleVariants, handleSelectVariant, colorSuggestions }: any) => (
    <StyledTextField
      fullWidth
      label={label}
      InputProps={{
        endAdornment: <AddIcon onClick={() => handleVariants({ name: label })} />,
        startAdornment: (
          <InputAdornment position="start" sx={{ maxWidth: 'calc(100% - 35px)', textOverflow: 'ellipsis' }}>
            <ScrollableChipContainer>
              {variants?.map((variant: any) => (
                <Chip
                  key={variant.label}
                  label={variant.label}
                  onDelete={
                    (editMode &&
                      _.isArray(previousVariants?.variantType?.colors) &&
                      previousVariants.variantType.colors.some((color: any) => color.label === variant?.label)) ||
                    (_.isArray(previousVariants?.variantType?.size) &&
                      previousVariants.variantType.size.some((size: any) => size.label === variant?.label))
                      ? undefined
                      : () => handleSelectVariant(variant)
                  }
                  avatar={
                    label === 'Color' ? (
                      <Circle
                        fillColor={colorSuggestions?.find((item: any) => item.label === variant.label)?.color || '#fff'}
                      />
                    ) : (
                      <></>
                    )
                  }
                  sx={{ marginRight: 1 }}
                />
              ))}
            </ScrollableChipContainer>
          </InputAdornment>
        )
      }}
    />
  );
  const VariantFields = () => {
    const variantFields = [
      { name: 'Color', data: variants?.variantType?.colors },
      { name: 'Size', data: variants?.variantType?.size }
    ];
    return (
      <>
        {variantFields.map(
          (field) =>
            field.data?.length > 0 && (
              <VariantField
                key={field.name}
                label={field.name}
                variants={field.data}
                handleVariants={handleVariants}
                handleSelectVariant={handleSelectVariant}
                colorSuggestions={COLOR_SUGGESTIONS}
              />
            )
        )}
      </>
    );
  };

  return (
    <ProductLayout
      title={editMode ? 'Edit Product' : 'Create product'}
      onClose={() => push(`/${query.shopSlug}/products`)}
      Icon={<Close />}
      RightIcon={
        editMode ? (
          ButtonLoader?.editLoader ? (
            <ProgressSpinner size="1rem" />
          ) : isFormValid ? (
            <SaveIcon onClick={() => handleCreateProduct(false, 'editLoader')} />
          ) : null
        ) : null
      }
      CustomToolBarContent={
        editMode ? null : (
          <Box display={'flex'} gap={'16px'} height={'56px'} marginLeft={'-16px'}>
            <OutlineButton
              loading={ButtonLoader.topSaveandClose}
              size="medium"
              disabled={!isFormValid || prodImages.length === 0}
              padding={'0px 24px 0px 24px'}
              onClick={() => handleCreateProduct(false, 'topSaveandClose')}
            >
              Save & Close
            </OutlineButton>
            <ContainedButton
              loading={ButtonLoader.topAddAnother}
              size="medium"
              disabled={!isFormValid || prodImages.length === 0}
              onClick={() => handleCreateProduct(true, 'topAddAnother')}
            >
              Save & Add Another
            </ContainedButton>
          </Box>
        )
      }
    >
      <ThemeProvider theme={theme}>
        {openSnackbar.open && (
          <>
            <SnackbarComponent
              margin="70px 16px 0px 16px"
              open={openSnackbar.open}
              autoHideDuration={6000}
              severity="success"
              onClose={() => {
                setOpenSnackbar(defaultSnackbarStatus);
              }}
              description={openSnackbar.description}
            />
          </>
        )}
        <Box display={'flex'} flexDirection={'column'} gap={'16px'}>
          <AddProductImages
            setProdImages={setProdImages}
            editProdImages={product?.productImages?.nodes}
            setRemovedImages={setRemovedImages}
          />
          <Input
            id="Product Name"
            required
            label="Product Name"
            name="ProductName"
            margin="0px"
            ProductFieldRequired={true}
            borderColor={colors.gray500}
            value={formState.productName.value}
            error={!!formState.productName.error}
            helperText={formState.productName.error}
            onChange={(e) => handleChange('productName', e)}
          />
          <Input
            onClick={() => {
              if (!openCategories) {
                setOpenCategories(true);
              }
            }}
            id="Category"
            required
            label="Category"
            name="Category"
            ProductFieldRequired={true}
            shrinkLabel={categoryDisplayValue ? true : false}
            select={false}
            options={[]}
            margin="0px"
            borderColor={colors.gray500}
            endIcon={<ArrowDropDownIcon />}
            // value={formState.category.value}
            value={categoryDisplayValue?.name || ''}
            error={!!formState.category.error}
            helperText={formState.category.error}
            onChange={(e) => handleChange('category', e)}
          />
          {!(combinations?.length !== 0) && (
            <>
              <Box display={'flex'} gap={'4px'}>
                <Box flex="0 0 32.666%">
                  <Input
                    id="Price"
                    required
                    ProductFieldRequired={true}
                    label="Price"
                    name="Price"
                    margin="0px"
                    type="text"
                    borderColor={colors.gray500}
                    value={
                      DollarsFocused.price
                        ? `$${formState.price.value.replace('$', '')}`
                        : formState.price.value
                        ? `$${formState.price.value.replace('$', '')}`
                        : ''
                    }
                    error={!!formState.price.error}
                    helperText={formState.price.error}
                    onFocus={() => setDollarsFocused({ price: true })}
                    onBlur={() => setDollarsFocused({ price: false })}
                    onChange={(e) => handleChange('price', e)}
                  />
                </Box>
                <Box flex="0 0 32.666%">
                  <Input
                    id="MSRP (Retail Price)"
                    label="MSRP"
                    name="MSRP"
                    margin="0px"
                    type="text"
                    placeholder="$0.00"
                    endIcon={
                      <LightTooltip
                        placement="bottom"
                        enterTouchDelay={0}
                        leaveTouchDelay={2000}
                        title={
                          <Paragraph size="xs">
                            Manufacturer’s recommended retail price. The value you enter here should be larger than the
                            price of the item and will appear to the customer with a strike through it. Example:{' '}
                            <StrikedText>$29.99</StrikedText>
                          </Paragraph>
                        }
                      >
                        <InfoIcon />
                      </LightTooltip>
                    }
                    borderColor={colors.gray500}
                    value={
                      DollarsFocused.msrp
                        ? `$${((formState.MSRP.value as string) || '').replace('$', '')}`
                        : formState.MSRP.value
                        ? `$${((formState.MSRP.value as string) || '').replace('$', '')}`
                        : ''
                    }
                    onFocus={() => setDollarsFocused({ msrp: true })}
                    onBlur={() => setDollarsFocused({ msrp: false })}
                    shrinkLabel={true}
                    error={
                      !!formState.MSRP.error ||
                      (formState.MSRP.value &&
                      formState.price.value &&
                      parseFloat(formState.MSRP.value) < parseFloat(formState.price.value)
                        ? true
                        : false)
                    }
                    helperText={
                      formState.MSRP.error ||
                      (formState.MSRP.value &&
                      formState.price.value &&
                      parseFloat(formState.MSRP.value) < parseFloat(formState.price.value)
                        ? 'MSRP cannot be less than price'
                        : '')
                    }
                    onChange={(e) => handleChange('MSRP', e)}
                  />
                </Box>
                <Box flex="0 0 32.666%">
                  <Input
                    id="Cost"
                    label="Cost"
                    name="Cost"
                    type="text"
                    margin="0px"
                    placeholder="$0.00"
                    shrinkLabel={true}
                    borderColor={colors.gray500}
                    value={
                      DollarsFocused.cost
                        ? `$${((formState.cost.value as string) || '').replace('$', '')}`
                        : formState.cost.value
                        ? `$${((formState.cost.value as string) || '').replace('$', '')}`
                        : ''
                    }
                    error={!!formState.cost.error}
                    helperText={formState.cost.error}
                    onFocus={() => setDollarsFocused({ cost: true })}
                    onBlur={() => setDollarsFocused({ cost: false })}
                    onChange={(e) => handleChange('cost', e)}
                  />
                </Box>
              </Box>
              <Box display={'flex'} gap={'8px'}>
                <Box flex="0 0 49%">
                  <Input
                    id="Weight"
                    required
                    ProductFieldRequired={true}
                    label="Weight"
                    name="Weight"
                    margin="0px"
                    type="number"
                    borderColor={colors.gray500}
                    secondaryInput={
                      <PrimaryInputs
                        id="Unit"
                        name="Unit"
                        select={true}
                        ProductFieldRequired={true}
                        options={[
                          tCommon('units.weight.ounces.short'),
                          tCommon('units.weight.pounds.short'),
                          tCommon('units.weight.grams.short'),
                          tCommon('units.weight.kilograms.short')
                        ]}
                        margin="0px 0px 0px 0px"
                        value={reverseUnitMapping[formState.unit.value] || formState.unit.value}
                        error={!!formState.unit.error}
                        helperText={formState.unit.error}
                        onChange={(e) => handleChange('unit', e)}
                      />
                    }
                    value={formState.weight.value}
                    error={!!formState.weight.error}
                    helperText={formState.weight.error}
                    onChange={(e) => handleChange('weight', e)}
                  />
                </Box>
                <Box flex="0 0 49%">
                  <Input
                    id="Quantity"
                    required
                    ProductFieldRequired={true}
                    name="Quantity"
                    borderColor={colors.gray500}
                    // type="number"
                    placeholder="0"
                    label="Quantity in Stock"
                    value={quantity}
                    onChange={(e) => {
                      const value = e.target.value;
                      handleChange('quantity', e);
                      if (value === '') {
                        setQuantity(0);
                      } else {
                        const parsedValue = parseInt(value, 10);
                        if (!isNaN(parsedValue) && parsedValue >= 0) {
                          setQuantity(parsedValue);
                        }
                      }
                    }}
                    startIcon={<RemoveIcon onClick={() => handleQuantityChange(-1)} style={iconStyle} />}
                    endIcon={<AddIcon onClick={() => handleQuantityChange(1)} style={iconStyle} />}
                    disablePointerEvents={false}
                  />
                </Box>
              </Box>
              <Box display={'flex'} gap={'8px'}>
                <Box flex="0 0 49%">
                  <Input
                    id="Select"
                    name="Select"
                    label="Select"
                    placeholder="1234"
                    margin="0px"
                    borderColor={colors.gray500}
                    primaryInput={
                      <PrimaryInputs
                        id="Select"
                        required
                        name="Select"
                        select={true}
                        options={ProductTypes}
                        disabledValue={formState.selectBin.value !== 'Other' ? formState.selectBin.value : null}
                        margin="0px 0px 0px -14px"
                        value={formState.selectAisle.value || ProductTypes[0]}
                        error={!!formState.selectAisle.error}
                        helperText={formState.selectAisle.error}
                        onChange={(e) => handleChange('selectAisle', e)}
                      />
                    }
                    value={formState.aisle.value}
                    error={!!formState.aisle.error}
                    helperText={formState.aisle.error}
                    onChange={(e) => handleChange('aisle', e)}
                  />
                </Box>
                <Box flex="0 0 49%">
                  <Input
                    id="Select"
                    name="Select"
                    label="Select"
                    placeholder="1234"
                    margin="0px"
                    borderColor={colors.gray500}
                    primaryInput={
                      <PrimaryInputs
                        id="Select"
                        required
                        name="Select"
                        select={true}
                        options={ProductTypes}
                        disabledValue={formState.selectAisle.value !== 'Other' ? formState.selectAisle.value : null}
                        margin="0px 0px 0px -14px"
                        value={formState.selectBin.value || ProductTypes[1]}
                        error={!!formState.selectBin.error}
                        helperText={formState.selectBin.error}
                        onChange={(e) => handleChange('selectBin', e)}
                      />
                    }
                    value={formState.bin.value}
                    error={!!formState.bin.error}
                    helperText={formState.bin.error}
                    onChange={(e) => handleChange('bin', e)}
                  />
                </Box>
              </Box>
              <Box display={'flex'} gap={'8px'}>
                <Input
                  id="Barcode"
                  label="Barcode"
                  name="Barcode"
                  margin="0px"
                  borderColor={colors.gray500}
                  value={formState.barcode.value}
                  error={!!formState.barcode.error}
                  helperText={formState.barcode.error}
                  onChange={(e) => handleChange('barcode', e)}
                  endIcon={<ScanItem />}
                />
                {/* <Box flex="0 0 30%" alignContent={'center'}>
              <OutlineButton size="medium">Generate</OutlineButton>
            </Box> */}
              </Box>
              {/* <Box display={'flex'} alignItems={'center'}>
 	          <StyledCheckbox checked={false} />
 	          <Paragraph size="sm" color={colorTokens.textSubtle}>
 	            Generate and print barcodes
 	          </Paragraph>
 	        </Box> */}
              <Input
                id="SKU (Stock Keeping Unit)"
                label="SKU (Stock Keeping Unit)"
                name="SKU"
                margin="0px"
                borderColor={colors.gray500}
                value={formState.sku.value}
                error={!!formState.sku.error}
                helperText={formState.sku.error}
                onChange={(e) => handleChange('sku', e)}
              />
            </>
          )}
          <Input
            id="Description"
            label="Description"
            name="Description"
            multiline={true}
            margin="0px"
            rows={4}
            borderColor={colors.gray500}
            value={formState.description.value}
            error={!!formState.description.error}
            helperText={formState.description.error}
            shrinkLabel={Boolean(formState.description.value)}
            onChange={(e) => handleChange('description', e)}
          />
          {!(combinations?.length === 0 && editMode) && (
            <>
              <Overline size="sm" fontWeight={'bold'}>
                VARIANTS
              </Overline>
              {/* <Paragraph size={'xs'} color={colorTokens.textSubtle}>
 	          Select up to three attributes (optional)
 	        </Paragraph>  */}
              <Box display="flex" flexWrap="wrap" gap="8px">
                {VariantChips?.filter((x) => {
                  const variantKey =
                    x.name === 'Color' ? 'colors' : (x?.name?.toLowerCase() as keyof typeof variants.variantType);
                  return !(
                    variants?.variantType?.[variantKey] && Object.keys(variants.variantType[variantKey]).length > 0
                  );
                }).map((item, index) => (
                  <FilterChip
                    key={index}
                    label={item?.name || ''}
                    handleClick={() => handleVariants(item)}
                    active={false}
                    isCommonChip={true}
                  />
                ))}
              </Box>
              {VariantFields()}

              {combinations &&
                combinations?.map((color, index) => (
                  <VariantDetailsForm
                    key={index}
                    isExpanded={color.removed || color.archived ? false : isExpanded.includes(index)}
                    onToggleExpand={() => handleToggleExpand(index)}
                    selectedColor={[color]}
                    combinations={combinations}
                    setCombinations={setCombinations}
                    isRemoved={color.removed}
                    isArchived={color.archived}
                    barcode={color.barcode}
                    editmode={editMode}
                    product={product}
                    getCombinations={getCombinations}
                  />
                ))}
            </>
          )}
          <Overline size="sm" fontWeight={'bold'}>
            CUSTOMIZATIONS
          </Overline>
          {CustomProducts?.map((item, index) => {
            return (
              <Box
                padding={'12px 16px'}
                borderRadius={'8px'}
                border={`1px solid ${colors.gray500} `}
                key={index}
                display={'flex'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Box>
                  <Paragraph size="sm" fontWeight={'bold'}>
                    {item?.customizationName}
                  </Paragraph>
                  <Paragraph size={'xs'} color={colorTokens.textSubtle}>
                    {item?.inputType} | {item?.capitalization}
                  </Paragraph>
                </Box>
                <RedTrash onClick={() => handleRemoveCustomisation(index)} />
              </Box>
            );
          })}
          <OutlineButton
            fullWidth
            loading={false}
            size="large"
            disabled={false}
            onClick={() => setCreateCustomization(true)}
          >
            <Box marginRight={'5px'} display={'flex'} alignItems={'center'}>
              <AddIcon />
            </Box>{' '}
            Customization
          </OutlineButton>
          <Paragraph size={'xs'} color={colorTokens.textSubtle}>
            Customizations allow customers to personalize or add details to their order. You will see this text when
            fulfilling their order.
          </Paragraph>
          <Overline size="sm" fontWeight={'bold'}>
            SHIPPING
          </Overline>
          <Box>
            <Input
              id="Shipping Profile"
              label="Shipping Profile"
              name="ShippingProfile"
              select={true}
              options={['Default - USPS']}
              margin="0px"
              value={['Default - USPS']}
            />
            <Paragraph size="xs" color={colorTokens.textSubtle} marginTop={'4px'}>
              Select a shipping profile to automatically estimate shipping prices for your customers.
            </Paragraph>
          </Box>
          <Overline size="sm" fontWeight={'bold'}>
            TAX
          </Overline>
          <Box>
            <Input
              onClick={() => {
                if (!openTaxCategories) {
                  setOpenTaxCategories(true);
                }
              }}
              id="Tax Category"
              label="Tax Category"
              name="TaxCategory"
              select={false}
              options={[]}
              margin="0px"
              value={taxCategoryMatch?.name || ''}
              error={!!formState.taxCategoryId.error}
              helperText={formState.taxCategoryId.error}
            />

            <Paragraph size="xs" color={colorTokens.textSubtle} marginTop={'4px'}>
              We use tax categories to determine if your product is taxable during checkout. If the tax category we
              select is incorrect, you may select another above.
            </Paragraph>
          </Box>
          {!editMode && (
            <ContainedButton
              fullWidth
              loading={ButtonLoader.bottomAddAnother}
              size="large"
              disabled={!isFormValid || prodImages.length === 0}
              onClick={() => handleCreateProduct(true, 'bottomAddAnother')}
            >
              Save & Add Another
            </ContainedButton>
          )}
          {editMode && (
            <OutlineButton
              fullWidth
              loading={ButtonLoader.bottomSaveandClose}
              size="large"
              color={colorTokens?.backgroundAlert}
              borderColor={colorTokens?.backgroundAlert}
              onClick={() => onArchive(product?.id)}
            >
              Archive Product
            </OutlineButton>
          )}
          <OutlineButton
            fullWidth
            loading={ButtonLoader.bottomSaveandClose}
            size="large"
            disabled={!isFormValid || prodImages.length === 0}
            onClick={() => handleCreateProduct(false, 'bottomSaveandClose')}
          >
            Save & Close
          </OutlineButton>
          <BottomSheet
            open={createCustomization}
            onClose={() => setCreateCustomization(false)}
            contentPadding="0px"
            fullScreen={false}
            bodyColor={colors.white}
            title="Create Customization"
            leftButton={
              <IconButton onClick={() => setCreateCustomization(false)}>
                <CloseIcon />
              </IconButton>
            }
          >
            <CreateCustomisation
              setCustomProducts={setCustomProducts}
              CustomProducts={CustomProducts}
              setCreateCustomization={setCreateCustomization}
            />
          </BottomSheet>

          <BottomSheet
            open={openCategories}
            onClose={() => {
              setOpenCategories(false);
            }}
            title={categoryName ? categoryName : 'Category Selection'}
            bodyColor={colors.white}
            rightButton={
              <IconButton sx={{ paddingRight: '1.5rem' }} onClick={() => setOpenCategories(false)}>
                <CloseIcon />
              </IconButton>
            }
            leftButton={
              categoryStack.length > 0 && (
                <IconButton sx={{ paddingRight: '1.5rem' }} onClick={handleBackClick}>
                  <ChevronLeft />
                </IconButton>
              )
            }
          >
            {loadingCategories ? (
              <ProgressSpinner size="3rem" />
            ) : (
              <Box>
                {selectedCategories?.map((item, index) => (
                  <Box key={index}>
                    <StyledCategoryBox onClick={() => handleCategoryClick(item)}>
                      <Paragraph size="md">{item?.name}</Paragraph>
                      {item?.children?.length > 0 && <ChevronRightIcon />}
                    </StyledCategoryBox>
                  </Box>
                ))}
              </Box>
            )}
          </BottomSheet>
          <BottomSheet
            open={variants?.open}
            onClose={() => handleCloseVariants()}
            title={`${variantName} Variants`}
            contentPadding="0px"
            bodyColor="fff"
            leftButton={
              <IconButton onClick={() => handleCloseVariants()}>
                <CloseIcon />
              </IconButton>
            }
            rightButton={
              <IconButton onClick={handleSaveVariants}>
                <CheckIcon />
              </IconButton>
            }
          >
            <Box
              paddingTop={'10px'}
              sx={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                backgroundColor: 'white',
                padding: '8px 16px'
              }}
            >
              <StyledTextField
                placeholder={selectedVariants.length > 0 ? '' : 'Search or Type to Add Custom'}
                fullWidth
                label={variantName}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                // onChange={(e) => handleVariantInput(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ maxWidth: '98%' }}>
                      <ScrollableChipContainer>
                        {selectedVariants.map((variant) => (
                          <Chip
                            key={variant.label}
                            label={variant.label}
                            onDelete={
                              (editMode &&
                                _.isArray(previousVariants?.variantType?.colors) &&
                                previousVariants.variantType.colors.some(
                                  (color: any) => color.label === variant?.label
                                )) ||
                              (_.isArray(previousVariants?.variantType?.size) &&
                                previousVariants.variantType.size.some((size: any) => size.label === variant?.label))
                                ? undefined
                                : () => handleSelectVariant(variant)
                            }
                            avatar={
                              variantName === 'Color' ? (
                                <Circle
                                  fillColor={
                                    COLOR_SUGGESTIONS.find((item) => item.label === variant.label)?.color ||
                                    colors.white
                                  }
                                />
                              ) : (
                                <></>
                              )
                            }
                            sx={{ marginRight: 1 }}
                          />
                        ))}
                      </ScrollableChipContainer>
                    </InputAdornment>
                  )
                }}
              />
            </Box>

            <StyledDivider />
            {filteredColors.length > 0
              ? filteredColors.map((item: any) => (
                  <StyledList key={item.label}>
                    <StyledListItemButton
                      onClick={() => handleSelectVariant(item)}
                      selected={isSelected(item.label)}
                      disabled={editMode && isOldCombination(item.label) ? true : false}
                    >
                      {variantName === 'Color' && <Circle fillColor={item.color} />}
                      <ListItemText primary={item?.label} />
                      {isSelected(item.label) && (
                        <StyledListItemIcon>
                          <CheckIconStyled />
                        </StyledListItemIcon>
                      )}
                    </StyledListItemButton>
                    <SmallDivider />
                  </StyledList>
                ))
              : variantName === 'Color' && (
                  <StyledList>
                    <StyledListItemButton
                      //onClick={() => setOpenColourPickerComponent(true)}
                      selected={false}
                    >
                      <ListItemText primary={'+ Custom Color'} />
                    </StyledListItemButton>
                    <SmallDivider />
                  </StyledList>
                )}
          </BottomSheet>

          {/* make the color picker code inside this a reusable component  */}
          <BottomSheet
            open={openColourPickerComponent}
            onClose={() => setOpenColourPickerComponent(false)}
            title={'Custom Color'}
            contentPadding="0px"
            bodyColor="fff"
            height="fit-content"
            leftButton={
              <IconButton onClick={() => setOpenColourPickerComponent(false)}>
                <CloseIcon />
              </IconButton>
            }
            rightButton={
              <IconButton onClick={handleSaveVariants}>
                <CheckIcon />
              </IconButton>
            }
          >
            <Box padding={'16px'}>
              <Input
                id="CustomColor"
                required
                label="Name of Custom Color"
                name="Custom Color"
                margin="0px"
                placeholder="Name of Custom Color"
                // value={}
                onChange={(e) => handleCustomColor(e.target.value)}
              />
              <Box padding={'16px 75px'} display={'flex'} justifyContent={'center'}>
                {/* <Wheel color={hsva} onChange={(color) => setHsva({ ...hsva, ...color.hsva })} /> */}
                <GlobalStyleOverride>
                  <Wheel color={hsva} onChange={(color) => setHsva({ ...hsva, ...color.hsva })} />
                  {/* <div style={{ width: '100%', height: 34, marginTop: 20, background: hsvaToHex(hsva) }}>
 	        {hsvaToHex(hsva)}
 	      </div> */}
                </GlobalStyleOverride>
              </Box>
              {/* <div style={{ width: '100%', height: 34, marginTop: 20, background: hsvaToHex(hsva) }}>{hsvaToHex(hsva)}</div> */}
              <Box display={'flex'} justifyContent={'center'}>
                <ColorSlider
                  slidecolor={baseColor}
                  value={sliderValue}
                  onChange={handleSliderChange}
                  max={100}
                  aria-labelledby="gradient-slider"
                />
              </Box>
              <Box display={'flex'} justifyContent={'center'}>
                <Box
                  sx={{
                    width: '48px',
                    height: '48px',
                    gap: '0px',
                    borderRadius: '4px',
                    background: currentColor,
                    margin: '10px 10px 0px 0px'
                  }}
                >
                  {/* {currentColor} */}
                </Box>
                <Box width={'114px'} margin={'10px 10px 0px 0px'}>
                  <Input id="CustomColor" label="Hex" name="Custom Color" value={currentColor || ''} />
                </Box>
              </Box>
              <ContainedButton fullWidth loading={false} size="large" disabled={true}>
                Save Color
              </ContainedButton>
            </Box>
          </BottomSheet>

          <BottomSheet
            open={openTaxCategories}
            onClose={() => setOpenTaxCategories(false)}
            title={'Select a Tax Category'}
            contentPadding="0px"
            bodyColor="fff"
            rightButton={
              <IconButton onClick={() => setOpenTaxCategories(false)}>
                <CloseIcon />
              </IconButton>
            }
          >
            <TaxCategories
              setSearchQuery={setSearchQuery}
              taxCategoryMatch={taxCategoryMatch}
              taxCategories={taxCategories}
              taxCategoryListRef={taxCategoryListRef}
              handleScroll={handleScroll}
              handleChange={handleChange}
              formState={formState}
            />
          </BottomSheet>
        </Box>
      </ThemeProvider>
    </ProductLayout>
  );
};

export default AddProductForm;
