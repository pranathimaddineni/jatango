import React, { FC } from 'react';
import { styled } from '@mui/material/styles';
import css from '@styled-system/css';
import {
  Wrap,
  Flex,
  VStack,
  Heading,
  HeadingProps,
  Paragraph,
  ParagraphProps,
  Caption,
  CaptionProps,
  FlexProps
} from '@jatango/design';
import { Publish, Filter, Rows, Search, Scan, Package, Payment, Money } from '@jatango/icons';
import ProductFeature from './ProductFeature';

const Header = styled((props: HeadingProps) => <Heading level={4} {...props} />)(
  css({
    color: 'black',
    textAlign: 'center',
    fontSize: ['2xl', '2xl', '2xl', '4xl']
  })
);

const Overline = styled((props: ParagraphProps) => <Paragraph {...props} />)(
  css({
    fontFamily: 'body',
    textTransform: 'uppercase',
    fontWeight: 'semibold',
    fontSize: 'sm',
    color: 'gray.700'
  })
);

const ToeText = styled((props: CaptionProps) => <Caption {...props} />)(
  css({
    color: 'gray.500',
    maxWidth: '32rem',
    textAlign: 'center',
    px: '2rem'
  })
);

export type ProductFeaturesProps = FlexProps;

const ProductFeatures: FC<ProductFeaturesProps> = (props) => {
  return (
    <Flex flexDirection="column" alignItems="center" justifyContent="center" py="3rem" id="features" {...props}>
      <VStack alignItems="center" justifyContent="center" spacing="0.5rem" flex="1">
        <Overline>Instant Setup</Overline>
        <Header>Fast, simple &amp; effortless.</Header>
      </VStack>
      <Wrap flex="1" justifyContent="center" mt="4.5rem" maxWidth="80rem">
        <ProductFeature
          icon={Publish}
          title="Quick product upload"
          subtitle="Upload hundreds of products in minutes with our quick upload tool"
        />
        <ProductFeature
          icon={Filter}
          title="Easy to use product variants"
          subtitle="Quickly select common product variants such as size or color"
        />
        <ProductFeature
          icon={Rows}
          title="Live product carousel"
          subtitle="Help customers quickly find products with the live product carousel"
        />
        <ProductFeature
          icon={Search}
          title="Super smart search"
          subtitle="Quickly find what you’re looking for with our AI-powered search tool"
        />
        <ProductFeature
          icon={Scan}
          title="Scan products while live"
          subtitle="Add products to your live show by scanning a barcode"
        />
        <ProductFeature
          icon={Package}
          title="Easy order fulfillment"
          subtitle="Export orders to a variety of shipping platforms to easily buy shipping labels"
        />
        <ProductFeature
          icon={Payment}
          title="Process payments online"
          subtitle="Jatango Pay allows you to accept payments online through your shop"
        />
        <ProductFeature
          icon={Money}
          title="Automated tax compliance"
          subtitle="We can automatically collect and remit taxes in most states*"
        />
      </Wrap>
      <VStack alignItems="center" justifyContent="center" flex="1" py="2rem">
        <ToeText>
          *You must remit sales tax for orders shipped to Kansas, Missouri, and Florida if your business qualifies as an
          economic nexus in those states.
        </ToeText>
      </VStack>
    </Flex>
  );
};

export default ProductFeatures;
