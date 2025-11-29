import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { Dispatch, FC, SetStateAction } from 'react';
import { Paragraph } from '../../theme/text-variants';
import { colors } from '../../theme/colors';
import GhostButton from '../buttons/GhostButton';
import OutlineButton from '../buttons/OutlineButton';
import { ShopOrderDetailsFragment } from '../../api';

interface AddItemsProps {
  shopOrder: ShopOrderDetailsFragment | null;
  setFormState: Dispatch<SetStateAction<any>>;
  setPackedItems: Dispatch<SetStateAction<any>>;
  setDisablePackageAddition: Dispatch<SetStateAction<boolean>>;
}

const AddItems: FC<AddItemsProps> = ({ shopOrder, setFormState, setPackedItems, setDisablePackageAddition }) => {
  const packAllItems = (
    shopOrder: ShopOrderDetailsFragment | null,
    setFormState: Dispatch<SetStateAction<any>>,
    setPackedItems: Dispatch<SetStateAction<any>>,
    setDisablePackageAddition: Dispatch<SetStateAction<boolean>>
  ) => {
    if (shopOrder?.orderLineItems?.nodes) {
      const itemsArray = shopOrder?.orderLineItems?.nodes;
      itemsArray.map((item) => {
        const unit = item.variant.inventoryItem?.weight?.unit;
        const value = item.variant.inventoryItem?.weight?.value;
        let convertedUnit: string;
        switch (unit) {
          case 'OUNCES':
            convertedUnit = 'oz';
            break;
          case 'POUNDS':
            convertedUnit = 'lbs';
            break;
          default:
            convertedUnit = 'kg';
            break;
        }
        setFormState((prev: any) => {
          return {
            ...prev,
            weightValues: {
              ...prev.weightValues,
              [convertedUnit]: `${+prev.weightValues[convertedUnit] + (value as number)}`,
              lbs: convertedUnit === 'oz' ? '0' : prev.weightValues.lbs
            }
          };
        });
      });
      setDisablePackageAddition?.(true);
      setPackedItems(itemsArray);
    }
  };
  return (
    <Stack mt="16px" spacing="8px">
      <Paragraph size="md" color={colors.black}>
        *Items
      </Paragraph>
      <Paragraph size="xs">Add all items or the individual items you want to include in this package.</Paragraph>
      <UploadArea>
        <Stack direction="row" columnGap="8px">
          <GhostButton>Select Items</GhostButton>
          <OutlineButton
            onClick={() => packAllItems(shopOrder, setFormState, setPackedItems, setDisablePackageAddition)}
          >
            Add All Items
          </OutlineButton>
        </Stack>
      </UploadArea>
    </Stack>
  );
};

export default AddItems;

const UploadArea = styled(Box)(() => ({
  height: '120px',
  width: '100%',
  backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23D4D7E8' stroke-width='4' stroke-dasharray='10%2c10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
  borderRadius: '8px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}));