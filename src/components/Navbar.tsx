import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const { cart, wishlist, setCartOpen, searchQuery, setSearchQuery } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate('/shop');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <nav className="glass" style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid var(--card-border)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%'
        }}>
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ display: 'none', color: 'var(--text-primary)' }}
            className="mobile-toggle"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="serif" style={{
              fontSize: '2rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              color: 'var(--text-primary)',
              textTransform: 'uppercase'
            }}>
              Aura
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <NavLink to="/" className={({ isActive }) => `gold-link ${isActive ? 'active' : ''}`} style={{ fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
              Home
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => `gold-link ${isActive ? 'active' : ''}`} style={{ fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
              Shop
            </NavLink>
            <NavLink to="/customizer" className={({ isActive }) => `gold-link ${isActive ? 'active' : ''}`} style={{ fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
              Bespoke <span style={{ fontSize: '0.65rem', background: 'var(--accent-gold)', color: '#000', padding: '1px 5px', borderRadius: '4px', fontWeight: 700, verticalAlign: 'middle', letterSpacing: '0' }}>New</span>
            </NavLink>
            <NavLink to="/story" className={({ isActive }) => `gold-link ${isActive ? 'active' : ''}`} style={{ fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
              Story
            </NavLink>
            <NavLink to="/faq" className={({ isActive }) => `gold-link ${isActive ? 'active' : ''}`} style={{ fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
              FAQ
            </NavLink>
          </div>

          {/* Action Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)} 
              style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}
              aria-label="Toggle Search"
            >
              <Search size={20} />
            </button>

            {/* Wishlist Link */}
            <Link to="/wishlist" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', position: 'relative' }} aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--accent-gold)',
                  color: '#000',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button 
              onClick={() => setCartOpen(true)} 
              style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', position: 'relative' }}
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {totalCartItems > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--accent-gold)',
                  color: '#000',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Global Styles helper inject for responsive nav */}
        <style>{`
          @media (max-width: 768px) {
            .desktop-nav {
              display: none !important;
            }
            .mobile-toggle {
              display: block !important;
            }
          }
        `}</style>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="glass animate-fade-in" style={{
          position: 'fixed',
          top: 'var(--header-height)',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 49,
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          borderTop: '1px solid var(--card-border)'
        }}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Home
          </Link>
          <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Shop
          </Link>
          <Link to="/customizer" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Bespoke <span style={{ fontSize: '0.75rem', background: 'var(--accent-gold)', color: '#000', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>NEW BUILDER</span>
          </Link>
          <Link to="/story" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Our Story
          </Link>
          <Link to="/faq" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            FAQ & Care
          </Link>
        </div>
      )}

      {/* Slide Down Search bar Overlay */}
      {isSearchOpen && (
        <div className="glass" style={{
          position: 'fixed',
          top: 'var(--header-height)',
          left: 0,
          right: 0,
          zIndex: 48,
          borderBottom: '1px solid var(--card-border)',
          padding: '20px 24px',
          animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <div className="container">
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Search size={20} style={{ color: 'var(--text-secondary)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search timepieces, styles, movements..."
                style={{
                  width: '100%',
                  fontSize: '1.1rem',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}
                autoFocus
              />
              <button 
                type="button" 
                onClick={() => setIsSearchOpen(false)}
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
