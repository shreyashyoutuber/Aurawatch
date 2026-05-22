import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--card-border)',
      padding: '80px 0 40px 0',
      color: 'var(--text-secondary)',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '48px',
        marginBottom: '60px'
      }}>
        {/* About Aura */}
        <div>
          <span className="serif" style={{
            fontSize: '1.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '20px'
          }}>
            Aura
          </span>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '24px' }}>
            Designing premium luxury timepieces that celebrate precision mechanical movements, high-grade surgical materials, and clean silhouettes. Horology built to last a lifetime.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#" style={{ color: 'var(--text-muted)', display: 'inline-flex' }} className="social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" style={{ color: 'var(--text-muted)', display: 'inline-flex' }} className="social-link" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" style={{ color: 'var(--text-muted)', display: 'inline-flex' }} className="social-link" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Links: Collections */}
        <div>
          <h4 style={{
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '20px',
            fontWeight: 600
          }}>
            Collections
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
            <li><a href="/customizer" className="gold-link">Bespoke Watch Builder</a></li>
            <li><a href="/shop?category=chronograph" className="gold-link">Chronograph Series</a></li>
            <li><a href="/shop?category=classic" className="gold-link">Classic Leather Series</a></li>
            <li><a href="/shop?category=automatic" className="gold-link">Automatic Mechanical Series</a></li>
          </ul>
        </div>

        {/* Links: Customer Service */}
        <div>
          <h4 style={{
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '20px',
            fontWeight: 600
          }}>
            Support
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
            <li><a href="/faq#shipping" className="gold-link">Shipping & Returns</a></li>
            <li><a href="/faq#warranty" className="gold-link">Lifetime Warranty Details</a></li>
            <li><a href="/faq#care" className="gold-link">Product Care Guide</a></li>
            <li><a href="/story" className="gold-link">About Our Craft</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 style={{
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '20px',
            fontWeight: 600
          }}>
            Subscribe
          </h4>
          <p style={{ fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.6' }}>
            Sign up to receive early access to new releases, designer notes, and exclusive events.
          </p>
          
          {subscribed ? (
            <div style={{
              color: 'var(--accent-gold)',
              fontSize: '0.9rem',
              fontWeight: 500,
              padding: '10px 0'
            }}>
              Thank you for subscribing to the Aura Journal.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{
              display: 'flex',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              paddingBottom: '8px'
            }}>
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  fontSize: '0.85rem',
                  padding: '8px 0',
                  color: 'var(--text-primary)'
                }}
              />
              <button type="submit" style={{ color: 'var(--text-primary)' }} aria-label="Subscribe">
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="container" style={{
        borderTop: '1px solid rgba(255,255,255,0.03)',
        paddingTop: '30px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span>&copy; {new Date().getFullYear()} Aura Co. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" className="gold-link">Privacy Policy</a>
          <a href="#" className="gold-link">Terms of Service</a>
        </div>
      </div>
      
      <style>{`
        .social-link:hover {
          color: var(--accent-gold) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};
