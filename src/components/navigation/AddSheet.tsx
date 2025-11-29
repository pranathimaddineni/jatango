import React, { FC } from 'react';
import { BottomSheet, BottomSheetContent, BottomSheetOverlay, BottomSheetProps, Button, VStack } from '@jatango/design';
import { Close, Plus, Video } from '@jatango/icons';
import { useTranslation } from 'next-i18next';

export type AddSheetProps = BottomSheetProps & {
  onCreateShow?: () => void;
  onCreateProduct?: () => void;
};

const AddSheet: FC<AddSheetProps> = ({ onClose, onCreateShow, onCreateProduct, ...props }) => {
  const { t } = useTranslation('navigation');

  return (
    <BottomSheet onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent minHeight="0" autoFocus={false}>
        <VStack p="1rem">
          <Button
            buttonSize="lg"
            variant="ghost"
            iconLeft={<Video />}
            onPress={() => {
              onCreateShow?.();
              onClose?.();
            }}
          >
            {t('addActions.show')}
          </Button>
          <Button
            buttonSize="lg"
            variant="ghost"
            iconLeft={<Plus />}
            onPress={() => {
              onCreateProduct?.();
              onClose?.();
            }}
          >
            {t('addActions.product')}
          </Button>
          <Button
            iconLeft={<Close color="white" />}
            buttonSize="lg"
            variant="solid"
            colorScheme="primary"
            onPress={onClose}
          >
            {t('addActions.cancel')}
          </Button>
        </VStack>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default AddSheet;
