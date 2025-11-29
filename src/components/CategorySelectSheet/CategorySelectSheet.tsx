import React, { FC, useCallback, useEffect, useState } from 'react';
import {
  BottomSheet,
  BottomSheetProps,
  BottomSheetContent,
  BottomSheetBody,
  BottomSheetOverlay,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetButton,
  BottomSheetCloseButton,
  Box,
  Spinner,
  Flex
} from '@jatango/design';
import { ChevronLeft, Close } from '@jatango/icons';
import { useTranslation } from 'next-i18next';
import { CategoryFragment, useCategory, useRootCategories } from '@/api';
import CategoryMenuItem from './components/CategoryMenuItem';

export type CategorySelectSheet = BottomSheetProps & {
  onSelectCategory?: (category: CategoryFragment) => void;
};

export const CategorySelectSheet: FC<CategorySelectSheet> = ({ onClose, isOpen, onSelectCategory, ...props }) => {
  const { t } = useTranslation('categories');
  const [categoryId, setCategoryId] = useState<string | null>(null);

  useEffect(() => {
    setCategoryId(null);
  }, [isOpen]);

  const { categories, loading: loadingCategories } = useRootCategories();
  const { category, loading: loadingCategory } = useCategory(categoryId!, !Boolean(categoryId));

  const onSelect = useCallback(
    (category: CategoryFragment) => {
      onSelectCategory?.(category);
      onClose?.();
    },
    [onSelectCategory, onClose]
  );

  const hasParent = Boolean(category?.path?.length);
  const categoryName = category ? category.name : t('headings.select');
  const children = categoryId ? category?.children ?? [] : categories;

  return (
    <BottomSheet onClose={onClose} isOpen={isOpen} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 5rem)" autoFocus={false}>
        <BottomSheetHeader>
          {hasParent ? (
            <BottomSheetButton
              onPress={() => {
                const previousCategory = category!.path[category!.path.length - 2];
                setCategoryId(previousCategory?.id || null);
              }}
            >
              {<ChevronLeft />}
            </BottomSheetButton>
          ) : (
            <Box size="3rem" />
          )}
          <BottomSheetTitle>{categoryName}</BottomSheetTitle>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
        </BottomSheetHeader>
        <BottomSheetBody padding="0">
          {loadingCategory || loadingCategories ? (
            <Flex justifyContent="center" my="3rem">
              <Spinner size="3rem" colorScheme="primary" />
            </Flex>
          ) : (
            children.map((child) => {
              const hasChildren = Boolean(child?.children?.length);
              return (
                <CategoryMenuItem
                  key={child.id}
                  hasChildren={hasChildren}
                  onClick={() => {
                    if (hasChildren) {
                      setCategoryId(child.id);
                    } else {
                      onSelect(child);
                    }
                  }}
                >
                  {child.name}
                </CategoryMenuItem>
              );
            })
          )}
          {Boolean(categoryId && category) && (
            <CategoryMenuItem key={categoryId} onClick={() => onSelect(category as CategoryFragment)}>
              {t('other')}
            </CategoryMenuItem>
          )}
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default CategorySelectSheet;
