import React, { FC } from 'react';
import { Box } from '@jatango/design';
import ShopTopBar from '@/components/navigation/ShopTopBar';
import { TopBarBaseProps } from '@/components/navigation/TopBar';
import { RemoveScroll } from 'react-remove-scroll';

export type ShopLayoutProps = TopBarBaseProps & {
  lockBodyScroll?: boolean;
};

const ShopLayout: FC<ShopLayoutProps> = ({
  children,
  lockBodyScroll = false,
  hasPrevious,
  onBack,
  title,
  previousTitle,
  hide
}) => {
  return (
      <RemoveScroll removeScrollBar={lockBodyScroll} enabled={lockBodyScroll}>
        <ShopTopBar hasPrevious={hasPrevious} onBack={onBack} title={title} previousTitle={previousTitle} hide={hide} />
        <Box as="main" height="calc(100vh - 3.5rem)" pt="3.5rem" bg="gray.50">
          {children}
        </Box>
      </RemoveScroll>
  );
};

export default ShopLayout;
