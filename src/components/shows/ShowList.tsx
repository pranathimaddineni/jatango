import React, { FC, useEffect, useState } from 'react';
import { Box, Flex, Spinner } from '@jatango/design';
import { ShowFragment } from '@/api';
import ShowItem from '@/components/shows/ShowItem';
import { InfiniteLoader, List } from 'react-virtualized';
import { ListProps } from 'react-virtualized/dist/es/List';

type ShowRow = {
  type: 'show';
  show: ShowFragment;
};

type LoadingRow = {
  type: 'loading';
};

type ShowListRow = ShowRow | LoadingRow;

const REM = 16;
const SHOW_SIZE = 6.5 * REM;
const LOADING_SIZE = 7 * REM;

export type ShowListProps = Omit<ListProps, 'rowHeight' | 'rowCount' | 'rowRenderer'> & {
  loading?: boolean;
  shows?: ShowFragment[];
  fetchMoreShows?: () => Promise<any>;
  hasMoreShows?: boolean;
  fetchingMoreShows?: boolean;
  onOpen?: (show: ShowFragment) => void;
};

const ShowList: FC<ShowListProps> = ({
  loading,
  shows = [],
  fetchMoreShows,
  hasMoreShows,
  fetchingMoreShows,
  onOpen,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  // Convert shows to rows
  const rows: ShowListRow[] = shows.map((show) => ({
    type: 'show',
    show
  }));
  if (hasMoreShows || fetchingMoreShows) rows.splice(rows.length, 0, { type: 'loading' });

  useEffect(() => {
    function updatePadding() {
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      const isFB = /FBAV/i.test(navigator.userAgent);
      if (isiPhone && isFB) {
        const reqHeight = window.innerHeight / 2 + 15;
        setScreenPadding(reqHeight);
      } else {
        setScreenPadding(70);
      }
    }

    updatePadding();
    window.addEventListener('resize', updatePadding);

    return () => {
      window.removeEventListener('resize', updatePadding);
    };
  }, []);

  return (
    <InfiniteLoader
      isRowLoaded={({ index }) => rows[index].type !== 'loading'}
      loadMoreRows={async () => {
        await fetchMoreShows?.();
      }}
      rowCount={rows.length}
      minimumBatchSize={1}
    >
      {({ onRowsRendered, registerChild }) => (
        <List
          style={{ paddingBottom: screenPadding }}
          ref={registerChild}
          {...(props as any)}
          rowCount={rows.length}
          rowHeight={({ index }) => {
            if (rows[index].type === 'loading') return LOADING_SIZE;
            return SHOW_SIZE;
          }}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style }) => {
            const row = rows[index];
            let content;

            if (row.type === 'show') {
              content = (
                <Box height={`${SHOW_SIZE}px`} px="0.5rem" py="0.25rem" width="100%">
                  <ShowItem show={row.show} onClick={() => onOpen?.(row.show)} />
                </Box>
              );
            } else {
              content = (
                <Flex height={`${LOADING_SIZE}px`} alignItems="center" justifyContent="center">
                  <Spinner size="3rem" colorScheme="primary" />
                </Flex>
              );
            }

            return (
              <Box key={key} style={style}>
                {content}
              </Box>
            );
          }}
        />
      )}
    </InfiniteLoader>
  );
};

export default ShowList;
