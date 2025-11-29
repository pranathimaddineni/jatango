import { FC, ReactNode } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from '@mui/material/styles';
import { colors } from '@/theme/colors';
import { Paragraph } from '@/theme/text-variants';

interface AccordianProps {
  data?: ReactNode;
  title?: string;
  border?: string;
  disableShadow?: boolean;
  onChange?: (expanded: boolean) => void;
  titleColor?: string;
}

const Accordian: FC<AccordianProps> = ({
  data,
  title,
  border,
  disableShadow = false,
  onChange,
  titleColor,
  ...props
}) => {
  return (
    <CustomAccordion border={border} disableShadow={disableShadow} {...props}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon color={title === 'CANCELED ITEMS' ? 'error' : 'inherit'} />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Paragraph
          size="md"
          fontWeight={'semibold'}
          color={titleColor || (title === 'CANCELED ITEMS' ? colors.red500 : colors.black)}
        >
          {title}
        </Paragraph>
      </AccordionSummary>
      <AccordionDetails>{data}</AccordionDetails>
    </CustomAccordion>
  );
};
export default Accordian;

const CustomAccordion = styled(Accordion)<{ border?: string; disableShadow: boolean }>`
  border: ${(props) => props.border || 'none'};
  box-shadow: ${({ disableShadow }) => (disableShadow ? 'none' : '0px 2px 8px 0px rgba(141, 143, 168, 0.22)')};
  &.MuiAccordion-root {
    border-radius: 10px;
  }
  &.MuiAccordion-root::before {
    display: none;
  }
`;
