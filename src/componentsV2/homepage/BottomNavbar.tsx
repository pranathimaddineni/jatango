import React from "react";
import {
  BottomNavigation,
  BottomNavigationAction,
  styled,
} from "@mui/material";

import ShopOutlinedIcon from '@/img/shop-outlined.svg';
import ShopFilledIcon from '@/img/orders-filled.svg';

import SearchOutlinedIcon from '@/img/search.svg';
import ActivityIcon from "@/img/message.svg";
import CartIcon from "@/img/shopping-cart_[special].svg";
import { useRouter } from "next/router";
import { colors } from "../../theme/colors";
import { colorTokens } from "../../theme/color-tokens";


const BottomNav = styled(BottomNavigation)(() => ({
  position: "fixed",
  width: "100%",
  bottom: "0",
  boxShadow: "0px 2px 8px 0px rgba(86, 88, 114, 0.22)"
}));

const NavItem = styled(BottomNavigationAction)<{active?: boolean}>(({active}) => ({
  "& span.MuiBottomNavigationAction-label": {
    fontFamily: "var(--font-inter) !important",
    fontWeight: "bold",
    color: active ? colorTokens.textPrimary : colors.gray700
  },
}));

export const BottomNavbar = () => {
  const { query, push, pathname } = useRouter();
  return (
    <nav>
      <BottomNav showLabels>
        <NavItem active={pathname === "/"} label="Shop" icon={pathname === "/" ? <ShopFilledIcon width="24px" height="24px" /> : <ShopOutlinedIcon width="24px" height="24px" />} />
        <NavItem label="Browse" icon={<SearchOutlinedIcon width="24px" height="24px" />} />
        <NavItem
          label="Activity"
          icon={<ActivityIcon width="24px" height="24px" />}
        />
        <NavItem label="Cart" icon={<CartIcon width="24px" height="24px" />} />
      </BottomNav>
    </nav>
  );
};

export default BottomNavbar;