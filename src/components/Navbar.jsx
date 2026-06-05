import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { MdMenu } from 'react-icons/md';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ toggleSidebar }) => {
  const { userData } = useAuth();
  const location = useLocation();
  const [currentDate, setCurrentDate] = useState('');

  // Map route path to human-readable page titles
  const getPageTitle = () => {
    const path = location.pathname;
    switch (path) {
      case '/dashboard': return 'Dashboard Overview';
      case '/deposit': return 'Deposit Funds';
      case '/withdraw': return 'Withdraw Cash';
      case '/fast-cash': return 'Fast Cash Withdrawal';
      case '/transfer': return 'Fund Transfer';
      case '/statement': return 'Mini Statement';
      case '/balance': return 'Balance Enquiry';
      case '/change-pin': return 'Change ATM PIN';
      case '/profile': return 'User Profile';
      case '/settings': return 'Account Settings';
      default: return 'Apex Bank';
    }
  };

  useEffect(() => {
    const formatCurrentDate = () => {
      const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
      setCurrentDate(new Date().toLocaleDateString('en-IN', options));
    };
    formatCurrentDate();
  }, []);

  const navbarStyle = {
    height: '80px',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'var(--bg-glass)',
    backdropFilter: 'var(--glass-blur)',
    WebkitBackdropFilter: 'var(--glass-blur)',
    borderBottom: '1px solid var(--border-glass)',
    position: 'sticky',
    top: 0,
    zIndex: 900,
    transition: 'background var(--transition-normal), border var(--transition-normal)'
  };

  return (
    <>
      <style>
        {`
          .navbar-left {
            display: flex;
            align-items: center;
            gap: 16px;
          }

          .menu-toggle-btn {
            background: none;
            border: none;
            color: var(--text-primary);
            font-size: 26px;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
          }

          .navbar-title {
            font-size: 20px;
            font-weight: 700;
            color: var(--text-primary);
          }

          .navbar-right {
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .navbar-date {
            font-size: 14px;
            font-weight: 500;
            color: var(--text-secondary);
          }

          .user-badge {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 12px;
            background: var(--bg-tertiary);
            border-radius: var(--border-radius-md);
            font-size: 14px;
            font-weight: 600;
          }

          @media (max-width: 992px) {
            .menu-toggle-btn {
              display: flex;
            }
          }
          
          @media (max-width: 576px) {
            .navbar-date {
              display: none;
            }
          }
        `}
      </style>

      <header style={navbarStyle}>
        <div className="navbar-left">
          <button className="menu-toggle-btn" onClick={toggleSidebar}>
            <MdMenu />
          </button>
          <h1 className="navbar-title">{getPageTitle()}</h1>
        </div>

        <div className="navbar-right">
          <span className="navbar-date">{currentDate}</span>
          
          {/* Light/Dark mode toggle */}
          <ThemeToggle />

          {userData && (
            <div className="user-badge">
              <span style={{ color: 'var(--primary)', fontSize: '8px' }}>●</span>
              <span>Online</span>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
