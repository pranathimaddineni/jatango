import styled from '@emotion/styled';
import AddIcon from '@mui/icons-material/Add';
import Takephoto from '../../img/take-photo.svg';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import RemoveIcon from '@mui/icons-material/Remove';
import { Box, IconButton } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { colors } from '../../theme/colors';
import { Paragraph } from '../../theme/text-variants';
import Input from '../inputs/Input';
import { useState } from 'react';
import PrimaryInputs from '../inputs/PrimaryInputs';
import { useTranslation } from 'react-i18next';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import { colorTokens } from '../../theme/color-tokens';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ScanItem from '../../img/scanner-icon.svg';
import BinIcon from '../../img/bin.svg';
import ArchiveIcon from '../../img/archive.svg';
import { useArchiveProductVariant, WeightUnit } from '../../api';
import OutlinedButton from '../../componentsV2/buttons/OutlineButton';
import { VariantFields } from '../../FormUtils/productForm';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../../components/forms/ShippingForm';
import ImageCropper from '../../components/ImageCropper';
import { v4 as uuid } from 'uuid';
import { variant } from 'styled-system';
interface CircleProps {
  fillColor?: string | undefined;
}
interface Color {
  label?: string;
  value?: string;
  colorLabel?: string;
  colorValue?: string;
  sizeLabel?: string;
  price?: string;
  MSRP?: string;
  cost?: string;
  quantity?: number;
  weight?: string;
  sku?: string;
  selectAisle?: string;
  selectBin?: string;
  aisle?: string;
  bin?: string;
  unit?: WeightUnit;
  index: number;
  removed?: boolean;
  images?: any;
  croppedimages?: any;
  croppedimageurl?: any;
  archived?: boolean;
}

interface VariantDetailsProps {
  isExpanded: boolean;
  onToggleExpand: () => void;
  selectedColor?: Color[];
  combinations?: any;
  setCombinations?: any;
  isRemoved?: boolean;
  isArchived?: boolean;
  barcode?: string;
  editmode?: boolean;
  product?: any;
  getCombinations?: any;
}

