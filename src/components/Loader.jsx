import React from 'react';

const Loader = ({ fullPage = false, message = 'Processing transaction...' }) => {
  const loaderStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    width: '100%',
    height: fullPage ? '100vh' : 'auto',
    position: fullPage ? 'fixed' : 'relative',
    top: 0,
    left: 0,
    backgroundColor: fullPage ? 'var(--bg-primary)' : 'transparent',
    zIndex: fullPage ? 9999 : 1,
    transition: 'background-color var(--transition-normal)'
  };

  const spinnerStyle = {
    width: '50px',
    height: '50px',
    border: '4px solid var(--border-glass)',
    borderTop: '4px solid var(--primary)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '1rem'
  };

  const messageStyle = {
    fontSize: '1.1rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    letterSpacing: '0.5px'
  };

  return (
    <div style={loaderStyle}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={spinnerStyle}></div>
      {message && <p style={messageStyle}>{message}</p>}
    </div>
  );
};

export default Loader;
