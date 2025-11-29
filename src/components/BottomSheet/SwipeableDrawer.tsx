import React, { FC, ReactNode } from 'react';
import { BottomSheet } from 'react-spring-bottom-sheet';
import 'react-spring-bottom-sheet/dist/style.css';

interface ResultSheetProps {
  children: ReactNode;
}

const SwipeableDrawer: FC<ResultSheetProps> = ({ children }) => {
  return (
    <>
      <BottomSheet
        open={true}
        snapPoints={({ maxHeight }: { maxHeight: number }) => [0.27 * maxHeight, 0.53 * maxHeight, 0.91 * maxHeight]}
        blocking={false}
      >
        {children}
      </BottomSheet>
    </>
  );
};

export default SwipeableDrawer;
