import React, { useState, FC, SetStateAction, Dispatch } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colors } from '../../../theme/colors';
import { shadows } from '../../../theme/shadows';
import { Overline } from '../../../theme/text-variants';
import PackageCardForm from '../../../componentsV2/forms/PackageCardForm';
import ClearIcon from '@mui/icons-material/Clear';
import SelectPackage from './SelectPackage';

interface PackageCardProps {
  setPackages: Dispatch<SetStateAction<any>>;
  packages: any[];
  deleteIcon?: boolean;
  removePackage?: (packageNumber: string) => void;
  uniquePackage: any;
  refetch?: () => void;
}
const PackageCard: FC<PackageCardProps> = ({
  setPackages,
  packages,
  deleteIcon,
  removePackage,
  uniquePackage,
  refetch
}) => {
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const headerColors = [colors.green600, colors.blue500, colors.orange600];
  const headerColor = headerColors[(parseInt(uniquePackage?.number as string) - 1) % headerColors.length];

  return (
    <PackageContainer>
      <PackageHeader headerColor={headerColor}>
        <Overline color={colors.white} size="md">
          PACKAGE #{uniquePackage?.number}
        </Overline>
        {deleteIcon && (
          <DeletePackageIcon
            onClick={() => {
              removePackage?.(uniquePackage?.orderPackageId);
            }}
          />
        )}
      </PackageHeader>
      <PackageBody spacing="16px">
        <PackageCardForm
          refetch={refetch}
          headerColor={headerColor}
          setOpenBottomSheet={setOpenBottomSheet}
          packages={packages}
          setPackages={setPackages}
          uniquePackage={uniquePackage}
        />
      </PackageBody>
      <SelectPackage
        packages={packages}
        setPackages={setPackages}
        openBottomSheet={openBottomSheet}
        setOpenBottomSheet={setOpenBottomSheet}
      />
    </PackageContainer>
  );
};

export default PackageCard;

const PackageContainer = styled(Box)`
  border: 1px solid #d4d7e7;
  border-radius: 8px;
  ${shadows.shadow2};
  margin-bottom: 16px;
  overflow: hidden;
`;

const PackageBody = styled(Stack)`
  padding: 16px;
`;

const PackageHeader = styled(Box)<{ headerColor: string }>`
  box-sizing: border-box;
  min-height: 40px;
  background-color: ${(props) => props.headerColor};
  padding: 0px 16px 0px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DeletePackageIcon = styled(ClearIcon)(() => ({
  fill: colors.white,
  width: '24px',
  height: '24px'
}));
