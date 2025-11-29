import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import CustomCard from '../cards/Card';
import { colors } from '../../theme/colors';
import { FC } from 'react';
import { Paragraph } from '@/theme/text-variants';

interface SupportProps {}

const Support: FC<SupportProps> = ({}) => {
  return (
    <Box paddingBottom={'80px'}>
      <Typography textAlign={'start'} variant="h6" color={colors.gray700} padding={'8px'}>
        SUPPORT
      </Typography>
      <CustomCard>
        <Paragraph fontWeight={'semibold'} size="lg">
          Have any questions?
        </Paragraph>
        <Paragraph fontWeight={'semibold'} size="lg">
          Please contact support:
        </Paragraph>
        <Paragraph size="lg">
          Email:{' '}
          <Link href="mailto:support@jatango.com" color={colors.purple500} underline="none">
            support@jatango.com{' '}
          </Link>
        </Paragraph>
        <Paragraph size="lg">
          Phone:{' '}
          <Link href="tel:+14405545304" color={colors.purple500} underline="none">
            (440) 554-5304
          </Link>
        </Paragraph>
        <Paragraph size="lg">
          Facebook Messenger:{' '}
          <Link href="https://m.me/JatangtoLive" target="_blank" color={colors.purple500} underline="none">
            @JatangtoLive
          </Link>
        </Paragraph>
      </CustomCard>
    </Box>
  );
};

export default Support;