const iconStyle = { cursor: 'pointer' };
const VariantDetails: React.FC<VariantDetailsProps> = ({
  isExpanded = true,
  onToggleExpand,
  selectedColor = [],
  combinations,
  setCombinations,
  isRemoved,
  isArchived,
  barcode,
  editmode,
  product,
  getCombinations
}) => {
  const [quantity, setQuantity] = useState<number>(selectedColor[0]?.quantity || 0);
  const [DollarsFocused, setDollarsFocused] = useState<Record<string, boolean>>({});
  const [formState, setFormState] = useState(VariantFields);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { t: tCommon } = useTranslation('common');
  const [archiveProductVariant] = useArchiveProductVariant();
  const ProductTypes = ['Aisle', 'Bin', 'Floor', 'Rack', 'Section', 'Shelf', 'Table', 'Wall', 'Other', 'N/A'];
  const handleQuantityChange = (change: number) => {
    setQuantity((prevQuantity) => {
      const newQuantity = Math.max(0, Number(prevQuantity) + change);
      const updatedCombination = {
        ...selectedColor[0],
        quantity: newQuantity
      };
      const updatedCombinations = combinations.map((combo: any) =>
        combo.index === selectedColor[0].index ? updatedCombination : combo
      );
      setCombinations?.(updatedCombinations);
      return newQuantity;
    });
  };

  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const unitMapping = {
    [tCommon('units.weight.ounces.short')]: WeightUnit.OUNCES,
    [tCommon('units.weight.pounds.short')]: WeightUnit.POUNDS,
    [tCommon('units.weight.grams.short')]: WeightUnit.GRAMS,
    [tCommon('units.weight.kilograms.short')]: WeightUnit.KILOGRAMS
  };
  const reverseUnitMapping = Object.fromEntries(Object.entries(unitMapping).map(([key, value]) => [value, key]));
  const capitalizeFirstLetter = (str: any) => str?.charAt(0)?.toUpperCase() + str?.slice(1)?.toLowerCase();

  const ProductDetails = {
    price: selectedColor[0].price,
    MSRP: selectedColor[0].MSRP,
    cost: selectedColor[0].cost,
    weight: selectedColor[0].weight,
    unit: selectedColor[0].unit,
    quantity: selectedColor[0].quantity,
    selectAisle: capitalizeFirstLetter(selectedColor[0].selectAisle),
    selectBin: capitalizeFirstLetter(selectedColor[0]?.selectBin),
    aisle: selectedColor[0].aisle,
    bin: selectedColor[0]?.bin,
    sku: selectedColor[0]?.sku,
    barcode: barcode
  };

  const updateFormState = (ProductDetails: any, setFormState: any) => {
    setFormState((prevFormState: any) => {
      const updatedFormState = { ...prevFormState };

      for (const key in prevFormState) {
        if (
          ProductDetails[key as keyof typeof ProductDetails] !== undefined &&
          ProductDetails[key as keyof typeof ProductDetails] !== prevFormState[key]?.value
        ) {
          updatedFormState[key] = {
            ...prevFormState[key],
            value: ProductDetails[key as keyof typeof ProductDetails]
          };
        }
      }

      return updatedFormState;
    });
  };

  useEffect(() => {
    if (ProductDetails) {
      updateFormState(ProductDetails, setFormState);
    }
  }, []);

  const handleRemoveVariant = (index: number, revert: boolean) => {
    const updatedVariants = combinations.map((variant: any, idx: number) =>
      idx === index ? { ...variant, removed: !revert } : variant
    );
    setCombinations?.(updatedVariants);
  };

  const handleArchiveVariant = (index: number, revert: boolean) => {
    const GetMatched = (variant: any) => {
      let match = product?.variants?.nodes?.filter((combination: any) => combination?.optionValues?.nodes?.[0]?.label);
      const Details = match?.filter(
        (det: any) =>
          variant.colorLabel && variant?.sizeLabel ? det?.optionValues?.nodes?.[0]?.label === variant.colorLabel &&
          det?.optionValues?.nodes?.[1]?.label === variant?.sizeLabel
          : variant.colorLabel ? det?.optionValues?.nodes?.[0]?.label === variant.colorLabel :
          variant?.sizeLabel ? det?.optionValues?.nodes?.[0]?.label === variant.sizeLabel :[]
      );
      return Details?.[0];
    };
    const updatedVariants = combinations.map((variant: any, idx: number) => {
      if (idx === index) {
        const archived = !revert;
        const matchedVariant = GetMatched(variant);
        if (matchedVariant) {
          archiveProductVariant({
            status: !revert,
            variantId: matchedVariant?.id
          }).then(() => {
            if(!revert){
            setOpenSnackbar({
              open: true,
              description: 'Product variant archived',
              severity: 'success'
            });
          }
          });
          return {
            ...variant,
            archived
          };
        }
      }
      return variant;
    });
    setCombinations?.(updatedVariants);
  };

  const handleInputChange = (fieldName: keyof typeof formState, event: any) => {
    let value = event.target.value;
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

    const updatedCombination = {
      ...selectedColor[0],
      [fieldName]: value
    };
    const updatedCombinations = combinations.map((combo: any) =>
      combo.index === selectedColor[0].index ? updatedCombination : combo
    );
    setCombinations?.(updatedCombinations);
  };
  const maxFileSize = 50 * 1024 * 1024;
  const supportedFormats = ['image/png', 'image/jpeg'];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if ((file && file.size > maxFileSize) || (file && !supportedFormats.includes(file.type))) {
      const message = file.size > maxFileSize ? 'File Size exceeds 50 MB' : 'File format is not supported';
      setOpenSnackbar({
        open: true,
        description: message
      });
    } else {
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          let value = newImage;
          let error = '';
          const { required, regex, errorMessage } = formState.images;
          if (required && !value.trim()) {
            error = `Image is required.`;
          }
          setFormState((prevState: any) => ({
            ...prevState,
            images: {
              value: { src: newImage, file },
              error
            }
          }));
          const updatedCombination = {
            ...selectedColor[0],
            images: { src: newImage, file }
          };
          const updatedCombinations = combinations.map((combo: any) =>
            combo.index === selectedColor[0].index ? updatedCombination : combo
          );
          setCombinations?.(updatedCombinations);
          setIsCropperOpen(true);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const uploadFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleCropComplete = (croppedImage: Blob, index: number, croppedAreaPixels: any) => {
    const croppedImageUrl = URL.createObjectURL(croppedImage);
    const file = formState?.images?.value?.file;
    const img = new Image();
    img.src = croppedImageUrl;
    img.onload = () => {
      const croppedImageInfo = {
        __typename: 'UploadImage',
        id: uuid(),
        order: index,
        uploading: false,
        error: false,
        type: 'new',
        image: {
          croppedSrc: croppedImageUrl,
          file: file,
          height: croppedAreaPixels.height,
          width: croppedAreaPixels.width,
          focusRegion: {
            x: croppedAreaPixels.x,
            y: croppedAreaPixels.y,
            width: croppedAreaPixels.width,
            height: croppedAreaPixels.height
          }
        }
      };
      setFormState((prevState: any) => ({
        ...prevState,
        croppedimages: {
          value: croppedImageInfo
        }
      }));
      const updatedCombination = {
        ...selectedColor[0],
        croppedimages: croppedImageInfo
      };
      const updatedCombinations = combinations.map((combo: any) =>
        combo.index === selectedColor[0].index ? updatedCombination : combo
      );
      setCombinations?.(updatedCombinations);
      setIsCropperOpen(false);
    };
  };
  const Addons: any = combinations?.filter(
    (obj2: any) =>
      !getCombinations?.some((obj1: any) => obj1.colorLabel === obj2.colorLabel && obj1.sizeLabel === obj2.sizeLabel)
  );

  const NewlyAdded = Addons?.filter(
    (x: any) => x.colorLabel === selectedColor?.[0]?.colorLabel && x.sizeLabel === selectedColor?.[0]?.sizeLabel
  );

  return (
    <Container>
      <Header isExpanded={isExpanded} isRemoved={isRemoved || isArchived}>
        {isRemoved || isArchived ? (
          <></>
        ) : selectedColor?.[0].images?.src || selectedColor?.[0]?.croppedimages?.image.croppedSrc ? (
          <ImageContainer>
            <PreviewImage src={selectedColor?.[0]?.croppedimages?.image.croppedSrc} alt="preview image" />
          </ImageContainer>
        ) : (
          <Box
            sx={{ border: `1px dashed ${colors.gray500}`, borderRadius: '8px', background: 'white' }}
            onClick={uploadFile}
          >
            <IconButton>
              <Takephoto />
            </IconButton>
            <FileInput type="file" ref={fileInputRef} onChange={handleFileChange} />
          </Box>
        )}
        <Box sx={{ display: 'flex', width: '70%' }}>
          {selectedColor[0]?.colorValue && (
            <Circle fillColor={selectedColor.length > 0 ? selectedColor[0]?.colorValue : colors.white} />
          )}
          <Paragraph size="sm">
            {selectedColor[0]?.colorLabel || ''}
            {selectedColor[0]?.sizeLabel && selectedColor[0]?.colorValue
              ? ` / ${selectedColor[0].sizeLabel}`
              : selectedColor[0]?.sizeLabel
              ? selectedColor[0].sizeLabel
              : ''}
          </Paragraph>
          {isRemoved && (
            <Paragraph size="sm" color={colorTokens.iconAlert} marginLeft={'4px'}>
              - Removed
            </Paragraph>
          )}
          {isArchived && (
            <Paragraph size="sm" color={colorTokens.iconAlert} marginLeft={'4px'}>
              - Archived
            </Paragraph>
          )}
        </Box>
        {isRemoved ? (
          <IconButton onClick={() => handleRemoveVariant(selectedColor[0]?.index, true)}>
            <AddIcon style={iconStyle} />
          </IconButton>
        ) : isArchived ? (
          <IconButton onClick={() => handleArchiveVariant(selectedColor[0]?.index , true)}>
            <AddIcon style={iconStyle} />
          </IconButton>
        ) : (
          <IconButton onClick={onToggleExpand}>
            {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        )}
      </Header>
      {isExpanded && (
        <>
          <PriceContainer>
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
                  size="small"
                  borderColor={colors.gray500}
                  value={
                    DollarsFocused.price
                      ? `$${selectedColor?.[0]?.price?.replace('$', '')}`
                      : selectedColor?.[0]?.price
                      ? `$${selectedColor?.[0]?.price.replace('$', '')}`
                      : ''
                  }
                  onChange={(e) => handleInputChange('price', e)}
                  error={!!formState.price.error}
                  helperText={formState.price.error}
                  onFocus={() => setDollarsFocused({ price: true })}
                  onBlur={() => setDollarsFocused({ price: false })}
                />
              </Box>
              <Box flex="0 0 32.666%">
                <Input
                  id="MSRP (Retail Price)"
                  label="MSRP"
                  name="MSRP"
                  margin="0px"
                  type="text"
                  size="small"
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
                      ? `$${((selectedColor?.[0].MSRP as string) || '').replace('$', '')}`
                      : selectedColor?.[0].MSRP
                      ? `$${((selectedColor?.[0].MSRP as string) || '').replace('$', '')}`
                      : ''
                  }
                  onFocus={() => setDollarsFocused({ msrp: true })}
                  onBlur={() => setDollarsFocused({ msrp: false })}
                  shrinkLabel={true}
                  error={
                    !!formState.MSRP.error ||
                    (formState.MSRP.value &&
                    formState.price.value &&
                    parseFloat(formState.MSRP.value.replace(/[^0-9.]/g, '')) <
                      parseFloat(formState.price.value.replace(/[^0-9.]/g, ''))
                      ? true
                      : false)
                  }
                  helperText={
                    formState.MSRP.error ||
                    (formState.MSRP.value &&
                    formState.price.value &&
                    parseFloat(formState.MSRP.value.replace(/[^0-9.]/g, '')) <
                      parseFloat(formState.price.value.replace(/[^0-9.]/g, ''))
                      ? 'MSRP cannot be less than price'
                      : '')
                  }
                  onChange={(e) => handleInputChange('MSRP', e)}
                />
              </Box>
              <Box flex="0 0 32.666%">
                <Input
                  id="Cost"
                  label="Cost"
                  name="Cost"
                  type="text"
                  margin="0px"
                  size="small"
                  placeholder="$0.00"
                  shrinkLabel={true}
                  value={
                    DollarsFocused.cost
                      ? `$${(selectedColor?.[0]?.cost ?? '').toString().replace('$', '')}`
                      : selectedColor?.[0]?.cost
                      ? `$${(selectedColor?.[0]?.cost ?? '').toString().replace('$', '')}`
                      : ''
                  }
                  error={!!formState.cost.error}
                  helperText={formState.cost.error}
                  onFocus={() => setDollarsFocused({ cost: true })}
                  onBlur={() => setDollarsFocused({ cost: false })}
                  onChange={(e) => handleInputChange('cost', e)}
                />
              </Box>
            </Box>
          </PriceContainer>

          <WeightQuantityContainer>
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
                  size="small"
                  borderColor={colors.gray500}
                  value={selectedColor?.[0]?.weight}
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
                      size="small"
                      margin="0px 0px 0px 0px"
                      value={
                        reverseUnitMapping[selectedColor?.[0].unit || WeightUnit.OUNCES] || selectedColor?.[0].unit
                      }
                      error={!!formState.unit.error}
                      helperText={formState.unit.error}
                      onChange={(e) => handleInputChange('unit', e)}
                    />
                  }
                  error={!!formState.weight.error}
                  helperText={formState.weight.error}
                  onChange={(e) => handleInputChange('weight', e)}
                />
              </Box>
              <Box flex="0 0 49%">
                <Input
                  id="Quantity"
                  required
                  ProductFieldRequired={true}
                  name="Quantity"
                  borderColor={colors.gray500}
                  placeholder="0"
                  label="Quantity in Stock"
                  value={selectedColor?.[0]?.quantity}
                  size="small"
                  onChange={(e) => {
                    const value = e.target.value;
                    handleInputChange('quantity', e);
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
          </WeightQuantityContainer>

          <SelectContainer>
            <Box display={'flex'} gap={'8px'}>
              <Box flex="0 0 49%">
                <Input
                  id="Select"
                  name="Select"
                  label="Select"
                  placeholder="1234"
                  margin="0px"
                  size="small"
                  borderColor={colors.gray500}
                  value={selectedColor?.[0].aisle}
                  primaryInput={
                    <PrimaryInputs
                      id="Select"
                      required
                      name="Select"
                      select={true}
                      options={ProductTypes}
                      margin="0px 0px 0px -14px"
                      size="small"
                      disabledValue={
                        capitalizeFirstLetter(selectedColor?.[0].selectBin) !== 'Other'
                          ? capitalizeFirstLetter(selectedColor?.[0].selectBin)
                          : null
                      }
                      value={capitalizeFirstLetter(selectedColor?.[0].selectAisle) || ProductTypes[0]}
                      error={!!formState.selectAisle.error}
                      helperText={formState.selectAisle.error}
                      onChange={(e) => handleInputChange('selectAisle', e)}
                    />
                  }
                  error={!!formState.aisle.error}
                  helperText={formState.aisle.error}
                  onChange={(e) => handleInputChange('aisle', e)}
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
                  value={selectedColor?.[0].bin}
                  size="small"
                  primaryInput={
                    <PrimaryInputs
                      id="Select"
                      required
                      name="Select"
                      select={true}
                      options={ProductTypes}
                      margin="0px 0px 0px -14px"
                      disabledValue={
                        capitalizeFirstLetter(selectedColor?.[0].selectAisle) !== 'Other'
                          ? capitalizeFirstLetter(selectedColor?.[0].selectAisle)
                          : null
                      }
                      value={capitalizeFirstLetter(selectedColor?.[0].selectBin) || ProductTypes[1]}
                      error={!!formState.selectBin.error}
                      helperText={formState.selectBin.error}
                      size="small"
                      onChange={(e) => handleInputChange('selectBin', e)}
                    />
                  }
                  error={!!formState.bin.error}
                  helperText={formState.bin.error}
                  onChange={(e) => handleInputChange('bin', e)}
                />
              </Box>
            </Box>
          </SelectContainer>

          <BarcodeSkuContainer>
            <Input
              id="Barcode"
              label="Barcode"
              name="Barcode"
              margin="0px"
              size="small"
              borderColor={colors.gray500}
              value={formState.barcode.value}
              error={!!formState.barcode.error}
              helperText={formState.barcode.error}
              onChange={(e) => handleInputChange('barcode', e)}
              endIcon={<ScanItem />}
            />
          </BarcodeSkuContainer>
          <Paragraph
            size="xs"
            paddingLeft={'32px'}
            paddingRight={'32px'}
            textAlign={'start'}
            color={colorTokens.textSubtle}
            paddingBottom={'8px'}
          >
            Barcodes are auto-generated but can be replaced by scanning or manual entering a barcode
          </Paragraph>
          <BarcodeSkuContainer>
            <Input
              id="SKU (Stock Keeping Unit)"
              label="SKU (Stock Keeping Unit)"
              name="SKU"
              type="number"
              margin="0px"
              size="small"
              borderColor={colors.gray500}
              value={selectedColor?.[0].sku}
              error={!!formState.sku.error}
              helperText={formState.sku.error}
              onChange={(e) => handleInputChange('sku', e)}
            />
          </BarcodeSkuContainer>

          <Footer>
            {!editmode || (editmode && NewlyAdded?.length > 0) ? (
              <OutlinedButton
                color={colorTokens.iconAlert}
                size={'small'}
                onClick={() => handleRemoveVariant(selectedColor[0]?.index, false)}
                borderColor={colorTokens.iconAlert}
              >
                <Box display={'flex'} gap={'4px'} alignItems={'center'}>
                  <BinIcon /> Remove{' '}
                </Box>
              </OutlinedButton>
            ) : (
              <OutlinedButton
                color={colorTokens.textDefault}
                size={'small'}
                onClick={() => handleArchiveVariant(selectedColor[0]?.index, false)}
                borderColor={colorTokens.borderDefault}
              >
                <Box display={'flex'} gap={'4px'} alignItems={'center'}>
                  <ArchiveIcon /> Archive{' '}
                </Box>
              </OutlinedButton>
            )}
            {/* <CustomButton label="Generate Barcode" variant="outlined" color={colors.purple500} />
            <CustomButton label="Archive" startIcon={<Inventory2OutlinedIcon />} variant="outlined" /> */}
          </Footer>
        </>
      )}
      {openSnackbar.open && (
        <SnackbarComponent
          margin="70px 16px 0px 16px"
          open={openSnackbar.open}
          autoHideDuration={6000}
          severity={openSnackbar?.severity || 'error'}
          onClose={() => {
            setOpenSnackbar(defaultSnackbarStatus);
          }}
          description={openSnackbar.description}
        />
      )}
      {isCropperOpen && (
        <ImageCropper
          image={formState?.images?.value?.src}
          onCropComplete={(croppedImage, croppedAreaPixels) =>
            handleCropComplete(croppedImage, selectedColor?.[0]?.index, croppedAreaPixels)
          }
          setImage={(newImage: any) => {
            // setFormState((prevImages) => {
            //   const updatedImages = [...prevImages];
            //   updatedImages[index] = { ...updatedImages[index], src: newImage as string };
            //   return updatedImages;
            // });
            // setFormState((prevState:any) => ({
            //   ...prevState,
            //   images: {
            //     value:{src: newImage as string, file},
            //   }
            // }));
          }}
        />
      )}
    </Container>
  );
};

export default VariantDetails;

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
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

const InfoIcon = styled(InfoOutlinedIcon)`
  color: ${colorTokens.iconSubtle};
`;

const StrikedText = styled.span`
  text-decoration: line-through;
`;

const Container = styled(Box)<{ isRemoved?: boolean }>`
  ${({ isRemoved }) => `
   border: 1px solid ${isRemoved ? colorTokens.borderDefault : colors.gray500};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  `}
`;

const FileInput = styled('input')`
  display: none;
`;

const Header = styled(Box)<{ isExpanded: boolean; isRemoved?: boolean }>`
  ${({ isExpanded, isRemoved }) => `
    display: flex;
    align-items: center;
    gap: 8px;
    justify-content: space-between;
    padding: 8px 0px 8px 16px;
    background-color: ${isRemoved ? colors.gray10 : colors.gray100};
    border-radius: ${isExpanded ? '8px 8px 0px 0px' : '8px'};
  `}
`;

const PriceContainer = styled(Box)`
  display: flex;
  gap: 16px;
  padding: 16px 16px 16px 16px;
`;

const WeightQuantityContainer = styled(Box)`
  display: flex;
  gap: 16px;
  padding: 8px 16px 0px 16px;
`;

const SelectContainer = styled(Box)`
  display: flex;
  gap: 16px;
  padding: 8px 16px;
`;

const BarcodeSkuContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 16px;
`;

const Footer = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 16px 16px;
`;

const Circle = styled(Box)<CircleProps>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #d4d7e8;
  margin-right: 4px;
  background-color: ${({ fillColor = '#FFFFFF' }) => fillColor};
`;

const ImageContainer = styled(Box)`
  max-width: 56px;
  max-height: 136px;
  position: relative;
`;

const PreviewImage = styled('img')`
  max-width: 56px;
  max-height: 136px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22);
`;
