import { Outlet } from "react-router-dom";
import AppHeader from "../components/layout/AppHeader";
import ScrollToTop from "../components/common/ScrollToTop";
import ScrollToTopButton from "../components/common/ScrollToTopButton";
import Footer from "../components/footer/Footer";
import { Suspense } from 'react';
import LoadingSpinner from "../components/common/LoadingSpinner";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      <ScrollToTop />
      <main className="flex-1">
        {/* Add suspense for smooth transitions */}
        <Suspense 
          fallback={
            <div className="py-20">
              <LoadingSpinner size="large" text="Loading content..." />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default MainLayout;