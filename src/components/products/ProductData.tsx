import { Body1, Box, Button, HStack, Heading5, Heading6, NativeSelect, Paragraph, VStack } from '@jatango/design';
import { AddToCart } from '@jatango/icons';
import { FC } from 'react';
import { useInventoryItemsByBarcodeQuery } from '../../api';
import InfoSheet from '../BottomSheet/bottomInfoSheet';
interface ProductDataProps {
  details: string;
}

const ProductData: FC<ProductDataProps> = ({ details }) => {
  const shopId = 'gid://jatango/Shop/Tv1f2k1c8kOXc-ER1N_BDw';

  const { data: barcodeInventoryItemResults, loading: loadingBarcodeInventoryItemResults } =
    useInventoryItemsByBarcodeQuery({
      variables: {
        shopId,
        barcode: details,
        first: 10
      }
    });

  const barcodeProductResults = barcodeInventoryItemResults?.inventoryItemsByBarcode?.nodes?.map((i) => i.product);

  const quantity = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];
  return (
    <>
      {barcodeProductResults && barcodeProductResults !== undefined && barcodeProductResults?.length > 0 ? (
        <>
          <HStack px={'5px'} marginBottom={'20px'}>
            <Box>
              <img
                src={barcodeProductResults?.[0]?.defaultImage?.thumbnailSrc!}
                style={{ padding: '10px', borderRadius: '10px' }}
              />
            </Box>
            <VStack>
              <Heading6>{barcodeProductResults?.[0]?.slug.toUpperCase() || 'Product'}</Heading6>
              <HStack>
                <Box backgroundColor={'rgba(126, 0, 0, 1)'} height="16px" width="16px" borderRadius="50%"></Box>
                <Paragraph marginRight="10px" marginTop={'-5px'} color={'rgba(86, 88, 114, 1)'}>
                  Dark Burgundy , M
                </Paragraph>
              </HStack>
              <HStack alignItems="start">
                <Body1 bold color={'green.700'} marginTop={'-5px'}>
                  <VStack>
                    <Heading5 color={'primary.500'} display={'flex'}>
                      {'$10.00'}
                      <Paragraph color={'gray.700'} marginTop={'8px'}>
                        /unit
                      </Paragraph>
                    </Heading5>
                  </VStack>
                  {'30 in stock'}
                </Body1>
                <NativeSelect colorScheme="primary" bg="transparent">
                  {quantity.map((q) => (
                    <option style={{ width: '68px' }}>{q}</option>
                  ))}
                </NativeSelect>
              </HStack>
              <Button colorScheme="primary" iconLeft={<AddToCart color="white" />}>
                {'Add to cart'}
              </Button>
            </VStack>
          </HStack>
          <VStack px={4} color={'rgba(86, 88, 114, 1)'}>
            <Paragraph marginBottom={'10px'} fontSize={'14px'} bold>
              DESCRIPTION
            </Paragraph>
            <Paragraph marginBottom={'20px'} fontSize={'16px'}>
              Multifunctional primer that reveals the best of your skin, leaving no imperfections and with matte finish
              in minutes. It helps to prepare the skin to receive the make-up, improving the adherence and fixation.
            </Paragraph>
            <Paragraph marginBottom={'20px'} fontSize={'16px'}>
              It has a delicate perfume and light formula of comfortable finishing. It helps to control the greasiness,
              provides the Lifting effect and has actives to prevent aging, acting on the first signs.
            </Paragraph>
          </VStack>
        </>
      ) : (
        <InfoSheet />
      )}
    </>
  );
};

export default ProductData;
