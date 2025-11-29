import React from 'react';
import BottomSheet from './Dialogs/BottomSheet';
import { Box, Divider, Stack } from '@mui/material';
import { colors } from '../theme/colors';
import { Paragraph } from '../theme/text-variants';
import GrayBoxIcon from '../img/graybox.svg';
import GrayFeedIcon from '../img/grayfeed.svg';
import DeleteRed from '../img/trash-full.svg';


interface PackageOptionsBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onVoidLabel: () => void;
  onPrintLabel: () => void;
  onPrintPackagePackingSlip: () => void; //remove ? after implmenting it
}

const PackageOptionsBottomSheet: React.FC<PackageOptionsBottomSheetProps> = ({
  isOpen,
  onClose,
  onVoidLabel,
  onPrintLabel,
  onPrintPackagePackingSlip
}) => {
 
  const packageOptionsMenu = [
    {
      icon:<GrayFeedIcon fontSize="medium" />,
      divider: true,
      text: 'Print Packing Slip',
      onclick: { onPrintPackagePackingSlip },
      color: colors.black
    },
    {
      icon: <GrayBoxIcon fontSize="medium" />,
      divider: true,
      text: 'Print Shipping label',
      onclick: { onPrintLabel },

      color: colors.black
    },
    {
      icon: <DeleteRed fontSize="medium" />,
      divider: true,
      text: 'Void Shipping label',
      onclick: { onVoidLabel },
      color: colors.red600
    }
  ];
  return (
    <BottomSheet open={isOpen} onClose={onClose} bodyColor={colors.white}>
      {packageOptionsMenu?.map((item, index) => {
        return (
          <>
            <Stack
              direction={'row'}
              spacing={'15px'}
              color={item?.color}
              padding={'24px 16px 24px 16px'}
              onClick={(event) => {
                if (item?.onclick?.onPrintLabel) {
                  item.onclick.onPrintLabel();
                } else if (item?.onclick?.onVoidLabel) {
                  item.onclick.onVoidLabel();
                }else if (item?.onclick?.onPrintPackagePackingSlip){
                  item.onclick.onPrintPackagePackingSlip();
                }
              }}
              key={index}
            >
              <Box pt={0.5}>
              {item?.icon}

              </Box>
              {/* {item?.icon} */}
              <Paragraph size="md" color={item?.color}>
                {item.text}
              </Paragraph>
            </Stack>
            {item?.divider && <Divider />}
          </>
        );
      })}
    </BottomSheet>
  );
};

export default PackageOptionsBottomSheet;
