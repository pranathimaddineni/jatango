import CheckIcon from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { useShopBySlug, useaddVariantToCartPOS } from '../../api';
import ShoppingCart from '../../img/cart-icon.svg';
import { useFilterShopProducts } from '../../lib';
import { colors } from '../../theme/colors';
import CustomCard from '../cards/Card';
import NoProducts from './NoProducts';
import ProgressSpinner from '../ProgressSpinner';
import AlertSnackBar from '../Alert/Alert';

interface SearchProductListProps {
  searchValue: string;
  cartItems: any[];
  refetch?: () => void;
}

const SearchProductList: FC<SearchProductListProps> = ({ searchValue, cartItems, refetch }) => {
  const { query } = useRouter();
  const { shop } = useShopBySlug(query?.shopSlug as string);
  const shopId = shop?.id as string;
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [addVariantToCartPOS, { cartItem, errors, loading: addToCartLoading }] = useaddVariantToCartPOS();

  const [activeProduct, setActiveProduct] = useState<string>('');
  const customerId = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');
  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);

  const handleSelectedCard = async (productId: string) => {
    setActiveProduct(productId);

    if (selectedCards && !selectedCards?.includes(productId) && !addToCartLoading) {
      await addVariantToCartPOS({
        variantId: productId,
        quantity: 1,
        customerId: customerId || ''
      }).then(() => {
        if (refetch) {
          refetch();
        }
      });
      setSelectedCards([...selectedCards, productId]);
    }
  };

  useEffect(() => {
    if (cartItems) {
      setSelectedCards(cartItems?.flatMap((prod) => prod.variant.product.defaultVariantId));
    }
  }, [cartItems]);

  useEffect(() => {
    if (errors && errors?.[0]?.message) {
      setOpenSnackbar(true);
    }
  }, [errors]);

  const { loading, products, search } = useFilterShopProducts(shopId, {
    queryParam: 'productname',
    debounceDuration: 500
  });

  useEffect(() => {
    search(searchValue);
  }, [searchValue]);

  useEffect(() => {
    if (cartItem && cartItem.cartId) {
      localStorage.setItem('cartId', cartItem.cartId);
    }
  }, [cartItem?.cartId]);

  return (
    <>
      {loading ? (
        <Box display={'flex'} justifyContent={'center'}>
          <ProgressSpinner />
        </Box>
      ) : products && products.length > 0 ? (
        <Grid container width="100%" rowGap={1}>
          {products.map((product, index) => (
            <Grid item xs={12}>
              <CustomCard
                key={index}
                disabled={product?.quantity?.available === 0}
                selected={selectedCards && selectedCards?.includes(product?.defaultVariantId || '')}
                onClick={() => handleSelectedCard(product?.defaultVariantId || '')}
                children={
                  <>
                    <Box display={'flex'} justifyContent={'space-between'}>
                      <Box display={'flex'}>
                        <img src={product.defaultImage?.croppedSrc || ''} height={'100px'} width={'100px'} />
                        <Box marginLeft={'20px'} marginTop={'7px'}>
                          <Typography variant="h5" fontWeight={'600'}>
                            {product.name}
                          </Typography>
                          <Typography variant="h6" fontWeight={'600'}>
                            ${product.productPrices.maxPrice}
                          </Typography>
                          <Typography color={product.quantity.available > 0 ? 'inherit' : colors.red600}>
                            {product.quantity.available} in Stock
                          </Typography>
                        </Box>
                      </Box>
                      <AddtoCartAction marginTop={'35px'}>
                        {addToCartLoading && activeProduct === product?.defaultVariantId ? (
                          <ProgressSpinner size="2rem" />
                        ) : product?.defaultVariantId && selectedCards?.includes(product?.defaultVariantId) ? (
                          <CheckIcon fontSize="large" className="purple-icon" />
                        ) : product.quantity.available > 0 ? (
                          <ShoppingCart />
                        ) : (
                          ''
                        )}
                      </AddtoCartAction>
                    </Box>
                  </>
                }
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <NoProducts description="Try searching by a different term" />
      )}
      {errors && (
        <AlertSnackBar
          open={openSnackbar}
          autoHideDuration={6000}
          vertical="top"
          horizontal="center"
          severity={'error'}
          onClose={() => {
            setOpenSnackbar(false);
          }}
          description={errors?.[0]?.message}
        />
      )}
    </>
  );
};

export default SearchProductList;

const AddtoCartAction = styled(Box)`
  .purple-icon {
    color: ${colors.purple500};
  }
`;
