import React, { FC } from 'react';
import { css, Flex, FlexProps, styled, Body2, variant, Checkbox } from '@jatango/design';

const TaxCategoryMenuItemBase = styled(Flex)<{ isSelected?: boolean }>(
  css({
    cursor: 'pointer',
    height: '3rem',
    px: '1rem',
    alignItems: 'center'
  }),
  variant({
    prop: 'isSelected',
    variants: {
      true: {
        bg: 'primary.50',
        ':hover': {
          bg: 'primary.100'
        }
      },
      false: {
        bg: 'white',
        ':hover': {
          bg: 'gray.100'
        }
      }
    }
  })
);

export type TaxCategoryMenuProps = FlexProps & {
  isSelected?: boolean;
};

export const TaxCategoryMenuItem: FC<TaxCategoryMenuProps> = ({ children, isSelected, ...props }) => {
  return (
    <TaxCategoryMenuItemBase isSelected={isSelected} {...props}>
      <Checkbox isChecked={isSelected} aria-label="Select category" colorScheme="primary" mr="1rem" />
      <Body2 overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
        {children}
      </Body2>
    </TaxCategoryMenuItemBase>
  );
};

export default TaxCategoryMenuItem;
