import { FulfilmentStatus, ShopOrderDetailsFragment, ShopOrderStatus } from '@/api/index';
import { colors } from '@/theme/colors';
import { Paragraph } from '@/theme/text-variants';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Image from 'next/image';
import { FC } from 'react';
import { format } from 'date-fns';
import ColorBox from '../../componentsV2/ColorBox';

interface PickupProductsProps {
  shopOrder: ShopOrderDetailsFragment;
  type: 'PICKED' | 'UNPICKED' | 'UNSHIPPED';
}

const PickupProducts: FC<PickupProductsProps> = ({ shopOrder, type }) => {
  const canceledAtDate = shopOrder?.canceledAt ? new Date(shopOrder.canceledAt) : null;
  const formattedDate = canceledAtDate ? format(canceledAtDate, 'MM/dd/yy, h:mma') : 'Date not available';

  const ProductData =
    type === 'PICKED'
      ? shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === FulfilmentStatus.PICKED)
      : type === 'UNPICKED'
      ? shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === FulfilmentStatus.NOT_STARTED)
      : type === 'UNSHIPPED'
      ? shopOrder?.orderFulfilmentlineItems?.nodes?.filter(
          (node) => node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.PACKED
        )
      : [];
  const uniqueItemsMap = new Map<string, number>();
  ProductData?.forEach((item) => {
    const orderLineItemId = item?.orderLineItem?.id;
    const quantity = item?.quantity || 0;
    if (orderLineItemId) {
      if (uniqueItemsMap.has(orderLineItemId)) {
        uniqueItemsMap.set(orderLineItemId, uniqueItemsMap.get(orderLineItemId)! + quantity);
      } else {
        uniqueItemsMap.set(orderLineItemId, quantity);
      }
    }
  });

  const uniqueItems = Array.from(uniqueItemsMap.entries()).map(([orderLineItemId, totalQuantity]) => {
    const foundItem = ProductData?.find((item) => item?.orderLineItem?.id === orderLineItemId);
    return {
      item: foundItem,
      totalQuantity
    };
  });

  return (
    <>
      {uniqueItems.map(({ item, totalQuantity }, index) => (
        <Box display={'flex'} justifyContent={'space-between'} key={index} marginBottom={'15px'} alignItems={'center'}>
          <Box display={'flex'}>
            {item?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc ? (
              <ProductImage
                src={item?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                alt={'product-image'}
                height={45}
                width={45}
              />
            ) : (
              <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
            )}

            <Stack direction={'column'} marginLeft={'15px'}>
              <Paragraph size="md" fontWeight={'semibold'}>
                {item?.orderLineItem?.name}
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
                      (node) => node?.__typename === 'ColorOptionValue'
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
                        
                        {item.orderLineItem.variant.optionValues.nodes.find(
                          (node) => node?.__typename === 'ColorOptionValue'
                        )?.label}
                        {', '}
                      </>
                    )}
                    {item.orderLineItem.variant.optionValues?.nodes?.find(
                      (node) => node?.__typename === 'TextOptionValue'
                    )?.label || ''}
                  </Paragraph>
                )}
              </Box>

              {shopOrder.status === ShopOrderStatus.CANCELED && (
                <>
                  <Paragraph size="xs">{formattedDate}</Paragraph>
                  <Paragraph size="sm" fontWeight={'semibold'}>
                    Refunded
                  </Paragraph>
                </>
              )}
            </Stack>
          </Box>
          <Box display={'flex'} marginRight={'15px'}>
            <Paragraph size="lg" fontWeight={'semibold'}>
              x {totalQuantity}
            </Paragraph>
          </Box>
        </Box>
      ))}
    </>
  );
};

export default PickupProducts;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;

