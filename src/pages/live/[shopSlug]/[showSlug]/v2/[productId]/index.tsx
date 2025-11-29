import React, { ReactNode, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { AlertColor } from '@mui/material/Alert';
import IconButton from '@/componentsV2/buttons/IconButtons/IconButton';
import {
  CartItem,
  toGidString,
  useAddVariantToCart,
  useCartItemsSubscriptions,
  useProduct,
  useShopBySlug,
  useShowBySlug,
  useUpdateCartItem,
  useViewer,
  useViewerCartItemsByShopSlug,
  useGetVariant,
  Product
} from '@/api';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0';
import { useAuth, useSplitScreen } from '../../../../../../lib';
import { Overline, Paragraph } from '@/theme/text-variants';
import { colors } from '@/theme/colors';
import { colorTokens } from '@/theme/color-tokens';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import AddToCart from '@/img/add-to-cart.svg';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
import LoadingOverlay from '../../../../../../componentsV2/loading/LoadingOverlay';
import PlaceholderImage from '@/img/placeholder_square.png';
import CardNumberCard from '../../../../../../componentsV2/cards/CardNumberCard';
import VariantOptionsSelector from '../../../../../../componentsV2/products/VariantOptionsSelector';
import SplitScreenQuantityCounter from '../../../../../../componentsV2/inputs/SplitScreenQuantityCounter';
import RoutingLoaderLayout from '../../../../../../layouts/RoutingLoaderLayout';
import ColorBox from '../../../../../../componentsV2/ColorBox';

const theme = createTheme({});

const ProductDetails = () => {
  const { query, push, pathname } = useRouter();
  const { user } = useUser();
  const { isLoggedIn } = useAuth();
  const { product, loading: productLoading } = useProduct(toGidString('Product', query.productId as string));
  const { cartItems } = useViewerCartItemsByShopSlug(query.shopSlug as string, !Boolean(user));
  const { show } = useShowBySlug(query?.shopSlug as string, query.showSlug as string, {
    skip: !Boolean(query.shopSlug && query.showSlug)
  });
  const { data: variantsData, error, loading: variantLoading } = useGetVariant(query.variantId as string);
  const [addVariantToCart, { loading }] = useAddVariantToCart();
  const [updateCartItem] = useUpdateCartItem();
  const { viewer } = useViewer();
  const { shop } = useShopBySlug(query.shopSlug as string);
  // Subscribe to updated cart items
  useCartItemsSubscriptions(
    query.shopSlug as string,
    shop?.id!,
    viewer?.id!,
    cartItems[0]?.cartId,
    !Boolean(shop) || !Boolean(viewer)
  );

  const [backButtonClicked, setBackButtonClicked] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [itemDetails, setItemDetails] = useState<{
    item: CartItem | null;
    inCart: boolean;
    quantity: number;
  }>({
    item: null,
    inCart: false,
    quantity: 0
  });
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });
  const isSplitScreen = useSplitScreen();
  const [selectedOptions, setSelectedOptions] = useState({
    color: '',
    size: ''
  });

  function getColorFromOptions(url: string, productOptions: any) {
    // Parse the URL to get the Color parameter value
    const urlParams = new URLSearchParams(new URL(url).search);
    const targetColorLabel = urlParams.get('Color'); // e.g., "Navy Blue"

    if (!targetColorLabel) {
      console.log('No Color parameter found in URL.');
      return null;
    }

    // Search in productOptions for a Color option with a matching label
    for (const option of productOptions) {
      if (option.name === 'Color' && option.optionValues) {
        const colorOption = option.optionValues.nodes.find((value: any) => value.label === targetColorLabel);

        if (colorOption) {
          // Return the color hex code if found
          return colorOption.color;
        }
      }
    }

    // If no match found
    console.log('No matching color found for label:', targetColorLabel);
    return null;
  }

  useEffect(() => {
    const hexCode = getColorFromOptions(window.location.href, productOptions);
    setSelectedOptions({
      color: hexCode,
      size: query?.Size as string
    });
  }, []);

  const productOptions = product?.options?.nodes;
  const productHasOptions = productOptions?.every((option) => option?.optionValues?.nodes?.length! > 1);

  const variantId = variantsData?.variant?.id;
  const variantPrices = variantsData?.variant?.prices;
  const variantReserved = variantsData?.variant?.quantity.reserved ?? 0;
  const variantAvailable = variantsData?.variant?.quantity.available ?? 0;

  let availableColor = colors.green700;

  if (variantAvailable <= 2) {
    availableColor = colors.red500;
  } else if (variantAvailable <= 5) {
    availableColor = colors.orange500;
  }

  const checkIfItemInCart = (variantId: string) => {
    const isInCart = cartItems.find((item) => item.variantId === variantId);
    setItemDetails((prev: any) => {
      return {
        ...prev,
        item: isInCart,
        inCart: Boolean(isInCart),
        quantity: isInCart?.quantity!
      };
    });
  };

  useEffect(() => {
    checkIfItemInCart(variantId as string);
  }, [variantsData]);

  const handleAddToCart = async (e: Event, variantId: string) => {
    e?.preventDefault();
    e?.stopPropagation();

    setAddingToCart(true);

    const { cartItem, errors } = await addVariantToCart({
      variantId: variantId,
      showId: show?.id ? toGidString('Show', show?.id as string) : undefined,
      quantity: 1
    });

    if (!errors || cartItem) {
      push(
        {
          pathname: pathname,
          query: query
        },
        undefined,
        { shallow: true }
      );
      setOpenSnackbar({
        open: true,
        severity: 'success',
        description: 'Item added to Cart!'
      });
      return cartItem;
    }

    if (errors) {
      setAddingToCart(false);
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: 'Something went wrong. Please try again'
      });
      return errors;
    }
  };

  const onQuantityChange = async (quantity: number) => {
    // if (shortGuid) {
    //   const { cartItem, errors } = await updateCartItem({
    //     cartItemId: shortGuid,
    //     // cartItemId: query.variantId as string,
    //     quantity: quantity
    //   });
    // }

    const { cartItem, errors } = await updateCartItem({
      cartItemId: itemDetails.item?.id!,
      quantity: quantity
    });

    if (errors) {
      console.warn(errors);
      return errors;
    } else {
      setItemDetails((prev: any) => {
        return {
          ...prev,
          quantity: cartItem?.quantity
        };
      });

      return cartItem;
    }
  };

  const onChange = (quantity: number) => {
    onQuantityChange(quantity);
  };

  let buttonToShow: ReactNode;

  // Function to handle navigation to options
  const goToOptions = () => {
    const params = window.location.href.split('?')[1];
    push(`/live/${query?.shopSlug}/${query?.showSlug}/v2/${query?.productId}/options?${params}`);
  };

  // Show Button Logic

  // Is Split Screen
  if (isSplitScreen) {
    // Check if Logged In
    if (isLoggedIn) {
      // Check if product has options
      if (productHasOptions) {
        // If product has options, show View Options button
        buttonToShow = (
          <ContainedButton size="medium" onClick={goToOptions}>
            View Options
          </ContainedButton>
        );
      } else {
        // If product does not have options
        // Check if the item is already in the cart
        if (itemDetails?.inCart) {
          // If Item is already in cart then show counter
          buttonToShow = (
            <Stack width="156px">
              <SplitScreenQuantityCounter
                initialQuantity={itemDetails.quantity}
                maxQuantity={variantAvailable}
                itemId={itemDetails.item?.id!}
              />
            </Stack>
          );
        } else {
          // If item is not in cart show add to cart button
          buttonToShow = (
            <ContainedButton
              disabled={loading}
              size="medium"
              startIcon={<AddToCartIcon />}
              onClick={async (e) => handleAddToCart(e, variantId as string)}
              loading={loading}
            >
              Add To Cart
            </ContainedButton>
          );
        }
      }
    } else {
      // If not logged in, prompt log in
      buttonToShow = (
        <ContainedButton disabled size="medium" startIcon={<AddToCartIcon />}>
          Log In
        </ContainedButton>
      );
    }
  } else {
    if (isLoggedIn) {
      if (itemDetails?.inCart) {
        // If Item is already in cart then show counter
        buttonToShow = (
          <Stack width="156px">
            <SplitScreenQuantityCounter
              initialQuantity={itemDetails.quantity}
              maxQuantity={variantAvailable}
              itemId={itemDetails.item?.id!}
            />
          </Stack>
        );
      } else {
        // If item is not in cart show add to cart button
        buttonToShow = (
          <ContainedButton
            disabled={loading}
            size="medium"
            startIcon={<AddToCartIcon />}
            onClick={async (e) => handleAddToCart(e, variantId as string)}
            loading={loading}
          >
            Add To Cart
          </ContainedButton>
        );
      }
    } else {
      // If not logged in, prompt log in
      buttonToShow = (
        <ContainedButton disabled size="medium" startIcon={<AddToCartIcon />}>
          Log In
        </ContainedButton>
      );
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout isSplitScreen={isSplitScreen}>
        <LoadingOverlay open={productLoading || variantLoading} loadingText="Loading Product Info..." />
        <SnackbarComponent
          margin="36px 16px 0px 16px"
          open={openSnackbar.open}
          autoHideDuration={3000}
          severity={openSnackbar.severity}
          onClose={() => {
            setOpenSnackbar({
              open: false,
              severity: 'success',
              description: ''
            });
          }}
          description={openSnackbar.description}
        />
        <Header>
          <Grid container alignItems="center" justifyContent="center">
            <Grid item xs={3}>
              <IconButton
                loading={backButtonClicked}
                size="medium"
                onClick={async () => {
                  setBackButtonClicked(true);
                  push(`/live/${query.shopSlug}/${query.showSlug}/v2`);
                }}
              >
                <Stack direction="row" gap="4px">
                  <BackIcon />
                  <Paragraph size="md" fontWeight="bold" fontFamily="Poppins" color={colorTokens.textPrimary}>
                    Back
                  </Paragraph>
                </Stack>
              </IconButton>
            </Grid>
            <Grid item xs={6} textAlign="center">
              <Paragraph size="md" fontWeight="bold">
                Product Details
              </Paragraph>
            </Grid>
            <Grid item xs={3}></Grid>
          </Grid>
        </Header>
        <>
          <Stack direction="row" alignItems="center" position="relative" gap="8px">
            <CardNumberCard number={+query.number!} />
            <ProductImage alt={product?.name} src={product?.defaultImage?.thumbnailSrc ?? PlaceholderImage.src} />
            {/* Options */}
            {productHasOptions && (
              <Stack position="absolute" bottom="8px" left="8px" direction="row" gap="4px" alignItems="center">
                <ColorBox color={selectedOptions.color} size="small" variant="variant" />
                <TextOption>
                  <Paragraph size="md" fontWeight="bold">
                    {selectedOptions.size}
                  </Paragraph>
                </TextOption>
              </Stack>
            )}
            {/* Product Details */}
            <Stack flexGrow={1}>
              <Stack spacing="4px" pr="16px">
                <Stack>
                  <Paragraph fontWeight="bold" size="md" color={colors.black}>
                    {product?.name}
                  </Paragraph>
                </Stack>

                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack>
                    <Paragraph size="xs">{product?.category?.name}</Paragraph>
                    {variantPrices?.retailPrice && (
                      <Stack direction="row">
                        <Paragraph size="2xs">List Price:</Paragraph>
                        <Paragraph size="2xs" strikeThrough>
                          ${variantPrices?.retailPrice}
                        </Paragraph>
                      </Stack>
                    )}
                  </Stack>
                  <Paragraph size="lg" fontWeight="bold">
                    ${variantPrices?.price}
                  </Paragraph>
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <Stack gap={productHasOptions ? '16px' : '0px'} padding="8px 16px">
            {/* Options */}
            {!isSplitScreen && <VariantOptionsSelector product={product as Product} productOptions={productOptions} />}

            {/* Availability and Add To Cart */}
            <Stack direction="row" justifyContent="space-between">
              <Stack direction="row" justifyContent="space-between">
                <Stack justifyContent="space-between">
                  <Paragraph size="xs" fontWeight="bold" color={availableColor}>
                    {variantAvailable !== 0 ? `${variantAvailable} Left` : 'Out of stock'}
                  </Paragraph>
                  <Paragraph size="xs" fontWeight="bold" color={colorTokens.textPrimary}>
                    {variantReserved!} Sold
                  </Paragraph>
                </Stack>
              </Stack>
              <Stack>{buttonToShow}</Stack>
            </Stack>
            {/* Description */}
            <Stack gap="2px">
              <Overline size="xs">DESCRIPTION</Overline>
              <Paragraph size="xs">{product?.description}</Paragraph>
            </Stack>
          </Stack>
        </>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default ProductDetails;

const Header = styled(Stack)(() => ({
  flexDirection: 'row',
  alignItems: 'center',
  // top: '0',
  // left: '0',
  width: '100%'
}));

const ProductImage = styled('img')(() => ({
  width: '144px',
  height: '120px',
  objectFit: 'cover'
}));

const AddToCartIcon = styled(AddToCart)(() => ({
  height: '20px',
  width: '20px'
}));

const BackIcon = styled(ArrowBackRoundedIcon)(() => ({
  fill: colorTokens.iconPrimary
}));

const TextOption = styled(Box)(() => ({
  width: '24px',
  height: '24px',
  borderRadius: '20px',
  backgroundColor: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));
