import { Box, Typography, styled } from "@mui/material";
import LinearProgress from "@mui/material/LinearProgress";
import React from "react";
import { colors } from "../theme/colors";

interface ProgressTrackerProps {
  currentValue: number;
  totalCount: number;
  hideText?: boolean;
  containerStyle?: React.CSSProperties;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ 
  currentValue, 
  totalCount, 
  hideText, 
  containerStyle 
}) => {
  const calculateProgress = (): number => (currentValue / totalCount) * 100;

  return (
    <>
      <Container style={containerStyle}>
        <LinearProgressTracker variant="determinate" value={calculateProgress()} />
      </Container>
      {!hideText && <ProgressText>{currentValue} of {totalCount}</ProgressText>}
    </>
  );
};

export default ProgressTracker;

const Container = styled(Box)`
  padding: 0px 10px 10px 10px;
`;

const ProgressText = styled(Typography)`
  text-align: right;
  padding-right: 16px;
  margin-top: 0 !important;
`;

const LinearProgressTracker = styled(LinearProgress)`
  height: 8px;
  background-color: ${colors.gray100};
  border-radius: 5px;
  
  & .MuiLinearProgress-bar {
    border-radius: 5px;
    background-color: ${colors.purple500};
  }
`;