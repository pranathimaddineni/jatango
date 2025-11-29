import { AlertColor, Box, Checkbox, Grid, Stack, styled } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { Heading, Overline, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { useAddOrUpdateUserShoppingSubcategories, useShoppingSubcategoriesByIds } from '../../api';
import { useRouter } from 'next/router';
import ProgressSpinner from '../ProgressSpinner';
import { colors } from '../../theme/colors';
import FilterChip from '../../componentsV2/chips/FilterChip';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';

const ShoppingSubCategories = () => {
  const [selectAllChecked, setSelectAllChecked] = useState<any>({});
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
  const [btnLoading, setBtnLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });

  const { push, query } = useRouter();
  const [addOrUpdateUserShoppingSubcategories, { loading: updateLoading, error: updateError }] =
    useAddOrUpdateUserShoppingSubcategories();

  const activeCategories = (query?.selectedCategories as string)?.split('+');

  const { shoppingSubCategories, loading, error: fetchError } = useShoppingSubcategoriesByIds(activeCategories ?? []);

  function groupSubcategoriesByCategory(data: any) {
    const groupedData: any = {};

    data?.forEach((subcategory: any) => {
      const categoryId = subcategory.shoppingCategory.id;
      const categoryName = subcategory.shoppingCategory.name;

      // If the category doesn't exist in the result object, add it
      if (!groupedData[categoryId]) {
        groupedData[categoryId] = {
          id: categoryId,
          name: categoryName,
          subcategories: []
        };
      }

      // Push the subcategory to the relevant category
      groupedData[categoryId].subcategories.push({
        id: subcategory.id,
        name: subcategory.name
      });
    });

    // Convert the object into an array of objects
    return Object.values(groupedData);
  }

  const groupedData = groupSubcategoriesByCategory(shoppingSubCategories);

  const isSelected = (id: string): boolean => {
    return selectedSubCategories?.includes(id);
  };

  const isAllSelected = (a: string[], b: string[]) => {
    return a.every((item: any) => b.includes(item.id));
  };


  const onSubCategorySelect = async (id: string, categoryName: string) => {
    if (isSelected(id)) {
      setSelectedSubCategories((prev) => prev.filter((item) => item !== id));
      setSelectAllChecked((prev: any) => {
        return {
          ...prev,
          [categoryName]: false
        };
      });
    } else {
      setSelectedSubCategories((prev) => [...prev, id]);
    }

    return selectedSubCategories;
  };

  const onSelectAll = (idArray: string[], checked: boolean) => {
    if (checked) {
      setSelectedSubCategories((prev) => prev.filter((item) => !idArray.includes(item)));
    } else {
      let updatedSelectedSubCategoriesArray: string[] = [...selectedSubCategories];

      idArray?.forEach((item) => {
        if (!selectedSubCategories.includes(item)) {
          updatedSelectedSubCategoriesArray.push(item);
        }
      });

      setSelectedSubCategories(updatedSelectedSubCategoriesArray);
    }
  };

  const handleContinue = async () => {
    setBtnLoading(true);
    if (selectedSubCategories.length > 0) {
      try {
        const res = await addOrUpdateUserShoppingSubcategories({
          shoppingSubcategoryIds: selectedSubCategories
        });

        if (res.userShoppingSubcategory) {
          setBtnLoading(false);
          push(query?.user === 's' ? `/shopdetails` : '/');
        }
      } catch (error) {
        setOpenSnackbar({
          open: true,
          severity: 'error',
          description: 'Something went wrong. Please try again.'
        });
      }
    } else {
      // Because sub-categories are optional
      push(query?.user === 's' ? `/shopdetails` : '/');
    }
  };

  useEffect(() => {
    if (updateError || fetchError) {
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: (updateError?.message as string) ?? (fetchError?.message as string)
      });
    }
  }, [updateError, fetchError]);

  useEffect(() => {
    // This checks the select all checkbox if all sub-categories are selected
    groupedData.map((cat: any) => {
      if (isAllSelected(cat.subcategories, selectedSubCategories)) {
        setSelectAllChecked((prev: any) => {
          return {
            ...prev,
            [cat.name]: true
          };
        });
      }
    });
  }, [selectedSubCategories]);

  return (
    <Stack gap="24px" pb="24px">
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
      <Stack>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Sub-Categories
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Select all that apply from the sub-categories below to give us more information.
        </Paragraph>
      </Stack>
      {loading ? (
        <Box marginTop={'16px'} marginBottom={'16px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <Stack gap="24px">
          {groupedData?.map((category: any, index) => (
            <Stack key={index}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Overline size="md" color={colorTokens.textDefault}>
                  {category.name.toUpperCase()}
                </Overline>
                <Box display="flex" alignItems="center" justifyContent={'left'}>
                  <StyledCheckbox
                    checked={selectAllChecked[category.name] ? true : false} //Have to do this otherwise checked state is undefined on first render which means it's state cannot be controlled properly
                    onChange={() => {
                      const idArray = category?.subcategories?.map((item: any) => item.id);
                      setSelectAllChecked((prev: any) => {
                        return {
                          ...prev,
                          [category.name]: selectAllChecked[category.name] ? !selectAllChecked : true
                        };
                      });
                      onSelectAll(idArray, selectAllChecked[category.name]);
                    }}
                  />
                  <Paragraph size="sm">Select all</Paragraph>
                </Box>
              </Stack>
              <Grid container gap="8px">
                {category?.subcategories?.map(({ name, id }: any, index: number) => (
                  <FilterChip
                    active={isSelected(id)}
                    key={index}
                    label={name}
                    handleClick={() => {
                      onSubCategorySelect(id, category.name);
                    }}
                  />
                ))}
              </Grid>
            </Stack>
          ))}
        </Stack>
      )}
      <ContainedButton size="large" onClick={handleContinue} loading={updateLoading}>
        Continue
      </ContainedButton>
    </Stack>
  );
};

export default ShoppingSubCategories;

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
