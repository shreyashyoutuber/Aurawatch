import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="container" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '70vh',
      textAlign: 'center',
      gap: '24px'
    }}>
      <span className="serif" style={{
        fontSize: '8rem',
        fontWeight: 400,
        color: 'var(--accent-gold)',
        lineHeight: 1
      }}>
        404
      </span>
      <h1 className="serif" style={{ fontSize: '2rem', fontWeight: 400, letterSpacing: '0.05em' }}>
        Page Not Found
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '460px', fontSize: '0.95rem', lineHeight: '1.6' }}>
        The luxury you seek resides elsewhere. The URL may be typed incorrectly, or this page has been moved to a new collection.
      </p>
      <Link to="/" className="gold-button" style={{ marginTop: '16px' }}>
        Return to Home
      </Link>
    </div>
  );
};
