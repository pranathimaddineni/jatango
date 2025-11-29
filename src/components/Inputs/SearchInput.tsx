import React, { ReactNode, FC } from 'react';
import TextField from '@mui/material/TextField';
import { Box, Typography } from '@mui/material';

interface SearchInputProps {
  handleChange: (value: string) => void;
  value: any;
  label: string;
  icon?: ReactNode;
}

const SearchInput: FC<SearchInputProps> = ({ handleChange, value, label, icon }) => {
  return (
    <TextField
      size="small"
      fullWidth
      onChange={(e) => handleChange(e.target.value)}
      value={value}
      InputProps={{
        sx: {
          borderRadius: '8px',
          height: '48px'
        }
      }}
      label={
        <Box display="flex" alignItems="center">
          {icon && (
            <Box marginRight={1} marginTop={'2px'}>
              {icon}
            </Box>
          )}
          <Typography variant="h6">{label}</Typography>
        </Box>
      }
    />
  );
};

export default SearchInput;
