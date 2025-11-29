import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import CustomCard from '../cards/Card';
import { colors } from '../../theme/colors';
import { FC } from 'react';
import { PickupTypes } from '@/MetaData';

interface FullfillItemsProps {
  order: any;
  //refetch?: () => void;
}

const FullfillItems: FC<FullfillItemsProps> = ({
  order
  //, refetch
}) => {
  // const [fulfillOrderShipmentLineItem] = useFulfillOrderShipmentLineItem();
  // const [unfulfillOrderShipmentLineItem] = useUnfulfillOrderShipmentLineItem();

  // const handleFulfillment = (orderShipmentLineItem: OrderShipmentLineItemFragment) => {
  //   if (orderShipmentLineItem.fulfilledQuantity !== orderShipmentLineItem.totalQuantity) {
  //     fulfillOrderShipmentLineItem({
  //       orderShipmentLineItemId: orderShipmentLineItem.id,
  //       fulfillQuantity: orderShipmentLineItem.totalQuantity - orderShipmentLineItem.fulfilledQuantity
  //     }).then(() => {
  //       if (refetch) {
  //         refetch();
  //       }
  //     });
  //   } else {
  //     unfulfillOrderShipmentLineItem({
  //       orderShipmentLineItemId: orderShipmentLineItem.id,
  //       unfulfillQuantity: orderShipmentLineItem.totalQuantity
  //     }).then(() => {
  //       if (refetch) {
  //         refetch();
  //       }
  //     });
  //   }
  // };

  const OrderType = parseInt(order?.shippingTotal?.amount) === 0 ? PickupTypes.LOCAL_PICKUP : PickupTypes.SHIPPING;
  const products =
    OrderType === PickupTypes.SHIPPING && order?.orderShipments?.nodes?.length > 0
      ? order?.orderShipments?.nodes?.[0]?.orderShipmentLineItems?.nodes
      : OrderType === PickupTypes.LOCAL_PICKUP
      ? order?.orderLineItems?.nodes
      : [];

  return (
    <Box marginTop={'16px'}>
      <Typography textAlign={'start'} variant="h6" color={colors.gray700} padding={'8px'}>
        ITEMS
      </Typography>
      <CustomCard>
        {/* {OrderType !== PickupTypes.LOCAL_PICKUP && <Typography>*Check off items to mark them as fulfilled</Typography>} */}
        {products &&
          products.map((item: any, index: number) => {
            let product = OrderType === PickupTypes.LOCAL_PICKUP ? item : item?.orderLineItem;

            return (
              <>
                <Stack direction="row" spacing={3} alignItems={'center'} key={index} margin={'16px 0 16px 0'}>
                  {/* {OrderType !== PickupTypes.LOCAL_PICKUP ? (
                    <StyledCheckbox
                      onChange={() => handleFulfillment(item)}
                      defaultChecked={item.fulfilledQuantity === item.totalQuantity}
                    />
                  ) : ( */}
                  <Box />
                  {/* )} */}
                  {/* <ProductImage src={product?.variant?.product?.defaultImage?.thumbnailSrc} /> */}

                  {product?.variant?.product?.defaultImage?.thumbnailSrc ? (
                    <ProductImage
                      src={product?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                      alt={'product-image'}
                      height={45}
                      width={45}
                    />
                  ) : (
                    <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
                  )}
                  <Box marginLeft={'5px'}>
                    <Typography
                      color={colors.black}
                      fontWeight={'600'}
                      variant="h6"
                      fontSize={'16px'}
                      textAlign={'start'}
                    >
                      {product?.variant?.product?.name}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {product?.variant?.optionValues?.nodes?.map((property: any) =>
                        property.__typename === 'TextOptionValue' ? (
                          <Typography color={colors.gray800} fontSize={'14px'} key={property.id}>
                            , {`${property.label}`}
                          </Typography>
                        ) : property.__typename === 'ColorOptionValue' ? (
                          <>
                            <Box height={'16px'} width={'16px'} bgcolor={property.color} borderRadius={'50%'} />
                            <Typography color={colors.gray800} fontSize={'14px'} key={property.id}>
                              {property.label}
                            </Typography>
                          </>
                        ) : (
                          <Typography color={colors.gray800} fontSize={'14px'} key={property.id}>
                            {property.label}
                          </Typography>
                        )
                      )}
                    </Stack>
                    <Stack direction="row" spacing={4} alignItems="center">
                      <Typography width={'78px'}>
                        <Typography component="span" color={colors.black} fontWeight={600} fontSize={'16px'}>
                          ${product?.unitPrice?.amount}
                        </Typography>
                        <Typography component="span" color={colors.gray800} fontWeight={400} fontSize="10px">
                          /unit
                        </Typography>
                      </Typography>
                      <Typography color={colors.purple500} fontWeight={'600'}>
                        ${((item?.totalQuantity || item?.currentQuantity) * product?.unitPrice?.amount).toFixed(2)}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={4} alignItems="center">
                      <Typography
                        component="span"
                        color={colors.green800}
                        fontWeight={400}
                        fontSize={'14px'}
                        width={'78px'}
                      >
                        {product?.variant?.quantity?.available || 0} in stock
                      </Typography>
                      <Typography color={colors.black} fontWeight={'600'} fontSize={'16px'}>
                        Qty: {item?.totalQuantity || item?.currentQuantity}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
                {index !== products.length - 1 && <Divider />}
              </>
            );
          })}
      </CustomCard>
    </Box>
  );
};

export default FullfillItems;

const ProductImage = styled('img')`
  height: 77px;
  width: 77px;
  padding-right: 10px;
`;

const StyledCheckbox = styled(Checkbox)`
  &.Mui-checked {
    color: ${colors?.purple500};
  }
`;
