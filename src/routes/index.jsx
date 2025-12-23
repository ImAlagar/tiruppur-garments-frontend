import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from 'react';
import LoadingSpinner from "../components/common/LoadingSpinner";
import Unauthorized from "../pages/Unauthorized";
import ProtectedRoute from "../auth/ProtectedRoute";
import MainLayout from "../layouts/MainLayout";

// Lazy load all page components
const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/general/About"));
const Contact = lazy(() => import("../pages/general/Contact"));
const UserLogin = lazy(() => import("../pages/auth/UserLogin"));
const AdminLogin = lazy(() => import("../pages/auth/AdminLogin"));
const WholesalerLogin = lazy(() => import("../pages/auth/WholesalerLogin"));
const AdminDashboard = lazy(() => import("../pages/dashboards/admin/AdminDashboard"));
const SearchPage = lazy(() => import("../pages/SearchPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Unauthorized />,
    children: [
      // Public Routes with lazy loading
      {
        index: true,
        element: (
          <Suspense 
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="large" text="Loading Home..." />
              </div>
            }
          >
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/about-us",
        element: (
          <Suspense fallback={<LoadingSpinner text="Loading About..." />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<LoadingSpinner text="Loading Contact..." />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "/search",
        element: (
          <Suspense fallback={<LoadingSpinner text="Searching..." />}>
            <SearchPage />
          </Suspense>
        ),
      },
    ]
  },
 
  { 
    path: "/login",
    element: (
      <Suspense fallback={<LoadingSpinner text="Loading Login..." />}>
        <UserLogin />
      </Suspense>
    )
  },
  {
    path: "/admin/login",
    element: (
      <Suspense fallback={<LoadingSpinner text="Loading Admin Login..." />}>
        <AdminLogin />
      </Suspense>
    )
  },
  {
    path: "/wholesaler/login",
    element: (
      <Suspense fallback={<LoadingSpinner text="Loading Wholesaler Login..." />}>
        <WholesalerLogin />
      </Suspense>
    )
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute allowedRoles={["ADMIN"]}>
        <Suspense 
          fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
              <LoadingSpinner size="large" text="Loading Dashboard..." />
            </div>
          }
        >
          <AdminDashboard />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  { path: "/unauthorized", element: <Unauthorized /> },
]);