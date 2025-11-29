import { AlertColor, Box, Grid, Skeleton, Stack, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useEffect, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Input from '../../componentsV2/inputs/Input';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { colors } from '../../theme/colors';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import {
  useUpdateShopCategories,
  useShopBySlug,
  ShopSellerType,
  useAllShoppingCategories,
  useAddOrUpdateUserShoppingCategories
} from '../../api';
import ProgressSpinner from '../ProgressSpinner';
import { Icon } from '../../theme/text-variants';
import CategoryCard from '../../componentsV2/cards/CategoryCard';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';

interface SearchCategoriesProps {
  variant: 'shopping' | 'selling';
}

const SearchCategories: FC<SearchCategoriesProps> = ({ variant }) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();

  let categories: any[];
  let categoriesLoading;

  //if (variant === 'shopping') {
  const { shoppingCategories, loading } = useAllShoppingCategories();
  categories = shoppingCategories!;
  categoriesLoading = loading;
  // } else {
  //   const { sellercategories, loading } = useSellerCategories();
  //   categories = sellercategories as Category[];
  //   categoriesLoading = loading;
  // }
  const { shop } = useShopBySlug(query.shopSlug as string);

  const activesellerCategories = shoppingCategories
    ? shop?.shopShoppingCategories?.nodes
        ?.map((item) => item?.shoppingCategory?.id)
        .filter((id): id is string => id !== undefined && shoppingCategories.some((cat) => cat.id === id))
    : [];
  const [updateShopCategories, { error: updateShopCategoriesError }] = useUpdateShopCategories();
  const [addOrUpdateUserShoppingCategories, { error: updateUserCategoriesError }] =
    useAddOrUpdateUserShoppingCategories();

  const [activeCategoryIds, setActiveCategoryIds] = useState<string[]>(
    (query?.selectedCategories as string)?.split('+') || activesellerCategories
  );

  const [loader, setLoader] = useState(false);
  const [searchResult, setSearchResult] = useState<any[] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });

  const handleContinue = async () => {
    setLoader(true);

    if (variant === 'selling') {
      if (query.shopSlug && shop && activeCategoryIds.length !== 0) {
        updateShopCategories({
          shopId: shop?.id,
          categoryIds: activeCategoryIds
        }).then(() => {
          if (shop?.shopType === ShopSellerType.AFFILIATE) {
            push(`/${query.shopSlug}/sellerprofile/subcategories`);
          } else {
            push(`/${query.shopSlug}/sellerprofile/revenue`);
          }
        });
      } else {
        push(`/${query.shopSlug}/sellerprofile/revenue`);
      }
    } else {
      try {
        const res = await addOrUpdateUserShoppingCategories({
          shoppingCategoryIds: activeCategoryIds,
          isSeller: false
        });

        if (res.userShoppingCategory) {
          push({
            pathname: `/signup/shopping-sub-categories`,
            query: {
              selectedCategories: activeCategoryIds.join('+'),
              user: query.user === 's' ? 's' : 'b'
            }
          });
        }
      } catch (error) {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: 'Something went wrong. Please try again.'
        });
      }
    }
  };

  useEffect(() => {
    if (categories && shop?.shopCategories?.nodes && shop.shopCategories.nodes.length > 0) {
      const validCategoryIds = shop.shopCategories.nodes
        .map((item) => item?.category?.id)
        .filter((id): id is string => id !== undefined && categories.some((cat) => cat.id === id));

      setActiveCategoryIds(validCategoryIds);
    }
  }, [shop?.shopCategories?.nodes, categories]);

  const isSelected = (id: string): boolean => {
    return activeCategoryIds?.includes(id);
  };

  const findCategoryByName = (searchString: string) => {
    const results =
      categories?.filter((category) => category.name.toLowerCase().includes(searchString.toLowerCase())) || [];

    setSearchResult(results);
  };

  const handleSearchChange = (value: string) => {
    if (value.length === 0) {
      setSearchResult(null);
    } else {
      setSearchTerm(value);
      findCategoryByName(value);
    }
  };

  const handleCategoryClick = (id: string) => {
    setActiveCategoryIds((prevState) => {
      if (prevState.includes(id)) {
        return prevState.filter((categoryId) => categoryId !== id);
      } else {
        return [...prevState, id];
      }
    });
  };

  useEffect(() => {
    if (updateShopCategoriesError || updateShopCategoriesError) {
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: updateShopCategoriesError.message ?? updateShopCategoriesError.message
      });
    }
  }, [updateShopCategoriesError, updateUserCategoriesError]);

  return (
    <ThemeProvider theme={theme}>
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={openSnackbar.open}
        autoHideDuration={6000}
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
      <Stack gap="24px">
        <Box>
          <Heading size="lg" color={colorTokens.textPrimary}>
            {variant === 'selling' ? 'Product Categories' : 'Shopping Categories'}
          </Heading>
          <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
            {variant === 'selling'
              ? 'What are you most interested in selling? Select all that apply.'
              : 'What categories do you like to shop? Select all that apply. Select at least one category.'}
          </Paragraph>
        </Box>
        {!categories ? (
          <ProgressSpinner size="3rem" />
        ) : (
          <>
            <Stack gap="16px">
              <Input
                margin="0"
                placeholder="Categories"
                label="Search"
                shrinkLabel
                startIcon={<SearchIcon />}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {categoriesLoading ? (
                <Grid container spacing="16px">
                  {Array.from({ length: 12 }, (_, index) => (
                    <Grid item xs={6} key={index}>
                      <Skeleton variant="rounded" height="141px" animation="wave" />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Grid container spacing="16px" mb="96px">
                  {searchResult?.length === 0 ? (
                    <Box p="8px 24px">
                      <Paragraph size="sm">{`No results found for: "${searchTerm}"`}</Paragraph>
                    </Box>
                  ) : (
                    (searchResult && searchResult?.length > 0 ? searchResult : categories).map((category, index) => (
                      <Grid item xs={6} key={index}>
                        <CategoryCard
                          imageUrl={category.imageUrl ?? ''}
                          selected={isSelected(category.id)}
                          onClick={() => handleCategoryClick(category.id)}
                        >
                          <Stack
                            height="141px"
                            justifyContent={isSelected(category.id) ? 'center' : 'flex-end'}
                            alignItems={isSelected(category.id) ? 'center' : 'flex-start'}
                            boxSizing="border-box"
                            padding="8px"
                          >
                            <Icon
                              size="md"
                              fontWeight="bold"
                              color={colors.white}
                              shadow="1px 1px #000"
                              textAlign={isSelected(category.id) ? 'center' : 'left'}
                            >
                              {category.name}
                            </Icon>
                          </Stack>
                        </CategoryCard>
                      </Grid>
                    ))
                  )}
                </Grid>
              )}
            </Stack>
            <ButtonContainer
              position={'fixed'}
              bottom={'0px'}
              width={'430px'}
              display={'flex'}
              justifyContent={'center'}
              marginBottom={'24px'}
            >
              {activeCategoryIds.length > 0 && (
                <ContainedButton
                  fullWidth
                  loading={loader}
                  size="large"
                  BorderRadius="28px"
                  onClick={() => {
                    handleContinue();
                  }}
                >
                  Continue
                </ContainedButton>
              )}
            </ButtonContainer>
          </>
        )}
      </Stack>
    </ThemeProvider>
  );
};
export default SearchCategories;

const SearchIcon = styled(SearchOutlinedIcon)(() => ({
  fill: colors.black
}));

const ButtonContainer = styled(Box)(() => ({
  position: 'fixed',
  bottom: '0px',
  width: '430px',
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '24px',

  ['@media (max-width: 500px)']: {
    width: '88%'
  }
}));
