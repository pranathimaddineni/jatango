import React, { FC, useState } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { styled } from '@mui/material/styles';
import { Overline } from '../../../../theme/text-variants';
import { colorTokens } from '../../../../theme/color-tokens';
import { colors } from '../../../../theme/colors';

interface SortOption {
  sortBy: string;
  sortAscending: boolean;
}

interface SortBySectionProps {
  setShopOrderFilters?: (filters: (prevFilters: any) => any) => void;
  shopOrderFilters?: any;
}

const SortBySection: FC<SortBySectionProps> = ({ setShopOrderFilters, shopOrderFilters }) => {
  const [selectedOption, setSelectedOption] = useState<string>('OrderedDate');
  const handleSortChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedSortBy = event.target.value;
  
    setShopOrderFilters?.((prevFilters) => {
      let updatedSortOptions;
  
      if (selectedSortBy === 'CustomerName') {
        setSelectedOption('CustomerName');
        updatedSortOptions = [
          { sortBy: 'CustomerName', sortAscending: true },
          { sortBy: 'OrderedDate', sortAscending: false },
        ];
      } else if (selectedSortBy === 'OrderedDate') {
        if (prevFilters.Status === "Completed") {
          updatedSortOptions = [{ sortBy: 'LastUpdatedDate', sortAscending: false }];
        } else {
          updatedSortOptions = [{ sortBy: 'OrderedDate', sortAscending: false }];
        }
        setSelectedOption('OrderedDate');
      } else {
        updatedSortOptions = prevFilters.sortOptions;
      }
  
      return {
        ...prevFilters,
        sortOptions: updatedSortOptions,
      };
    });
  };
  
  return (
    <Box>
      <Overline size="md" color={colorTokens.textSubtle} marginBottom="16px" fontWeight="semibold" margin="0">
        SORT BY
      </Overline>
      <FormControl>
        <RadioGroup id="sortBy" value={shopOrderFilters?.SortBy || ''} onChange={handleSortChange}>
          <Box display="flex">
            <FormControlLabel
              value="CustomerName"
              control={<StyledRadio />}
              label="Customer"
              checked={selectedOption === 'CustomerName'}
            />
            <Box paddingLeft="24px">
              <FormControlLabel
                value="OrderedDate"
                control={<StyledRadio />}
                label="Date"
                checked={selectedOption === 'OrderedDate'}
              />
            </Box>
          </Box>
        </RadioGroup>
      </FormControl>
    </Box>
  );
};

export default SortBySection;

const StyledRadio = styled(Radio)(() => ({
  color: `${colors.gray300} !important`,
  '&.Mui-checked': {
    color: `${colorTokens.textPrimary} !important`
  }
}));
