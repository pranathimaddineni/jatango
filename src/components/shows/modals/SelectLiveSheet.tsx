import React, { FC } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Center,
  Paragraph,
  VStack
} from '@jatango/design';
import { Close } from '@jatango/icons';
import LiveItem from '@/components/shows/LiveItem';
import { FbLiveFragment, FbPageLivesFragment } from '@/api';
import EmptyScreen from '../../../img/empty-screen.svg';

export type SelectLivestreamSheetProps = BottomSheetProps & {
  pages?: FbPageLivesFragment[] | null;
  onSelect?: (live: FbLiveFragment) => void;
};

const SelectLiveSheet: FC<SelectLivestreamSheetProps> = ({ pages, isOpen, onClose, onSelect, ...props }) => {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="75%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle pr="2.75rem">Select Facebook Live</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" px="0" py="0" bg="gray.100">
          <Box flex="1" width="100%">
            <VStack px="0.5rem" py="0.5rem">
              {pages
                ?.sort((pageA, pageB) => (pageB?.lives?.nodes?.length ?? 0) - (pageA?.lives?.nodes?.length ?? 0))
                .map((page) => (
                  <VStack key={page.id} minHeight="20rem">
                    {page?.lives?.nodes?.length === 0 ? (
                      <Center flex="1">
                        <VStack alignItems="center" spacing="2rem">
                          <EmptyScreen />
                          <Paragraph textAlign="center" px="1rem" color="gray.800" maxWidth="20rem">
                            Go live with &quot;{page.name}&quot; to select a live.
                          </Paragraph>
                        </VStack>
                      </Center>
                    ) : (
                      <>
                        <Paragraph bold>{page.name}</Paragraph>
                        {page.lives?.nodes?.map((live) => (
                          <Box key={live.id} onClick={() => onSelect?.(live)}>
                            <LiveItem live={live} isSelected={false} />
                          </Box>
                        ))}
                      </>
                    )}
                  </VStack>
                ))}
            </VStack>
          </Box>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default SelectLiveSheet;
