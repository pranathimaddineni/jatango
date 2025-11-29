import React, { FC, useEffect, useRef } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Center,
  Spinner,
  VStack
} from '@jatango/design';
import { Close, MoreHorizontal } from '@jatango/icons';
import FacebookPageItem from '@/components/shows/FacebookPageItem';

export type SelectFacebookPageSheetProps = BottomSheetProps & {
  facebookPages: any;
  onSelect?: (page: any) => void;
};

const SelectFacebookPageSheet: FC<SelectFacebookPageSheetProps> = ({
  facebookPages,
  isOpen,
  onClose,
  onSelect,
  ...props
}) => {
  const isUndefined = facebookPages === undefined;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="75%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Select a page</BottomSheetTitle>
          <BottomSheetButton>
            <MoreHorizontal />
          </BottomSheetButton>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" px="0" py="0" bg="gray.100">
          <Box flex="1" width="100%">
            <VStack px="0.5rem" py="0.5rem">
              {isUndefined ? (
                <Center height="100%">
                  <Spinner size="5rem" colorScheme="primary" />
                </Center>
              ) : (
                facebookPages?.map((page: any) => (
                  <Box key={page.id} onClick={() => onSelect?.(page)}>
                    <FacebookPageItem page={page} isSelected={false} />
                  </Box>
                ))
              )}
            </VStack>
          </Box>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default SelectFacebookPageSheet;
