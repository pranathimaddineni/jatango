import React, { FC, useCallback, useLayoutEffect, useState } from 'react';
import { Body2, HStack, InputGroupProps, VStack } from '@jatango/design';
import { Copy } from '@jatango/icons';
import copy from 'copy-to-clipboard';
import { toast } from 'react-toastify';
import { zIndex } from 'styled-system';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { createTheme, ThemeProvider } from '@mui/material';

const theme = createTheme({});

export type ShowLinkProps = InputGroupProps & {
  shopSlug: string;
  showSlug: string;
  onLinkCopy?: () => void;
};

const ShowLink: FC<ShowLinkProps> = ({ shopSlug, showSlug, onLinkCopy, ...props }) => {
  const [link, setLink] = useState<string>('');

  useLayoutEffect(() => {
    setLink(`${window.location.host}/live/${shopSlug}/${showSlug}`);
  });

  const onCopy = useCallback(
    (e: React.MouseEvent<any, MouseEvent>) => {
      e.preventDefault();
      if (copy(link)) {
        onLinkCopy?.();
      }
    },
    [link]
  );

  return (
    <>
      <HStack onClick={onCopy} cursor="pointer" alignItems="center" height="2rem" px="1rem" minWidth="0" {...props}>
        <Body2 flex="1" overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis">
          {link}
        </Body2>
        <Copy />
      </HStack>
    </>
  );
};

export default ShowLink;
