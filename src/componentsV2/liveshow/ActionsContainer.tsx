import Stack from '@mui/material/Stack';
import ShareIcon from '@/img/share.svg';
import IconButton from '../buttons/IconButtons/IconButton';
import React from 'react';
import { Paragraph } from '../../theme/text-variants';
import { colors } from '../../theme/colors';

const ActionsContainer = () => {
  return (
    <Stack position="fixed" right="16px" bottom="24px" zIndex={6000}>
      <IconButton size="large">
        <Stack alignItems="center">
          <ShareIcon />
          <Paragraph size="2xs" fontWeight="bold" textAlign="center" color={colors.white}>
            Share
          </Paragraph>
        </Stack>
      </IconButton>
    </Stack>
  );
};

export default ActionsContainer;
