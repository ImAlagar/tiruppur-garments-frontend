// src/hooks/useSlider.js
import { useState, useEffect, useCallback } from 'react';
import { sliderApi } from '../api/slider.api';

export const useSlider = () => {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fetch active sliders
  const fetchActiveSliders = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await sliderApi.getActiveSliders();
      if (response.data.success) {
        setSliders(response.data.data);
      } else {
        throw new Error('Failed to fetch sliders');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching sliders');
      console.error('Slider fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-rotate slides
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => 
      prev === sliders.length - 1 ? 0 : prev + 1
    );
  }, [sliders.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => 
      prev === 0 ? sliders.length - 1 : prev - 1
    );
  }, [sliders.length]);

  // Go to specific slide
  const goToSlide = useCallback((index) => {
    if (index >= 0 && index < sliders.length) {
      setCurrentSlide(index);
    }
  }, [sliders.length]);

  // Auto-play functionality
  useEffect(() => {
    if (sliders.length > 1) {
      const interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
      return () => clearInterval(interval);
    }
  }, [sliders.length, nextSlide]);

  // Fetch sliders on mount
  useEffect(() => {
    fetchActiveSliders();
  }, [fetchActiveSliders]);

  return {
    sliders,
    loading,
    error,
    currentSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    refreshSliders: fetchActiveSliders,
  };
};