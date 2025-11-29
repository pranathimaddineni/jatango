import React, { FC, ReactElement } from 'react';
import { Box } from '@jatango/design';
import { RemoveScroll } from 'react-remove-scroll';
import TopBar from '@/components/navigation/TopBar';
import { useRouter } from 'next/router';

export type DialogLayoutProps = {
  title?: string;
  lockBodyScroll?: boolean;
  buttonRight?: ReactElement;
  onClose?: () => void;
};

const DialogLayout: FC<DialogLayoutProps> = ({ children, lockBodyScroll = false, title, buttonRight, onClose }) => {
  const { back } = useRouter();
  return (
    <RemoveScroll removeScrollBar={lockBodyScroll} enabled={lockBodyScroll}>
      <TopBar hasPrevious title={title} onBack={onClose ?? back} buttonRight={buttonRight} />
      <Box
        as="main"
        height={lockBodyScroll ? 'calc(100vh - 4.5rem)' : undefined}
        minHeight="calc(100vh - 4.5rem)"
        pt="3.5rem"
        bg="white"
      >
        {children}
      </Box>
    </RemoveScroll>
  );
};

export default DialogLayout;
