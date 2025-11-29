// import { HStack, Center, Flex, Paragraph, VStack, BoxProps } from '@jatango/design';
// import React, { FC } from 'react';
// import CategoryTag from './CatagoryTag';
// import Image from 'next/image';
// import { ProductFragment } from '../graphql/queries/Product.graphql';

// export type ProductRowProps = BoxProps & {
//   product: ProductFragment;
// };

// const ProductRow: FC<ProductRowProps> = ({ product, ...props }) => {
//   return (
//     <HStack key={product.id} height="125px" width="100%" boxShadow="0px 0px 2px rgba(17, 17, 17, 0.1)" {...props}>
//       <Center width="5em" height="5rem" border="1px" borderRadius="1rem" borderStyle="solid" overflow="hidden">
//         <Flex alignItems="center">
//           {product.featuredImage?.transformedSrc ? (
//             <Image
//               width="100%"
//               height="100%"
//               src={product.featuredImage?.transformedSrc as string}
//               alt="Picture of the product"
//             />
//           ) : (
//             <Paragraph color="gray.500">NONE</Paragraph>
//           )}
//         </Flex>
//       </Center>
//       <VStack>
//         <Paragraph>{product.name}</Paragraph>
//         {product.category && (
//           <Flex>
//             <CategoryTag flexShrink={1} category={product.category} />
//           </Flex>
//         )}
//       </VStack>
//     </HStack>
//   );
// };

// export default ProductRow;
export {};
