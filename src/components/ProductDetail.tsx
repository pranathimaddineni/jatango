import React, { ComponentType, FC } from 'react';
import {
  VStack,
  HeadingProps,
  Heading,
  ParagraphProps,
  Paragraph,
  Flex,
  styled,
  css,
  VStackProps
} from '@jatango/design';
import { IconProps } from '@jatango/icons';

const Title = styled((props: HeadingProps) => <Heading level={6} {...props} />)(
  css({
    color: 'black'
  })
);

const Subtitle = styled((props: ParagraphProps) => <Paragraph {...props} />)(
  css({
    color: 'gray.700'
  })
);

const FeatureIcon: FC<{ icon: ComponentType<IconProps> }> = ({ icon: Icon }) => (
  <Flex
    justifyContent="center"
    alignItems="center"
    bg="gray.500"
    size={{ base: '3rem', sm: '4rem' }}
    borderRadius="full"
    flexShrink={0}
    mr="1.5rem"
    mb="1.5rem"
  >
    <Icon size={{ base: '1.5rem', sm: '2rem' }} color="white" />
  </Flex>
);

export type ProductDetailProps = VStackProps & {
  icon: ComponentType<IconProps>;
  title: string;
  subtitle: string;
};

const ProductDetail: FC<ProductDetailProps> = ({ icon, title, subtitle, ...props }) => (
  <Flex flex="1" flexDirection={{ base: 'row', sm: 'column' }} minWidth="18rem" maxWidth="20rem" p="1rem" {...props}>
    <FeatureIcon icon={icon} />
    <VStack spacing="1rem">
      <Title>{title}</Title>
      <Subtitle lineHeight="1.75rem" mr="2rem">
        {subtitle}
      </Subtitle>
    </VStack>
  </Flex>
);

export default ProductDetail;
