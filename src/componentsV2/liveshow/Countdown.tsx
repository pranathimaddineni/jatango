import React, { useEffect, Dispatch, SetStateAction, FC, useState } from 'react';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import { colorTokens } from '@/theme/color-tokens';
import { Heading } from '@/theme/text-variants';

const theme = createTheme({});

interface CountdownProps {
  startingCount: number;
  started: boolean;
  start: Dispatch<SetStateAction<boolean>>;
  onCountdownEnd?: () => void;
}

const Countdown: FC<CountdownProps> = ({ startingCount, started, start, onCountdownEnd }) => {
  const [count, setCount] = useState(startingCount);

  useEffect(() => {
    // Makes sure countdown is reset if interrupted
    if (!started) {
      setCount(startingCount);
    }
  }, [started]);

  useEffect(() => {
    let interval: any;
    let timeout: any;

    if (started && count > 1) {
      interval = setInterval(() => {
        setCount((prevCount) => prevCount - 1);
      }, 1000);
    }

    if (count === 1) {
      clearInterval(interval); // Clear the interval when count reaches 1

      setTimeout(() => {
        start(false); // Stop the countdown
        onCountdownEnd?.();
      }, 1000);
    }

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    }; // Clear interval and timeout on component unmount
  }, [started, count]);

  return (
    <ThemeProvider theme={theme}>
      {started ? (
        <Container position="fixed" width="100%" height="calc(100%)" justifyContent="center" alignItems="center" zIndex="6000">
          <Heading margin="0" size="3xl" color={colorTokens.textOnImage}>
            {count}
          </Heading>
        </Container>
      ) : (
        <></>
      )}
    </ThemeProvider>
  );
};

export default Countdown;

const Container = styled(Stack)(() => ({
  backgroundColor: colorTokens.backgroundOverlay
}))
