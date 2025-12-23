import React from 'react'
import { useLocation } from 'react-router-dom';
import Header from '../header/Header';
import AdminHeader from '../admin/auth/AdminHeader';

const AppHeader = () => {
  const location = useLocation();
  
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  // Don't show header on login pages
  if (location.pathname.includes('/login') || location.pathname.includes('/register') || location.pathname.includes('/forgot-password') || location.pathname.includes('/reset-password')) {
    return null;
  }

    if (isAdminRoute &&  isAdmin) {
    return <AdminHeader/>;
  }
 return <Header />;
}

export default AppHeader