import React, { Component } from 'react';
import LoadingSpinner from './LoadingSpinner';

class LoadingBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      isLoading: false 
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Component loading error:', error, errorInfo);
  }

  componentDidMount() {
    // Simulate minimum loading time for better UX
    this.setState({ isLoading: true });
    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 300); // Minimum 300ms loading state
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <div className="text-red-500 mb-4">⚠️ Failed to load component</div>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      );
    }

    if (this.state.isLoading) {
      return (
        <div className="p-4">
          <LoadingSpinner size="medium" text="Loading component..." />
        </div>
      );
    }

    return this.props.children;
  }
}

export default LoadingBoundary;