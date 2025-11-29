import React, { FC } from 'react';
import { Flex, Caption, FlexProps, Stack, Box } from '@jatango/design';
import { format } from 'date-fns';
import Link from 'next/link';

export type LegalFooterProps = FlexProps;

const LegalFooter: FC<LegalFooterProps> = (props) => (
  <Flex flex="1" py="1.5rem" {...props}>
    <Caption color="gray.700" mr="auto">
      &copy; {format(Date.now(), 'yyyy')} Jatango, LLC.
    </Caption>
    <Stack direction="row">
      <Box cursor="pointer">
        <Link href="/legal/terms">
          <Caption color="gray.700">Terms of Service</Caption>
        </Link>
      </Box>
      <Box cursor="pointer">
        <Link href="/legal/privacy">
          <Caption color="gray.700">Privacy</Caption>
        </Link>
      </Box>
    </Stack>
  </Flex>
);

export default LegalFooter;
