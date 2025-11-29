import { Caption, VStack, VStackProps } from '@jatango/design';
import React, { ComponentType, FC } from 'react';
import { useRouter } from 'next/router';
import { IconProps } from '@jatango/icons';

export type BottomBarItemProps = VStackProps & {
  icon: ComponentType<IconProps>;
  label: string;
  to: string;
};

export const BottomBarItem: FC<BottomBarItemProps> = ({ icon: Icon, label, to, ...props }) => {
  const { asPath, push } = useRouter();
  return (
    // <Link href={to} passHref shallow={true} prefetch={false}>
    <VStack
      spacing="2px"
      color={asPath === to ? 'primary.500' : 'gray.700'}
      alignItems="center"
      justifyContent="center"
      flex="1"
      padding={'8px 8px 0px 8px'}
      style={{ textDecoration: 'none' }}
      {...props}
      onClick={() => push(`${to}`)}
    >
      <Icon color="inherit" size="22px" />
      <Caption color="inherit" textDecoration={'none'}>
        {label}
      </Caption>
    </VStack>
    // </Link>
  );
};

export default BottomBarItem;
