import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { ReactNode, FC } from 'react';
import ReactSlickSlider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css'; 

interface SliderProps {
  children?: ReactNode;
  carouselSettings?: { [key: string]: string | number | boolean };
  containerPadding?: string;
}

const Slider: FC<SliderProps> = ({ children, carouselSettings, containerPadding }) => {
  return (
    <Stack padding={containerPadding}>
      <StyledSlider {...carouselSettings}>{children}</StyledSlider>
    </Stack>
  );
};

export default Slider;

const StyledSlider = styled(ReactSlickSlider)`
  .slick-track {
    top: 0;
    left: 0;
    display: flex;
    align-items: flex-start;
    height: 100%;
  }
  .slick-slide {
    outline: none;
    border: none;
    border-image-color: transparent !important;
  }

  @media (min-height: 450px) {
    .slick-track {
      display: none;
    }
  }
`;
