import { useInventoryItemsByBarcodeQuery, useShopBySlug, useaddVariantToCartPOS } from '@/api';
import { useCartItemsById, useCartsByCustomer, useUpdateCartItemPos } from '@/api/carts';
import ProgressSpinner from '@/components/ProgressSpinner';
import NewOrderLayout from '@/layouts/NewOrderlayout';
import { Page } from '@/lib';
import Check from '@mui/icons-material/Check';
import Search from '@mui/icons-material/Search';
import Close from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { useRouter } from 'next/router';
import onScan from 'onscan.js';
import { useEffect, useState } from 'react';
import Fab from '../../../componentsV2/buttons/Fab';
import Add from '@mui/icons-material/Add';
import FloatingCheckoutButton from '../../../components/Buttons/FloatingCheckoutButton';
import FullScreenPopUp from '../../../components/Dialogs/BottomSheet';
import CartItemCard from '../../../components/cards/CartItemCard';
import SearchProductList from '../../../components/products/SearchProductList';
import { colors } from '../../../theme/colors';
import Input from '../../../componentsV2/inputs/Input';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
interface SnackbarStatus {
  description: string;
  open: boolean;
}

const AdminCreateOrderPage: Page = () => {
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };

  const customerFound = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');
  const mainCartId = typeof window !== 'undefined' && localStorage.getItem('cartId');
  const [addVariantToCartPOS, { cartItem, errors, loading: addToCartLoading }] = useaddVariantToCartPOS();
  const { push, query } = useRouter();
  const [open, setOpen] = useState<boolean>(false);
  const [checkoutLoading, setCheckoutLoading] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>('');
  const [scannedCode, setscannedCode] = useState<string>('');
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { cartItems: cartdata } = useCartsByCustomer(customerFound || '');
  const { cartItems, loading, refetch } = useCartItemsById(mainCartId || '');
  const [updateCartItemPos] = useUpdateCartItemPos();
  const PosCheckoutId = query.PosCheckoutId;
  const PosorderId = query.PosOrderId;

  const updateItem = (cartid: string, quantity: number) => {
    updateCartItemPos({
      cartItemId: cartid,
      customerId: customerFound || '',
      quantity: quantity
    });
  };

  const { shop } = useShopBySlug(query?.shopSlug as string);
  const shopId = shop?.id as string;

  const { data: barcodeInventoryItemResults } = useInventoryItemsByBarcodeQuery({
    variables: {
      shopId,
      barcode: scannedCode,
      first: 10
    }
  });
  const cartsForCurrentShop = cartdata.filter((cart) => cart.shopId === shop?.id);
  const cartIdByCustomer = cartsForCurrentShop[0]?.id;
  const barcodeProductResults = barcodeInventoryItemResults?.inventoryItemsByBarcode?.nodes?.map((i) => i.product);
  const fetchedVariantId = barcodeProductResults?.[0]?.defaultVariantId || '';
  const ProductQuantity = barcodeProductResults?.[0]?.quantity.available;

  const addProductToCart = async (VariantId: string) => {
    if (VariantId) {
      await addVariantToCartPOS({
        variantId: VariantId,
        quantity: 1,
        customerId: customerFound || ''
      }).then((data) => {
        if (data?.cartItem?.cartId) {
          localStorage.setItem('cartId', data?.cartItem?.cartId);
          refetch();
        }
      });
    }
  };
  useEffect(() => {
    if (typeof window !== 'undefined') {
      onScan.attachTo(document, {
        async onScan(scanned: string, _: number) {
          setscannedCode(scanned);
        },
        avgTimeByChar: 80,
        reactToKeyDown: true,
        reactToPaste: false,
        ignoreIfFocusOn: true
      });
      return () => {
        onScan.detachFrom(document);
      };
    }
  }, []);

  useEffect(() => {
    if (fetchedVariantId && typeof ProductQuantity !== 'undefined') {
      if (ProductQuantity === 0) {
        setOpenSnackbar({
          open: true,
          description: 'The Scanned Product is Currently Out of Stock'
        });
      } else {
        const itemToUpdate = cartItems.find((item) => item.variantId === fetchedVariantId);
        if (itemToUpdate) {
          updateItem(itemToUpdate.id, itemToUpdate.quantity + 1);
        } else {
          addProductToCart(fetchedVariantId);
        }
      }
      setscannedCode('');
    }
  }, [fetchedVariantId, ProductQuantity]);

  useEffect(() => {
    if (!customerFound) {
      push({
        pathname: `/${query.shopSlug}/sales`
      });
    }
    if (cartIdByCustomer) {
      localStorage.setItem('cartId', cartIdByCustomer);
      refetch();
    }
  }, [customerFound, query.shopSlug, cartIdByCustomer]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  const handleAddProduct = () => {
    setOpen(true);
  };

  const handleProductListClose = () => {
    setOpen(false);
    refetch();
  };

  useEffect(() => {
    if (query.found) {
      if (query?.found === 'true') {
        setOpenSnackbar({
          open: true,
          description: 'Customer Found'
        });
      } else if (query.found === 'false') {
        setOpenSnackbar({
          open: true,
          description: 'New Customer. A sign up link has been sent to their phone.'
        });
      }
      setTimeout(() => {
        push({
          pathname: `/${query.shopSlug}/sales/neworder`
        });
        setOpenSnackbar(defaultSnackbarStatus);
      }, 6000);
    }
  }, [query?.found]);

  const headings = ['Scan to Add product', 'OR', ' Add Manually using the "+" '];

  const cartTotal = cartItems.reduce((prev, cartItem) => {
    return prev + parseFloat(cartItem.variant?.prices?.price ?? '0') * cartItem.quantity;
  }, 0.0);

  return (
    <>
      <Box>
        <Box position="fixed" left="16px" bottom="16px" zIndex="500">
          <Fab onClick={() => handleAddProduct()}>{<Add />}</Fab>
        </Box>
        {cartItems.length > 0 ? (
          <>
            <FloatingCheckoutButton
              total={cartTotal}
              loading={checkoutLoading}
              ready={true}
              bottom="16px"
              onClick={() => {
                setCheckoutLoading(true);
                if (PosCheckoutId && PosorderId) {
                  push({
                    pathname: `/${query.shopSlug}/sales/checkout`,
                    query: {
                      PosCheckoutId: PosCheckoutId,
                      PosOrderId: PosorderId
                    }
                  });
                } else {
                  push(`/${query.shopSlug}/sales/checkout`);
                }
              }}
            />
            <CartItemsContainer maxWidth={'430px'} margin={'0 auto'}>
              {cartItems.map((item, index) => (
                <CartItemCard key={index} cartItem={{ item }} refetch={refetch} />
              ))}
            </CartItemsContainer>
          </>
        ) : (
          <CenteredHintBox>
            {loading || addToCartLoading ? (
              <ProgressSpinner />
            ) : (
              headings.map((heading, index) => (
                <Typography key={index} variant="body1" gutterBottom>
                  {heading}
                </Typography>
              ))
            )}
          </CenteredHintBox>
        )}
        <FullScreenPopUp
          title={'Product Search'}
          fullScreen
          open={open}
          rightButton={
            <StyledIconButton>
              <CheckIcon onClick={() => setOpen(false)} />
            </StyledIconButton>
          }
          onClose={() => handleProductListClose()}
          bodyColor={colors.gray100}
          contentPadding="8px 16px !important"
          fixedContent={
            <Input
              margin="0px"
              startIcon={<Search />}
              placeholder="Product Name"
              onChange={(e) => handleSearchChange(e.target.value)}
              label="Search"
              value={searchValue}
            />
          }
          children={<SearchProductList searchValue={searchValue} cartItems={cartItems} refetch={refetch} />}
        />
      </Box>
      {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity={'success'}
            onClose={() => {
              setOpenSnackbar(defaultSnackbarStatus);
            }}
            description={openSnackbar.description}
          />
        </>
      )}
    </>
  );
};

AdminCreateOrderPage.layout = (props) => {
  const { query, push } = useRouter();

  const handleCloseNewOrder = () => {
    push(`/${query.shopSlug}/sales`);
  };

  return <NewOrderLayout title="New Order" onClose={() => handleCloseNewOrder()} {...props} Icon={<Close />} />;
};

export default AdminCreateOrderPage;

const CenteredHintBox = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  text-align: center;
  color: ${colors.gray700};
`;
const CartItemsContainer = styled(Box)`
  padding: 16px 16px 0 16px;
  background-color: ${colors.gray50};
`;

const CheckIcon = styled(Check)(() => ({
  fill: colors.black
}));

const StyledIconButton = styled(ButtonBase)(() => ({
  height: '100%',
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  padding: '0 16px'
}));
