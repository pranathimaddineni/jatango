import React, { FC, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import ParentChildCheckbox, { StyledCheckbox } from '../../components/Checkbox/ParentChildCheckbox';
import Image from 'next/image';
import { ShopOrderDetailsFragment } from '@/api/index';
import { colorTokens } from '../../theme/color-tokens';
import { Overline } from '../../theme/text-variants';
import ColorBox from '../ColorBox';

interface ItemsToPackProps {
  shopOrder: ShopOrderDetailsFragment | null;
  setLineItemQuantities?: (data: any[]) => void;
  packageNumber?: string | number;
  headerColor?: string;
  showPacked?: boolean;
  editId: string;
  uniquePackage: any;
}

export type FulfilledItems = {
  id: string;
  quantity: number;
  orderFulfilmentLineId?: string;
};

const ItemsToPack: FC<ItemsToPackProps> = ({
  shopOrder,
  setLineItemQuantities,
  packageNumber,
  headerColor,
  showPacked,
  editId,
  uniquePackage
}) => {
  const groupItems = (items: any[] | undefined) =>
    items?.reduce<any[]>((acc, item) => {
      const existingItem = acc.find((groupedItem) => groupedItem?.orderLineItemId === item?.orderLineItemId);

      if (existingItem) {
        existingItem.quantity += item.quantity;
        if (item.status === 'PACKED') {
          existingItem.packedQuantity = (existingItem.packedQuantity || 0) + item.quantity;
        }
        if (item.status === 'PICKED') {
          existingItem.pickedQuantity = (existingItem.pickedQuantity || 0) + item.quantity;
        }
      } else {
        acc.push({
          ...item,
          packedQuantity: item.status === 'PACKED' ? item.quantity : 0,
          pickedQuantity: item.status === 'PICKED' ? item.quantity : 0
        });
      }
      return acc;
    }, []);

  const products = groupItems(
    showPacked
      ? [
          ...(uniquePackage?.orderFulfilmentLineItems || []),
          ...(shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === 'PICKED') || [])
        ]
      : shopOrder?.orderFulfilmentlineItems?.nodes?.filter((node) => node.status === 'PICKED')
  );

  const uniquePackageItems =
    editId === uniquePackage?.orderPackageId ? groupItems(uniquePackage?.orderFulfilmentLineItems) : [];

  const initialCheckedParents: { [key: string]: boolean } = {};
  const initialCheckedChildren: { [key: string]: boolean } = {};

  const initializeCheckedStates = (items: any[] | undefined) => {
    items?.forEach((item) => {
      const orderId = item?.orderLineItemId;

      if (orderId) {
        initialCheckedParents[orderId] = item.quantity > 0;
        [...Array(item.quantity)].forEach((_, index) => {
          initialCheckedChildren[`${orderId}-${index}`] = true;
        });
      }
    });
  };

  if (editId === uniquePackage?.orderPackageId) {
    initializeCheckedStates(uniquePackageItems);
  } else {
    products?.forEach((product) => {
      const orderId = product?.orderLineItemId;

      if (orderId) {
        initialCheckedParents[orderId] = product.pickedQuantity === 0 && product.packedQuantity > 0;

        [...Array(product.packedQuantity)].forEach((_, index) => {
          initialCheckedChildren[`${orderId}-${index}`] = true;
        });

        [...Array(product.pickedQuantity)].forEach((_, index) => {
          initialCheckedChildren[`${orderId}-${product.packedQuantity + index}`] = false;
        });
      }
    });
  }

  const [checkedParents, setCheckedParents] = useState<{ [key: string]: boolean }>(initialCheckedParents);
  const [checkedChildren, setCheckedChildren] = useState<{ [key: string]: boolean }>(initialCheckedChildren);
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const handleChangeParent = (orderId: string) => {
    const newCheckedParents = { ...checkedParents };
    newCheckedParents[orderId] = !newCheckedParents[orderId];
    setCheckedParents(newCheckedParents);
    const newCheckedChildren = { ...checkedChildren };
    products
      ?.filter((item) => item?.orderLineItemId === orderId)
      .forEach((item) => {
        item?.quantity &&
          [...Array(item.quantity)].forEach((_, index) => {
            newCheckedChildren[`${orderId}-${index}`] = newCheckedParents[orderId];
          });
      });
    setCheckedChildren(newCheckedChildren);
  };

  const handleChangeChild = (orderId: string, index: number) => {
    const childKey = `${orderId}-${index}`;
    const newCheckedChildren = { ...checkedChildren };
    newCheckedChildren[childKey] = !newCheckedChildren[childKey];
    setCheckedChildren(newCheckedChildren);
    const parentTotalChildren = products?.find((item) => item?.orderLineItemId === orderId)?.quantity || 0;
    const checkedChildKeys = Object.keys(newCheckedChildren).filter((key) => key.startsWith(orderId));
    const checkedChildrenCount = checkedChildKeys.reduce((count, key) => {
      return count + (newCheckedChildren[key] ? 1 : 0);
    }, 0);
    const newCheckedParents = { ...checkedParents };
    newCheckedParents[orderId] = checkedChildrenCount === parentTotalChildren;
    setCheckedParents(newCheckedParents);
    if (checkedChildrenCount === parentTotalChildren) {
      setTimeout(() => {
        setExpanded((prevExpanded) => ({
          ...prevExpanded,
          [orderId]: false
        }));
      }, 3000);
    }
  };

  const getLineItemQuantities = (parents: { [x: string]: boolean }, children: { [x: string]: boolean }) => {
    const lineItemQuantities = Object.keys(parents)
      .filter((parentKey) => {
        return Object.keys(children).some((childKey) => childKey.startsWith(parentKey) && children[childKey]);
      })
      .map((parentKey) => {
        const quantity = Object.keys(children).filter(
          (childKey) => childKey.startsWith(parentKey) && children[childKey]
        ).length;

        const product = products?.find((item) => item?.orderLineItemId === parentKey);

        return {
          orderLineItemId: parentKey,
          //number: packageNumber,
          quantity: quantity
          //orderFulfilmentLineId: product?.id
        };
      });
    return lineItemQuantities;
  };

  useEffect(() => {
    if (checkedParents && checkedChildren && setLineItemQuantities) {
      setLineItemQuantities(getLineItemQuantities(checkedParents, checkedChildren));
    }
  }, [checkedParents, checkedChildren, setLineItemQuantities]);

  const handleExpanded = (orderId: string, quantity: number) => {
    if (!(quantity < 2)) {
      const newExpanded = { ...expanded };
      newExpanded[orderId] = !newExpanded[orderId];
      setExpanded(newExpanded);
    }
  };

  return (
    <>
      <Box
        padding={'4px 8px 4px 8px'}
        bgcolor={headerColor}
        display={'flex'}
        justifyContent={'center'}
        marginBottom={'16px'}
      >
        <Overline size="md" color={'white'}>
          {' '}
          PACKAGE #{packageNumber}{' '}
        </Overline>
      </Box>
      {products?.map((item, index) => {
        const orderId = item?.orderLineItemId;
        const parentChecked = checkedParents[orderId] || false;
        const stockLocation =
          item?.orderLineItem?.variant?.inventoryItem?.locationInventories?.nodes?.[0]?.stockLocation;
        const childrenChecked = Array.from(
          { length: item?.quantity || 0 },
          (_, i) => checkedChildren[`${orderId}-${i}`] || false
        );
        return (
          <Box key={index} display="flex" flexDirection="column" padding={'16px'}>
            <Box
              key={`box-${orderId}`}
              display="flex"
              justifyContent="space-between"
              paddingLeft="16px"
              paddingRight="5px"
              borderRadius="4px 4px 0 0"
            >
              <Box display="flex">
                {item?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc ? (
                  <ProductImage
                    src={item?.orderLineItem?.variant?.product?.defaultImage?.thumbnailSrc || ''}
                    alt=""
                    height={64}
                    width={64}
                  />
                ) : (
                  <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
                )}
                <Box marginLeft="16px">
                  <Typography fontWeight={600}>{item?.orderLineItem?.name}</Typography>
                  {item?.orderLineItem?.variant && (
                    <Typography variant="body2" mr={'4px'}>
                      {item.orderLineItem.variant.optionValues?.nodes?.find(
                        (node: any) => (node as { __typename?: string })?.__typename === 'ColorOptionValue'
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
                            (
                              item.orderLineItem.variant.optionValues.nodes.find(
                                (node: any) => (node as { __typename?: string })?.__typename === 'ColorOptionValue'
                              ) as { label?: string }
                            )?.label
                          }
                          {', '}
                        </>
                      )}
                      {item.orderLineItem.variant.optionValues?.nodes?.find(
                        (node: any) => (node as { __typename?: string })?.__typename === 'TextOptionValue'
                      )?.label || ''}
                    </Typography>
                  )}
                  <Typography>
                    {stockLocation && (stockLocation.storageLocation1 || stockLocation.storageLocation2) && (
                      <>
                        {[
                          stockLocation.storageLocationType2 === 'OTHER'
                            ? stockLocation.storageLocation2
                            : stockLocation.storageLocation2 &&
                              `${stockLocation.storageLocationType2
                                .charAt(0)
                                .toUpperCase()}${stockLocation.storageLocationType2.slice(1).toLowerCase()}: ${
                                stockLocation.storageLocation2
                              }`,
                          stockLocation.storageLocationType1 === 'OTHER'
                            ? stockLocation.storageLocation1
                            : stockLocation.storageLocation1 &&
                              `${stockLocation.storageLocationType1
                                .charAt(0)
                                .toUpperCase()}${stockLocation.storageLocationType1.slice(1).toLowerCase()}: ${
                                stockLocation.storageLocation1
                              }`
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      </>
                    )}
                  </Typography>
                </Box>
              </Box>

              <ParentChildCheckbox
                checked={parentChecked}
                childrenChecked={childrenChecked}
                handleChangeParent={() => handleChangeParent(item?.orderLineItemId || '')}
              />
            </Box>
            <Box
              key={`expanded-box-${orderId}`}
              display="flex"
              justifyContent="space-between"
              width="185px"
              alignSelf="flex-end"
              paddingLeft="16px"
              paddingRight="16px"
              height="40px"
              bgcolor={colors.gray10}
              alignItems="center"
              borderBottom={`1px solid ${colors.gray300}`}
              onClick={() => handleExpanded(orderId, item?.quantity)}
            >
              <Typography fontSize="16px" fontWeight={600}>
                {item?.quantity} Items
              </Typography>
              {!(item?.quantity < 2) ? expanded[orderId] ? <ExpandLess /> : <ExpandMore /> : ''}
              <Typography fontSize="16px" fontWeight={600} color={colors.gray800}>
                {childrenChecked.filter((c) => c).length} of {item?.quantity}
              </Typography>
            </Box>
            {expanded[orderId] && (
              <Stack
                key={`stack-${orderId}`}
                direction="column"
                display="flex"
                alignItems="flex-end"
                paddingRight="32px"
              >
                {[...Array(item?.quantity)].map((_, childIndex) => (
                  <Box key={`container-${orderId}-${childIndex}`}>
                    <FormControlLabel
                      key={`control-${orderId}-${childIndex}`}
                      label=""
                      labelPlacement="start"
                      control={
                        <StyledCheckbox
                          checked={childrenChecked[childIndex]}
                          onChange={() => handleChangeChild(orderId || '', childIndex)}
                        />
                      }
                    />
                    {childIndex !== length && <CheckboxDivider />}
                  </Box>
                ))}
              </Stack>
            )}
            {products?.length !== index + 1 && <ProductDivider />}
          </Box>
        );
      })}
    </>
  );
};

export default ItemsToPack;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;
const ProductDivider = styled(Divider)`
  margin: 16px 0;
  border-color: ${colorTokens.borderDefault};
`;
const CheckboxDivider = styled(Divider)`
  margin-bottom: 8px;
  width: 60px;
  position: absolute;
  right: 30px;
  border-color: ${colorTokens.borderDefault};
`;
