import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import useAuth from '../hooks/useAuth';
import { toast } from 'react-toastify';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Close sidebar on route change (for mobile view)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  // Listen to auto-logout session expired event
  useEffect(() => {
    const handleSessionExpired = () => {
      toast.warn('Session expired due to inactivity. Logging out...', {
        position: 'top-right',
        autoClose: 5000,
        theme: 'colored'
      });
      navigate('/login');
    };

    window.addEventListener('session-expired', handleSessionExpired);
    return () => {
      window.removeEventListener('session-expired', handleSessionExpired);
    };
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const layoutStyle = {
    display: 'flex',
    minHeight: '100vh',
    position: 'relative',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    transition: 'background-color var(--transition-normal), color var(--transition-normal)'
  };

  const contentWrapperStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    marginLeft: '0', // Adjust dynamically based on viewport/sidebar in CSS
    transition: 'margin-left var(--transition-normal)'
  };

  const mainContentStyle = {
    flex: 1,
    padding: '24px',
    maxWidth: '1400px',
    width: '100%',
    margin: '0 auto'
  };

  return (
    <div style={layoutStyle}>
      <style>
        {`
          .content-wrapper {
            margin-left: var(--sidebar-width);
          }
          @media (max-width: 992px) {
            .content-wrapper {
              margin-left: 0;
            }
          }
        `}
      </style>
      
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Container */}
      <div className="content-wrapper" style={contentWrapperStyle}>
        <Navbar toggleSidebar={toggleSidebar} />
        
        <main style={mainContentStyle}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
