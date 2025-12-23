// src/components/Slider/SliderContainer.jsx
import React from 'react';
import Slider from './Slider';
import { useSlider } from '../../hooks/useSlider';

const SliderContainer = () => {
  const {
    sliders,
    loading,
    error,
    currentSlide,
    nextSlide,
    prevSlide,
    goToSlide,
  } = useSlider();

  return (
    <Slider
      sliders={sliders}
      currentSlide={currentSlide}
      loading={loading}
      error={error}
      onNext={nextSlide}
      onPrev={prevSlide}
      onDotClick={goToSlide}
      autoPlay={true}
    />
  );
};

export default SliderContainer;