import Box from '@mui/material/Box';
import React, { useState, useRef, useEffect, Children, ReactNode } from 'react';

interface MultiItemSliderProps {
  slidesToShow: number;
  slidesToScroll: number;
  gap: number;
  padding: number;
  children: ReactNode;
}

const MultiItemSlider: React.FC<MultiItemSliderProps> = ({
  slidesToShow,
  slidesToScroll,
  gap = 0,
  padding = 0,
  children
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState(0);

  const dragThreshold = 50;

  useEffect(() => {
    const updateSlideWidth = () => {
      if (sliderRef.current) {
        const containerWidth = sliderRef.current.offsetWidth;
        const totalGapWidth = (slidesToShow - 1) * gap;
        setSlideWidth((containerWidth - totalGapWidth - 2 * padding) / slidesToShow);
      }
    };

    const resizeObserver = new ResizeObserver(updateSlideWidth);
    if (sliderRef.current) resizeObserver.observe(sliderRef.current);

    updateSlideWidth();

    return () => resizeObserver.disconnect();
  }, [slidesToShow, gap, padding]);

  const handleDragStart = (clientX: number) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(clientX);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging || !sliderRef.current) return;
    const x = clientX - startX;
    sliderRef.current.scrollLeft = scrollLeft - x;
  };

  const handleDragEnd = (endX: number) => {
    if (!sliderRef.current) return;
    setIsDragging(false);

    const dragDistance = endX - startX;

    if (Math.abs(dragDistance) > dragThreshold) {
      const scrollDirection = dragDistance < 0 ? 1 : -1;
      const scrollSlides = scrollDirection * slidesToScroll;
      const currentIndex = Math.round(sliderRef.current.scrollLeft / (slideWidth + gap));
      const maxIndex = Math.max(0, Children.count(children) - slidesToShow);
      let targetIndex = currentIndex + scrollSlides;

      targetIndex = Math.min(Math.max(0, targetIndex), maxIndex);

      sliderRef.current.scrollTo({
        left: targetIndex * (slideWidth + gap),
        behavior: 'smooth'
      });
    } else {
      const nearestIndex = Math.round(sliderRef.current.scrollLeft / (slideWidth + gap));
      sliderRef.current.scrollTo({
        left: nearestIndex * (slideWidth + gap),
        behavior: 'smooth'
      });
    }
  };

  // Ensure last item is fully visible by setting the correct max scroll position
  useEffect(() => {
    if (sliderRef.current) {
      const maxScrollLeft = (Children.count(children) - slidesToShow) * (slideWidth + gap);
      if (sliderRef.current.scrollLeft > maxScrollLeft) {
        sliderRef.current.scrollLeft = maxScrollLeft;
      }
    }
  }, [slideWidth, slidesToShow, gap, children]);

  const handleMouseDown = (e: React.MouseEvent) => handleDragStart(e.clientX);
  const handleMouseMove = (e: React.MouseEvent) => handleDragMove(e.clientX);
  const handleMouseUp = (e: React.MouseEvent) => handleDragEnd(e.clientX);

  const handleTouchStart = (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleDragMove(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => handleDragEnd(e.changedTouches[0].clientX);

  const containerStyle = {
    overflow: 'hidden',
    cursor: isDragging ? 'grabbing' : 'grab',
    width: '100%'
  } as React.CSSProperties;

  const sliderStyle = {
    display: 'flex',
    gap: `${gap}px`,
    padding: `0 ${padding}px`,
    transition: isDragging ? 'none' : 'scroll 0.3s ease'
  } as React.CSSProperties;

  const slideStyle = {
    flex: `0 0 ${slideWidth}px`,
    boxSizing: 'border-box' as const,
    textAlign: 'center' as const
  };

  return (
    <Box
      style={containerStyle}
      ref={sliderRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <Box style={sliderStyle}>
        {Children.map(children, (child, index) => (
          <Box key={index} style={slideStyle}>
            {child}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default MultiItemSlider;
