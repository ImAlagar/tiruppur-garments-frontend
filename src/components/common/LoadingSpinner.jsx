import React from 'react';

const LoadingSpinner = ({ size = 'medium', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-8 h-8 border-3',
    medium: 'w-12 h-12 border-4',
    large: 'w-16 h-16 border-6'
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] w-full p-8">
      <div className={`${sizeClasses[size]} border-gray-200 border-t-blue-500 rounded-full animate-spin`}></div>
      {text && <p className="mt-4 text-gray-600 text-sm font-medium">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;