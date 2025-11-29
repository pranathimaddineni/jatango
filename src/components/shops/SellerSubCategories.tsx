import { Box, Checkbox, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, Fragment, useEffect, useMemo, useState } from 'react';
import { Heading, Overline, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import FilterChip from '../../componentsV2/chips/FilterChip';
import { useUpdateShopCategories, useShopBySlug, useAllShoppingCategories, useShoppingSubcategoriesByIds, useUpdateShopSubCategories } from '../../api';
import ProgressSpinner from '../ProgressSpinner';
import { colors } from '../../theme/colors';

interface SubCategoriesProps {
  variant: 'shopping' | 'selling';
}

const SubCategories: FC<SubCategoriesProps> = ({ variant = 'selling' }) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { shoppingCategories, loading } = useAllShoppingCategories();
  const activesellerCategories = shoppingCategories
    ? shop?.shopShoppingCategories?.nodes
        ?.map((item) => item?.shoppingCategory?.id)
        .filter((id): id is string => id !== undefined && shoppingCategories.some((cat) => cat.id === id))
    : [];

  // const { sellersubcategories } = useSellerSubCategories(
  //   activesellerCategories || (query?.selectedCategories as string)?.split('+') || []
  // );
  const { shoppingSubCategories } = useShoppingSubcategoriesByIds(activesellerCategories || (query?.selectedCategories as string)?.split('+') || []);

  const [updateShopSubCategories] = useUpdateShopSubCategories();
  const [activeCategoryIds, setActiveCategoryIds] = useState<string[]>([]);
  const [loader, setLoader] = useState(false);

  const [checkedItems, setCheckedItems] = useState<boolean[]>([]);

  const handleContinue = () => {
    setLoader(true);
    if ((variant = 'selling')) {
      if (query.shopSlug && shop && activesellerCategories) {
        updateShopSubCategories({
          shopId: shop.id,
          subcategoryIds: Array.from(new Set([...activeCategoryIds]))
        }).then(() => {
          push(`/${query.shopSlug}/sellerprofile/revenue`);
        });
      }
    } else {
      // Need API Call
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

  const handleCheckboxChange = (index: number, categories: string[]) => {
    setCheckedItems((prevState) => {
      const newCheckedItems = [...prevState];
      newCheckedItems[index] = !newCheckedItems[index];

      // Update activeCategoryIds based on checkbox state
      if (newCheckedItems[index]) {
        setActiveCategoryIds((prevState) => [...prevState, ...categories]);
      } else {
        setActiveCategoryIds((prevState) => prevState.filter((id) => !categories.includes(id)));
      }

      return newCheckedItems;
    });
  };

  useEffect(() => {
    if (shoppingSubCategories && shop?.shopShoppingCategories?.nodes && shop.shopShoppingCategories.nodes.length > 0) {
      const validCategoryIds = shop.shopShoppingCategories.nodes
        .map((item) => item?.shoppingCategory?.id)
        .filter(
          (id): id is string =>
            id !== undefined &&
          shoppingSubCategories.some((subcategory) => subcategory.id=== id)
        );

      setActiveCategoryIds(validCategoryIds);
      setCheckedItems(new Array(shoppingSubCategories.length).fill(false));
    }
  }, [shop?.shopCategories?.nodes, shoppingSubCategories]);

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'} marginBottom={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Sub-Categories
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Select all that apply from the sub-categories below to give us more information.
        </Paragraph>
        {!shoppingSubCategories ? (
          <Box marginTop={'16px'} marginBottom={'16px'}>
            <ProgressSpinner size="3rem" />
          </Box>
        ) : (
         shop?.shopShoppingCategories && shop?.shopShoppingCategories.nodes?.map((item, index) => {
            const Subcategories = shoppingSubCategories
            .filter(subcategory => subcategory.shoppingCategory?.id === item.shoppingCategory?.id)
            const subCategoryIds = Subcategories.map(subcategory => subcategory.id);
            const isChecked = checkedItems[index];

            return (
              <Fragment key={index}>
                <Box
                  display={'flex'}
                  justifyContent={'space-between'}
                  alignItems={'center'}
                  marginTop={'24px'}
                  marginBottom={'8px'}
                >
                  <Overline size="md" textAlign={'start'}>
                    {item.shoppingCategory?.name.toUpperCase()}
                  </Overline>
                  <Box display="flex" alignItems="center">
                    <StyledCheckbox checked={isChecked} onChange={() => handleCheckboxChange(index, subCategoryIds)} />
                    <Paragraph size="sm" color={colors.gray700}>
                      Select all
                    </Paragraph>
                  </Box>
                </Box>
                <Box display="flex" flexWrap="wrap" marginTop={'8px'} gap={'8px'} marginBottom={'24px'}>
                  {Subcategories.map((subcategory, _index) => (
                    <FilterChip
                      label={subcategory.name}
                      key={_index}
                      active={activeCategoryIds.includes(subcategory.id)}
                      handleClick={() => handleCategoryClick(subcategory.id)}
                    />
                  ))}
                </Box>
              </Fragment>
            );
          })
        )}
        <ContainedButton fullWidth loading={loader} size="large" onClick={handleContinue}>
          Continue
        </ContainedButton>
      </Box>
    </ThemeProvider>
  );
};

export default SubCategories;

export const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};
  padding-left: 0px;
  &.Mui-checked {
    color: ${colors.purple500};
  }
  & .MuiSvgIcon-root {
    font-size: 28px;
  }
`;
