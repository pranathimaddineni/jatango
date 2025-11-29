import React, { FC } from 'react';
import { Heading, Paragraph } from '../../../theme/text-variants';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import { styled } from '@mui/material/styles';

import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';
import { OrderFragment } from '../../../api';

interface OrderSummaryProps {
    order: OrderFragment;
    itemQuantity: number;
};
const OrderSummary: FC<OrderSummaryProps> = ({ order, itemQuantity }) => {

  return (
    <>
    <Box maxWidth={'430px'}margin={"0 auto"}>

    <Heading marginBottom="16px" size="md" fontWeight="semibold">
        Order Summary
      </Heading>
      <TableContainer>
        <Table size="small">
          <TableRow>
            <StyledTableCell>
              <Paragraph size="md" color={colors.gray900}>
                Items ({itemQuantity})
              </Paragraph>
            </StyledTableCell>
            <StyledTableCell align="right">
              <Paragraph size="md" fontWeight="semibold" color={colors.black}>
                ${order?.subtotal?.amount}
              </Paragraph>
            </StyledTableCell>
          </TableRow>
          <TableRow>
            <StyledTableCell>
              <Paragraph size="md" color={colors.gray900}>
                Estimated sales tax
              </Paragraph>
            </StyledTableCell>
            <StyledTableCell align="right">
              <Paragraph size="md" fontWeight="semibold" color={colors.black}>
                ${order?.salesTaxTotal?.amount}
              </Paragraph>
            </StyledTableCell>
          </TableRow>
          <TableRow>
            <StyledTableCell>
              <Paragraph size="lg" fontWeight="semibold">
                Order Total
              </Paragraph>
            </StyledTableCell>
            <StyledTableCell align="right">
              <Paragraph size="lg" fontWeight="semibold" color={colorTokens.textPrimary}>
                ${order?.total?.amount}
              </Paragraph>
            </StyledTableCell>
          </TableRow>
        </Table>
      </TableContainer>

    </Box>
     
    </>
  );
};

export default OrderSummary;

const StyledTableCell = styled(TableCell)`
  border-bottom: none;
  padding-bottom: 16px;
`;
