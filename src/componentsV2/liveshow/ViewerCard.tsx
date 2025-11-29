import React, { FC } from 'react';
import Stack from '@mui/material/Stack';
import { Paragraph } from '../../theme/text-variants';
import { colors } from '../../theme/colors';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import Avatar from '@mui/material/Avatar';

interface ViewerCardProps {
  sellerView?: boolean;
  viewer: {
    name: string;
    username: string;
  };
}

const ViewerCard: FC<ViewerCardProps> = ({ viewer: { name, username }, sellerView = false }) => {
  return (
    <Stack p="8px 16px" direction="row" gap="16px">
      <Avatar />
      <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%">
        <Stack>
          <Paragraph size="md" color={colors.black}>
            {name}
          </Paragraph>
          <Paragraph size="xs">{username}</Paragraph>
        </Stack>
        {sellerView && <MoreVertRoundedIcon />}
      </Stack>
    </Stack>
  );
};

export default ViewerCard;
