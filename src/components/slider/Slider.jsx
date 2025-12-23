// src/components/Slider/Slider.jsx
import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';

const Slider = ({ 
  sliders, 
  currentSlide, 
  loading, 
  error, 
  onNext, 
  onPrev, 
  onDotClick,
  autoPlay = true
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Auto-play
  useEffect(() => {
    if (!autoPlay || !sliders || sliders.length <= 1) return;
    
    const interval = setInterval(() => {
      onNext();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoPlay, sliders, onNext]);

  const preloadImages = useCallback(() => {
    if (!sliders) return;
    
    sliders.forEach(slider => {
      const img = new Image();
      img.src = isMobile ? (slider.image || slider.bgImage) : slider.bgImage;
      img.onload = () => setBgLoaded(true);
    });
  }, [sliders, isMobile]);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  if (loading) {
    return (
      <div className="w-full h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading slides...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center bg-red-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">⚠️ {error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!sliders || sliders.length === 0) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No slides available</p>
      </div>
    );
  }

  const currentSlider = sliders[currentSlide];
  const backgroundImage = isMobile 
    ? currentSlider.image || currentSlider.bgImage 
    : currentSlider.bgImage;

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden group">
      {/* Background Image with Loading State */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${bgLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <img
          src={backgroundImage}
          alt={currentSlider.title || 'Slider background'}
          loading="eager"
          width={1920}
          height={600}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onLoad={() => setBgLoaded(true)}
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Loading Skeleton */}
      {!bgLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
      )}

      {/* Content */}
      <div className={`absolute inset-0 z-10 flex items-center ${currentSlider.layout === 'right' ? 'justify-end' : currentSlider.layout === 'left' ? 'justify-start' : 'justify-center'}`}>
        <div className={`p-4 sm:p-8 max-w-2xl ${currentSlider.layout === 'right' ? 'text-right mr-8' : currentSlider.layout === 'left' ? 'text-left ml-8' : 'text-center'}`}>
          {currentSlider.subtitle && (
            <p className="text-white/90 font-semibold text-sm sm:text-base uppercase tracking-widest mb-2">
              {currentSlider.subtitle}
            </p>
          )}
          
          {currentSlider.title && (
            <h1 className="text-white text-2xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 drop-shadow-lg">
              {currentSlider.title}
            </h1>
          )}
          
          {currentSlider.description && (
            <p className="text-white/95 text-sm sm:text-lg mb-4 sm:mb-6 drop-shadow">
              {currentSlider.description}
            </p>
          )}
          
          {currentSlider.offerText && (
            <span className="inline-block bg-red-600 text-white font-bold px-4 py-2 rounded-lg mb-4 animate-pulse">
              {currentSlider.offerText}
            </span>
          )}
          
          {currentSlider.buttonText && currentSlider.buttonLink && (
            <a
              href={currentSlider.buttonLink}
              className="inline-block bg-white text-gray-900 font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {currentSlider.buttonText}
            </a>
          )}
        </div>
      </div>

      {/* Navigation */}
      {sliders.length > 1 && (
        <>
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all duration-300"
            aria-label="Previous slide"
          >
            ←
          </button>
          
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all duration-300"
            aria-label="Next slide"
          >
            →
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {sliders.map((_, index) => (
              <button
                key={index}
                onClick={() => onDotClick(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

Slider.propTypes = {
  sliders: PropTypes.array,
  currentSlide: PropTypes.number.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  onNext: PropTypes.func.isRequired,
  onPrev: PropTypes.func.isRequired,
  onDotClick: PropTypes.func.isRequired,
  autoPlay: PropTypes.bool,
};

export default Slider;