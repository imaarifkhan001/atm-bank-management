import React from 'react';

const Skeleton = ({ type = 'line', height = '20px', width = '100%', count = 1 }) => {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: width,
  };

  const getStyle = (typeStyle) => {
    switch (typeStyle) {
      case 'circle':
        return {
          width: height, // equal width/height for circle
          height: height,
          borderRadius: '50%',
        };
      case 'card':
        return {
          width: '100%',
          height: '180px',
          borderRadius: 'var(--border-radius-lg)',
        };
      default:
        return {
          width: '100%',
          height: height,
          borderRadius: 'var(--border-radius-sm)',
        };
    }
  };

  if (type === 'table') {
    return (
      <div style={containerStyle}>
        <div className="skeleton" style={{ height: '40px', borderRadius: '4px' }}></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: '32px', borderRadius: '4px' }}></div>
        ))}
      </div>
    );
  }

  if (type === 'card-grid') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', width: '100%' }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton" style={getStyle('card')}></div>
        ))}
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {[...Array(count)].map((_, i) => (
        <div key={i} className="skeleton" style={getStyle(type)}></div>
      ))}
    </div>
  );
};

export default Skeleton;
