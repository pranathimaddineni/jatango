import React, { FC, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ParentChildCheckbox, { StyledCheckbox } from '../Checkbox/ParentChildCheckbox';
import Image from 'next/image';
import { FulfilmentStatus, OrderLineItemQuantitiesInput, ShopOrderDetailsFragment } from '@/api/index';
import { colorTokens } from '../../theme/color-tokens';
import ColorBox from '../../componentsV2/ColorBox';

interface UpdatePickedItemsProps {
  shopOrder: ShopOrderDetailsFragment | null;
  setProgress: (value: number) => void;
  setLineItemQuantities?: (data: OrderLineItemQuantitiesInput[]) => void;
}

const UpdatePickedItems: FC<UpdatePickedItemsProps> = ({ shopOrder, setProgress, setLineItemQuantities }) => {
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
          pickedQuantity: item.status === 'PICKED' ? item.quantity : 0,
          NotStartedQuantity: item.status === FulfilmentStatus.NOT_STARTED ? item.quantity : 0
        });
      }
      return acc;
    }, []);

  const products = groupItems(
    shopOrder?.orderFulfilmentlineItems?.nodes?.filter(
      (node) => node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.NOT_STARTED
    )
  );

  const initialCheckedParents: { [key: string]: boolean } = {};
  const initialCheckedChildren: { [key: string]: boolean } = {};

  products?.forEach((product) => {
    const orderId = product?.orderLineItemId;

    if (orderId) {
      initialCheckedParents[orderId] = product.pickedQuantity > 0;
      [...Array(product.packedQuantity)].forEach((_, index) => {
        initialCheckedChildren[`${orderId}-${index}`] = true;
      });

      [...Array(product.pickedQuantity)].forEach((_, index) => {
        initialCheckedChildren[`${orderId}-${index}`] = true;
      });
    }
  });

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

  // const getLineItemQuantities = (parents: { [x: string]: boolean }, children: { [x: string]: boolean }) => {
  //   const lineItemQuantities = Object.keys(parents)
  //     .filter((parentKey) => {
  //       return Object.keys(children).some((childKey) => childKey.startsWith(parentKey) && children[childKey]);
  //     })
  //     .map((parentKey) => {
  //       const quantity = Object.keys(children).filter(
  //         (childKey) => childKey.startsWith(parentKey) && children[childKey]
  //       ).length;

  //       return {
  //         orderLineItemId: parentKey,
  //         quantity: quantity
  //       };
  //     });

  //   return lineItemQuantities;
  // };

  const getLineItemQuantities = (parents: { [key: string]: boolean }, children: { [key: string]: boolean }) => {
    const lineItemQuantities = Object.keys(parents).map((parentKey) => {
      const childKeys = Object.keys(children).filter((childKey) => childKey.startsWith(parentKey));
      const checkedChildrenCount = childKeys.reduce((count, childKey) => {
        return count + (children[childKey] ? 1 : 0);
      }, 0);

      const hadInitialCheckedChildren = Object.keys(initialCheckedChildren).some(
        (initialChildKey) => initialChildKey.startsWith(parentKey) && initialCheckedChildren[initialChildKey]
      );

      if (checkedChildrenCount === 0 && hadInitialCheckedChildren) {
        return {
          orderLineItemId: parentKey,
          quantity: 0
        };
      }
      return {
        orderLineItemId: parentKey,
        quantity: checkedChildrenCount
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

  useEffect(() => {
    if (checkedChildren) {
      setProgress(Object.values(checkedChildren).filter((value) => value === true).length);
    }
  }, [checkedChildren]);

  return (
    <>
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
          <Box key={index} display="flex" flexDirection="column">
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
                    alt={'product-image'}
                    height={64}
                    width={64}
                  />
                ) : (
                  <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
                )}
                <Box marginLeft="16px">
                  <Typography fontWeight={600}>{item?.orderLineItem?.name}</Typography>

                  {item?.orderLineItem?.variant && (
                    <Typography variant="body2" mr={'8px'}>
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
              {!(item?.quantity < 2) ? expanded[orderId] ? <ExpandLessIcon /> : <ExpandMoreIcon /> : ''}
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
                    {childIndex !== item.quantity - 1 && <CheckboxDivider />}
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

export default UpdatePickedItems;

const ProductImage = styled(Image)`
  border-radius: 8px;
`;
const ProductDivider = styled(Divider)`
  margin: 16px 0;
  border-color: ${colorTokens.borderDefault};
`;
const CheckboxDivider = styled(Divider)`
  margin-bottom: 8px;
  width: 80px;
  position: absolute;
  border-color: ${colorTokens.borderDefault};
`;
