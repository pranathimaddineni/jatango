import { ShopOrderDetailsFragment, ShopOrderStatus } from '@/api/index';
import { colors } from '@/theme/colors';
import { Paragraph } from '@/theme/text-variants';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Image from 'next/image';
import { FC } from 'react';
import { format } from 'date-fns';

interface PickedProductsProps {
  shopOrder: ShopOrderDetailsFragment;
}

const PickedProducts: FC<PickedProductsProps> = ({ shopOrder }) => {
  const canceledAtDate = shopOrder?.canceledAt ? new Date(shopOrder.canceledAt) : null;
  const formattedDate = canceledAtDate ? format(canceledAtDate, 'MM/dd/yy, h:mma') : 'Date not available';

  const ProductData = shopOrder?.orderLineItems?.nodes;

  return (
    <>
      {ProductData &&
        ProductData.map((item, index) => (
          <Box
            display={'flex'}
            justifyContent={'space-between'}
            key={index}
            marginBottom={'15px'}
            alignItems={'center'}
          >
            <Box display={'flex'}>
              {/* <ProductImage
                src={item?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                alt={'product-image'}
                height={45}
                width={45}

               
              /> */}
               {item?.variant?.product?.defaultImage?.thumbnailSrc  ? (
                  <ProductImage
                    src={item?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                    alt={'product-image'}
                    height={45}
                    width={45}
                  />
                ) : (
                  <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
                )}
              <Stack direction={'column'} marginLeft={'15px'}>
                <Paragraph size="md" fontWeight={'semibold'}>
                  {item?.name}
                </Paragraph>
                <Paragraph
                  size="md"
                  fontWeight={'semibold'}
                  color={shopOrder.status === ShopOrderStatus.CANCELED ? colors.red500 : colors.black}
                >
                  ${item?.unitPrice?.amount}
                </Paragraph>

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
                x {item?.quantity}
              </Paragraph>
            </Box>
          </Box>
        ))}
    </>
  );
};

export default PickedProducts;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;
