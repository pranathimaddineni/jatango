import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import ButtonGroup from '@mui/material/ButtonGroup';
import { styled } from '@mui/material/styles';

import { FC, ReactNode, useEffect, useState } from 'react';
import { colors } from '../../theme/colors';

interface SegmentedButtonProps {
  left: ReactNode | string;
  right: ReactNode | string;
  leftOnClick?: () => void;
  rightOnClick?: () => void;
  selected?: 'left' | 'right';
  margin?: string, 
}

const SegmentedButton: FC<SegmentedButtonProps> = ({ left, right, leftOnClick, rightOnClick, selected, margin }) => {
  const [activeButton, setActiveButton] = useState<'left' | 'right'>('left');

  useEffect(() => {
    if (selected) {
      setActiveButton(selected);
      if (selected == 'left') {
        leftOnClick?.();
      } else if (selected == 'right') {
        rightOnClick?.();
      }
    }
  }, [selected]);

  const handleActiveButton = (buttonSide: 'left' | 'right') => {
    if (buttonSide === 'left') {
      leftOnClick?.();
      setActiveButton('left');
    } else {
      rightOnClick?.();
      setActiveButton('right');
    }
  };

  return (
    <Box display="flex" justifyContent="center" m={margin ? margin : "24px 0"}>
      <StyledButtonGroup>
        <LeftButton
          activeButton={activeButton === 'left'}
          onClick={() => {
            handleActiveButton('left');
          }}
        >
          {left}
        </LeftButton>
        <RightButton
          activeButton={activeButton === 'right'}
          onClick={() => {
            handleActiveButton('right');
          }}
        >
          {right}
        </RightButton>
      </StyledButtonGroup>
    </Box>
  );
};

export default SegmentedButton;

const StyledButtonGroup = styled(ButtonGroup)`
  min-width: 208px;
`;

const LeftButton = styled(ButtonBase)<{ activeButton: boolean }>`
  font-family: Poppins;
  border: 1px solid ${colors.purple500};
  background-color: ${(props) => (props.activeButton ? colors.purple500 : 'transparent')};
  color: ${(props) => (props.activeButton ? colors.white : colors.purple500)};
  font-weight: bold;
  border-radius: 8px 0 0 8px;
  padding: 13.5px;
  min-width: 104px;
`;

const RightButton = styled(ButtonBase)<{ activeButton: boolean }>`
  font-family: Poppins;
  border: 1px solid ${colors.purple500};
  background-color: ${(props) => (props.activeButton ? colors.purple500 : 'transparent')};
  color: ${(props) => (props.activeButton ? colors.white : colors.purple500)};
  font-weight: bold;
  border-radius: 0 8px 8px 0;
  padding: 13.5px;
  min-width: 104px;
`;
