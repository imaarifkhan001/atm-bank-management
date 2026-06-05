import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { 
  MdDashboard, 
  MdAddCircle, 
  MdRemoveCircle, 
  MdFlashOn, 
  MdSwapHoriz, 
  MdReceiptLong, 
  MdAccountBalanceWallet, 
  MdVpnKey, 
  MdPerson, 
  MdSettings, 
  MdLogout,
  MdClose
} from 'react-icons/md';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, userData } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <MdDashboard /> },
    { name: 'Deposit', path: '/deposit', icon: <MdAddCircle /> },
    { name: 'Withdraw', path: '/withdraw', icon: <MdRemoveCircle /> },
    { name: 'Fast Cash', path: '/fast-cash', icon: <MdFlashOn /> },
    { name: 'Transfer Money', path: '/transfer', icon: <MdSwapHoriz /> },
    { name: 'Mini Statement', path: '/statement', icon: <MdReceiptLong /> },
    { name: 'Balance Enquiry', path: '/balance', icon: <MdAccountBalanceWallet /> },
    { name: 'Change PIN', path: '/change-pin', icon: <MdVpnKey /> },
    { name: 'Profile', path: '/profile', icon: <MdPerson /> },
    { name: 'Settings', path: '/settings', icon: <MdSettings /> },
  ];

  return (
    <>
      <style>
        {`
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            width: var(--sidebar-width);
            z-index: 1000;
            background: var(--bg-glass);
            backdrop-filter: var(--glass-blur);
            -webkit-backdrop-filter: var(--glass-blur);
            border-right: 1px solid var(--border-glass);
            display: flex;
            flex-direction: column;
            transition: transform var(--transition-normal);
          }
          
          .sidebar-brand {
            padding: 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid var(--border-glass);
          }

          .sidebar-logo {
            font-size: 22px;
            font-weight: 800;
            letter-spacing: 0.5px;
          }

          .close-btn {
            background: none;
            border: none;
            color: var(--text-primary);
            font-size: 24px;
            cursor: pointer;
            display: none;
          }

          .sidebar-profile {
            padding: 20px 24px;
            display: flex;
            align-items: center;
            gap: 12px;
            border-bottom: 1px solid var(--border-glass);
          }

          .profile-avatar {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            color: white;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
          }

          .profile-info {
            overflow: hidden;
          }

          .profile-name {
            font-size: 15px;
            font-weight: 600;
            color: var(--text-primary);
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
          }

          .profile-role {
            font-size: 12px;
            color: var(--text-secondary);
          }

          .sidebar-menu {
            flex: 1;
            padding: 20px 14px;
            overflow-y: auto;
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .menu-link {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            color: var(--text-secondary);
            border-radius: var(--border-radius-md);
            font-size: 15px;
            font-weight: 500;
            transition: all var(--transition-fast);
          }

          .menu-link svg {
            font-size: 20px;
          }

          .menu-link:hover {
            color: var(--text-primary);
            background: var(--bg-tertiary);
          }

          .menu-link.active {
            color: #ffffff;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            box-shadow: 0 4px 12px var(--primary-light);
          }

          .sidebar-footer {
            padding: 20px 14px;
            border-top: 1px solid var(--border-glass);
          }

          .logout-btn {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            color: var(--danger);
            background: var(--danger-light);
            border: none;
            border-radius: var(--border-radius-md);
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: all var(--transition-fast);
          }

          .logout-btn:hover {
            background: var(--danger);
            color: #ffffff;
          }

          /* Responsive Styles */
          @media (max-width: 992px) {
            .sidebar {
              transform: translateX(-100%);
            }
            .sidebar.open {
              transform: translateX(0);
              box-shadow: 10px 0 30px rgba(0,0,0,0.15);
            }
            .close-btn {
              display: block;
            }
          }

          .sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
            z-index: 999;
            display: none;
          }

          @media (max-width: 992px) {
            .sidebar-overlay.open {
              display: block;
            }
          }
        `}
      </style>

      {/* Overlay for mobile */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`} 
        onClick={toggleSidebar}
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <span style={{ color: 'var(--primary)' }}>APEX</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '400' }}>BANK</span>
          </div>
          <button className="close-btn" onClick={toggleSidebar}>
            <MdClose />
          </button>
        </div>

        {userData && (
          <div className="sidebar-profile">
            <div className="profile-avatar">
              {userData.fullName ? userData.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="profile-info">
              <div className="profile-name">{userData.fullName}</div>
              <div className="profile-role">Acc: {userData.accountNumber}</div>
            </div>
          </div>
        )}

        <ul className="sidebar-menu custom-scrollbar">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `menu-link ${isActive ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <MdLogout />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
