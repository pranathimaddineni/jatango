import { Body, Center, CenterProps } from '@jatango/design';
import React, { FC } from 'react';
import { CategoryFragment } from '@/api';

export type CategoryTagProps = CenterProps & {
  category: CategoryFragment;
};

const CategoryTag: FC<CategoryTagProps> = ({ category, ...props }) => {
  return (
    <Center padding="2" bg="gray.100" borderRadius="md" height="5" {...props}>
      <Body>{category.name}</Body>
    </Center>
  );
};

export default CategoryTag;
