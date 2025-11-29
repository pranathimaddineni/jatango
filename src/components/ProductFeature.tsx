import React, { FC, ComponentType } from 'react';
import {
  BoxProps,
  VStack,
  Flex,
  HeadingProps,
  ParagraphProps,
  Heading,
  Paragraph,
  styled,
  css,
  FlexProps
} from '@jatango/design';
import { IconProps } from '@jatango/icons';

const FeatureTitle = styled((props: HeadingProps) => <Heading level={6} {...props} />)(
  css({
    color: 'gray.800',
    lineHeight: '7'
  })
);
const FeatureSubtitle = styled((props: ParagraphProps) => <Paragraph {...props} />)(
  css({
    color: 'gray.600',
    lineHeight: '7'
  })
);

const FeatureIcon: FC<FlexProps & { icon: ComponentType<IconProps> }> = ({ icon: Icon, ...props }) => (
  <Flex size="3rem" flexShrink={0} {...props}>
    <Icon size="inherit" color="gray.800" />
  </Flex>
);

export type ProductFeatureProps = BoxProps & {
  title: string;
  subtitle: string;
  icon: ComponentType<IconProps>;
};

const ProductFeature: FC<ProductFeatureProps> = ({ icon, title, subtitle, ...props }) => (
  <Flex
    maxWidth={{ base: '20rem', lg: '14.5rem' }}
    p={{ base: '1rem', md: '2rem' }}
    mx={{ base: 'md', lg: 'column' }}
    flexDirection={{ base: 'row', md: 'column' }}
    {...props}
  >
    <FeatureIcon icon={icon} mb="1rem" mr="1.5rem" />
    <VStack spacing="1rem">
      <FeatureTitle>{title}</FeatureTitle>
      <FeatureSubtitle>{subtitle}</FeatureSubtitle>
    </VStack>
  </Flex>
);

export default ProductFeature;
