import React, { Suspense } from 'react';
import LoadingSpinner from "../components/common/LoadingSpinner";

// Lazy load heavy components
const SliderContainer = React.lazy(() => import("../components/slider/SliderContainer"));
const CategorySection = React.lazy(() => import("../components/categories/CategorySection"));

const Home = () => {
  return (
    <div className="home-page min-h-screen">
      {/* Hero Slider Section with loading state */}
      <section className="hero-slider mb-8">
        <Suspense fallback={
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <LoadingSpinner text="Loading slider..." />
          </div>
        }>
          <SliderContainer />
        </Suspense>
      </section>
      
      {/* Categories Section with loading state */}
      <section className="categories-section">
        <Suspense fallback={
          <div className="py-8">
            <LoadingSpinner text="Loading categories..." />
          </div>
        }>
          <CategorySection />
        </Suspense>
      </section>
    </div>
  );
};

export default Home;