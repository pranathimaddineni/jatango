import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import React, { FC } from 'react';
import EmptyStreet from '@/img/empty-street.svg';

interface NoProductsProps {
  description?: string;
}

const NoProducts: FC<NoProductsProps> = ({ description }) => {
  return (
    <Box height="100%" position="relative">
      <Box padding="2rem" alignItems="center">
        <Box marginTop={'80px'} alignItems="center">
          <EmptyStreet />
        </Box>
        <Box>
          <Typography
            variant="h5"
            textAlign="center"
            color="#5A37BC"
            fontWeight={'600'}
            letterSpacing={'1px'}
            marginTop={'20px'}
          >
            No Products Found
          </Typography>
          <Typography textAlign="center" color="gray" lineHeight="1.75rem">
            {description && description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
export default NoProducts;
