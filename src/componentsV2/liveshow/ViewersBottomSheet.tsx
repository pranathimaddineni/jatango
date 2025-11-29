import React, { FC } from 'react';
import BottomSheet from '@/components/Dialogs/BottomSheet';
import { BottomSheetProps } from '@/components/Dialogs/BottomSheet';
import Stack from '@mui/material/Stack';
import Input from '../inputs/Input';
import { colors } from '../../theme/colors';
import { Divider } from '@mui/material';
import ViewerCard from './ViewerCard';

// Mock Data
const viewers = [
  {
    name: 'Isabella Influencer',
    username: '@heyitsisy'
  },
  {
    name: 'Isabella Influencer',
    username: '@heyitsisy'
  },
  {
    name: 'Isabella Influencer',
    username: '@heyitsisy'
  },
  {
    name: 'Isabella Influencer',
    username: '@heyitsisy'
  },
  {
    name: 'Isabella Influencer',
    username: '@heyitsisy'
  }
];

const ViewersBottomSheet: FC<BottomSheetProps & { sellerView?: boolean }> = ({ sellerView=false, title, ...props }) => {
  return (
    <BottomSheet
      {...props}
      title={title ?? "Viewers"}
      fullScreen
      bodyColor={colors.white}
      fixedContent={
        <Stack>
          <Input label="Search" placeholder="Search by name" shrinkLabel margin="0" />
        </Stack>
      }
      contentPadding="0px"
    >
      <Divider />
      {viewers.map((viewer, index) => (
        <>
          <ViewerCard key={index} viewer={viewer} sellerView={sellerView}/>
          <Divider />
        </>
      ))}
    </BottomSheet>
  );
};

export default ViewersBottomSheet;
