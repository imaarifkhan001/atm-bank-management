import React from 'react';
import useTheme from '../hooks/useTheme';
import { MdLightMode, MdDarkMode } from 'react-icons/md';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <style>
        {`
          .theme-toggle-btn {
            background: var(--bg-tertiary);
            border: 1px solid var(--border-glass);
            color: var(--text-primary);
            width: 42px;
            height: 42px;
            border-radius: var(--border-radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            transition: all var(--transition-normal);
          }

          .theme-toggle-btn:hover {
            background: var(--border-glass-hover);
            transform: rotate(15deg);
          }
          
          .theme-toggle-btn svg {
            transition: transform var(--transition-normal);
          }
        `}
      </style>

      <button 
        className="theme-toggle-btn" 
        onClick={toggleTheme}
        aria-label="Toggle Theme"
      >
        {isDark ? <MdLightMode style={{ color: '#fbbf24' }} /> : <MdDarkMode style={{ color: '#1e293b' }} />}
      </button>
    </>
  );
};

export default ThemeToggle;
