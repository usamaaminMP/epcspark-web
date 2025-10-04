import React from 'react';

const Skeleton = ({ type = 'text', lines = 3, className = '' }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'text':
        return (
          <div className={className}>
            {Array.from({ length: lines }).map((_, index) => (
              <div
                key={index}
                className={`skeleton skeleton-text ${
                  index === lines - 1 ? 'skeleton-text:last-child' : ''
                }`}
              />
            ))}
          </div>
        );
      
      case 'button':
        return <div className={`skeleton skeleton-button ${className}`} />;
      
      case 'card':
        return (
          <div className={`skeleton-card ${className}`}>
            <div className="skeleton skeleton-text" style={{ width: '60%' }} />
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-text" style={{ width: '80%' }} />
            <div className="skeleton skeleton-button" style={{ marginTop: '1rem' }} />
          </div>
        );
      
      case 'form':
        return (
          <div className={className}>
            <div className="skeleton skeleton-text" style={{ width: '30%', marginBottom: '0.5rem' }} />
            <div className="skeleton skeleton-button" style={{ height: '2.5rem' }} />
            <div className="skeleton skeleton-text" style={{ width: '40%', marginTop: '1rem', marginBottom: '0.5rem' }} />
            <div className="skeleton skeleton-button" style={{ height: '2.5rem' }} />
            <div className="skeleton skeleton-text" style={{ width: '35%', marginTop: '1rem', marginBottom: '0.5rem' }} />
            <div className="skeleton skeleton-button" style={{ height: '2.5rem' }} />
          </div>
        );
      
      default:
        return <div className={`skeleton skeleton-text ${className}`} />;
    }
  };

  return renderSkeleton();
};

export default Skeleton; 