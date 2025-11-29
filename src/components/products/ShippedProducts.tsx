import { OrderFulfilmentLineItem, ShopOrderDetailsFragment, ShopOrderStatus } from '@/api/index';
import { colors } from '@/theme/colors';
import { Paragraph } from '@/theme/text-variants';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

import Image from 'next/image';
import { FC } from 'react';
import { useMemo } from 'react';
import ColorBox from '../../componentsV2/ColorBox';

interface ShippedProductsProps {
  shopOrder: ShopOrderDetailsFragment;
  items: any[];
}

const ShippedProducts: FC<ShippedProductsProps> = ({ shopOrder, items }) => {
  const groupedItems = useMemo(() => {
    const grouped = items.reduce<Record<string, OrderFulfilmentLineItem>>((acc, item) => {
      const key = `${item.orderLineItem?.name}-${item.orderLineItem?.variant?.id}`;
      if (!acc[key]) {
        acc[key] = { ...item };
      } else {
        acc[key].quantity += item.quantity;
      }
      return acc;
    }, {});
    return Object.values(grouped);
  }, [items]);

  return (
    <Stack spacing={2}>
      {groupedItems.map((item, index) => (
        <Box key={index} display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center">
            {item.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc ? (
              <ProductImage
                src={item.orderLineItem.variant.product.defaultImage.thumbnailSrc}
                alt="product-image"
                height={45}
                width={45}
              />
            ) : (
              <Box bgcolor={colors.gray400} height={45} width={45} borderRadius="8px" />
            )}
            <Stack marginLeft="15px">
              <Paragraph size="md" fontWeight="semibold">
                {item.orderLineItem?.name}
              </Paragraph>
              <Box display="flex" alignItems="center">
                <Paragraph
                  size="md"
                  fontWeight={'semibold'}
                  color={shopOrder.status === ShopOrderStatus.CANCELED ? colors.red500 : colors.black}
                  marginRight="8px"
                >
                  ${item?.orderLineItem?.unitPrice?.amount}
                </Paragraph>
                {item?.orderLineItem?.variant && (
                  <Paragraph size="md">
                    {item.orderLineItem.variant.optionValues?.nodes?.find(
                      (node: any) => node?.__typename === 'ColorOptionValue'
                    ) && (
                      <>
                        <ColorBox
                          color={
                            (
                              item.orderLineItem.variant.optionValues.nodes.find(
                                (node: any) => node?.__typename === 'ColorOptionValue'
                              ) as { color?: string }
                            )?.color
                          }
                        />

                        {
                          item.orderLineItem.variant.optionValues.nodes.find(
                            (node: any) => node?.__typename === 'ColorOptionValue'
                          )?.label
                        }
                        {', '}
                      </>
                    )}
                    {item.orderLineItem.variant.optionValues?.nodes?.find(
                      (node: any) => node?.__typename === 'TextOptionValue'
                    )?.label || ''}
                  </Paragraph>
                )}
              </Box>
            </Stack>
          </Box>
          <Paragraph size="lg" fontWeight="semibold">
            x {item.quantity}
          </Paragraph>
        </Box>
      ))}
    </Stack>
  );
};

export default ShippedProducts;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;
