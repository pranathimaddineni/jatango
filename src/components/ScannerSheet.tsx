import React, { FC } from 'react';
import {
  BottomSheet,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Center,
  Flex
} from '@jatango/design';
import { Close, MoreHorizontal } from '@jatango/icons';
import { useTranslation } from 'next-i18next';
import dynamic from 'next/dynamic';

const Scanner = dynamic(() => import('./Scanner'), { ssr: false });

export type ScannerSheetProps = BottomSheetProps & {
  onScan?: (barcode: string) => void;
};

const ScannerSheet: FC<ScannerSheetProps> = ({ onClose, isOpen, onScan, ...props }) => {
  const { t } = useTranslation('products');

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="calc(100% - 1rem)" maxHeight="49rem" bg="#000000" overflow="hidden" autoFocus={false}>
        <Flex position="relative" flex="1">
          <Flex flexDirection="column" position="absolute" height="100%" width="100%">
            <Scanner flex="1" width="100%" onScan={onScan} style={{ objectFit: 'cover' }} />
            <Center flexDirection="column" position="absolute" top="0" bottom="0" left="0" right="0">
              <Box
                height="25%"
                maxHeight="20rem"
                width="90%"
                maxWidth="30rem"
                borderStyle="solid"
                borderWidth="0.25rem"
                borderColor="white"
                borderRadius="xl"
                opacity={0.5}
              />
            </Center>
          </Flex>
          <BottomSheetHeader position="absolute" top="0" left="0" right="0" height="3rem">
            <BottomSheetCloseButton>
              <Close color="white" />
            </BottomSheetCloseButton>
            <BottomSheetTitle color="white">{t('headings.scan')}</BottomSheetTitle>
            <BottomSheetButton>
              <MoreHorizontal color="white" />
            </BottomSheetButton>
          </BottomSheetHeader>
        </Flex>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default ScannerSheet;
