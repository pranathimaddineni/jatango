import { Box } from '@mui/material';
import React, { FC, Fragment } from 'react';
import Input from '../../componentsV2/inputs/Input';
import { Overline, Paragraph } from '../../theme/text-variants';
import { StyledCheckbox } from '../Checkbox/ParentChildCheckbox';
import { colors } from '../../theme/colors';

interface TaxCategoriesProps {
  setSearchQuery: (query: string) => void;
  taxCategoryMatch?: any;
  taxCategories: any;
  taxCategoryListRef: any;
  handleScroll: () => void;
  handleChange: (name: any, e: any) => void;
  formState: any;
}

const TaxCategories: FC<TaxCategoriesProps> = ({
  setSearchQuery,
  taxCategoryMatch,
  taxCategories,
  taxCategoryListRef,
  handleScroll,
  handleChange,
  formState
}) => {
  const handleSearch = (taxCategoryName: string) => {
    setSearchQuery(taxCategoryName);
  };
  return (
    <Box
      padding={'16px'}
      ref={taxCategoryListRef}
      sx={{
        maxHeight: '800px',
        overflowY: 'auto'
      }}
      onScroll={handleScroll}
    >
      <Input placeholder="Search tax categories" onChange={(e) => handleSearch(e.target.value)}></Input>
      {formState?.taxCategoryId?.value &&
        (() => {
          return (
            taxCategoryMatch && (
              <Box display="flex" justifyContent="flex-start" alignItems="center" paddingBottom="4px">
                <StyledCheckbox checked={true} />
                <Paragraph size="md">{taxCategoryMatch.name}</Paragraph>
              </Box>
            )
          );
        })()}

      {taxCategories?.map((item: any, index: number) => {
        return (
          <Fragment key={index}>
            {index === 0 && (
              <Box paddingY={'8px'} paddingLeft={'8px'}>
                <Overline size="sm" fontWeight={'bold'} color={colors.gray600}>
                  EXEMPTION CATEGORIES
                </Overline>
              </Box>
            )}
            <Box
              display={'flex'}
              justifyContent={'flex-start'}
              alignItems={'center'}
              paddingBottom={'4px'}
              onClick={() => handleChange('taxCategoryId', item.id)}
            >
              <StyledCheckbox checked={item?.id === formState?.taxCategoryId?.value} />
              <Paragraph size="md">{item?.name}</Paragraph>
            </Box>
          </Fragment>
        );
      })}
    </Box>
  );
};

export default TaxCategories;
