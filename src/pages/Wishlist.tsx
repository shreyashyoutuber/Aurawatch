import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Wishlist: React.FC = () => {
  const { wishlist } = useShop();

  return (
    <div className="container" style={{ padding: '60px 24px 100px 24px', minHeight: '75vh' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '48px',
        borderBottom: '1px solid var(--card-border)',
        paddingBottom: '24px'
      }}>
        <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.15rem' }}>
          Your Saved Pieces
        </span>
        <h1 style={{ fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Wishlist
        </h1>
      </div>

      {wishlist.length === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          minHeight: '350px',
          background: 'var(--bg-secondary)',
          border: '1px dashed var(--card-border)',
          borderRadius: 'var(--border-radius-md)',
          padding: '40px',
          textAlign: 'center',
          color: 'var(--text-secondary)'
        }}>
          <div style={{
            background: 'var(--accent-gold-light)',
            color: 'var(--accent-gold)',
            borderRadius: '50%',
            padding: '16px',
            display: 'flex'
          }}>
            <Heart size={32} />
          </div>
          <span className="serif" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Your wishlist is empty</span>
          <p style={{ fontSize: '0.9rem', maxWidth: '380px' }}>
            Save timepieces or accessories by tapping the heart icon on any product thumbnail while exploring.
          </p>
          <Link
            to="/shop"
            className="gold-button"
            style={{ padding: '12px 24px', fontSize: '0.8rem' }}
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '30px'
        }}>
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
