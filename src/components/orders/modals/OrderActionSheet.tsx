import React, { FC, useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetContent,
  BottomSheetOverlay,
  BottomSheetProps,
  Box
} from '@jatango/design';
import ActionMenuItem from '@/components/ActionMenuItem';
import { Close, CloseCircle } from '@jatango/icons';
import CancelOrderAlert from '@/components/orders/modals/CancelOrderAlert';

export type OrderActionSheetProps = BottomSheetProps & {
  onCancelOrder?: () => Promise<void> | void;
};

const OrderActionSheet: FC<OrderActionSheetProps> = ({ onClose, isOpen, onCancelOrder, ...props }) => {
  const [confirmCancel, setConfirmCancel] = useState<boolean>(false);
  return (
    <>
      <CancelOrderAlert
        isOpen={isOpen && confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onCancelOrder={async () => {
          await onCancelOrder?.();
          setConfirmCancel(false);
        }}
      />
      <BottomSheet onClose={onClose} isOpen={isOpen} {...props}>
        <BottomSheetOverlay />
        <BottomSheetContent minHeight="5rem" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
          <BottomSheetBody p="0" py="3" display="flex" flexDirection="column">
            <ActionMenuItem icon={<CloseCircle />} color="red.500" onClick={() => setConfirmCancel(true)}>
              Cancel order
            </ActionMenuItem>
            <Box height="1px" width="100%" backgroundColor="gray.100" my="0.5rem" />
            <ActionMenuItem icon={<Close />} onClick={onClose}>
              Cancel
            </ActionMenuItem>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
};

export default OrderActionSheet;
