import React, { FC, ReactNode } from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';

interface OrderNumberHeaderProps {
  children: ReactNode;
  shipping?: boolean;
}

const OrderNumberHeader: FC<OrderNumberHeaderProps> = ({ children, shipping }) => {
  return <StyledHeader shipping={shipping}>{children}</StyledHeader>;
};

export default OrderNumberHeader;

const StyledHeader = styled(Box)<{ shipping?: boolean }>`
  width: 100%;
  height: 33px;
  background-color: ${colors.purple100};
  font-family: Poppins;
  font-size: 20px;
  font-weight: 600;
  line-height: 20px;
  color: ${colors.black};
  display: flex;
  justify-content: ${({ shipping }) => (shipping ? 'flex-start' : 'center')};
  align-items: center;
  padding-left: ${({ shipping }) => (shipping ? '15%' : '0')};
`;
