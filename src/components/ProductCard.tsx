import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../data/products';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const isFavorited = isInWishlist(product.id);
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock > 0) {
      addToCart(product);
    }
  };

  return (
    <div 
      className="product-card" 
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        borderRadius: 'var(--border-radius-md)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease'
      }}
    >
      {/* Product Image Gallery with hover switch */}
      <Link 
        to={`/product/${product.id}`}
        style={{
          position: 'relative',
          display: 'block',
          width: '100%',
          paddingBottom: '110%', /* 1.1:1 aspect ratio */
          overflow: 'hidden',
          background: 'var(--bg-tertiary)'
        }}
      >
        {/* Primary Image */}
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="primary-img"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease',
            opacity: 1
          }}
        />

        {/* Secondary Image for Hover */}
        {product.images[1] && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} Alternate`}
            className="secondary-img"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease',
              opacity: 0
            }}
          />
        )}

        {/* Badges Container */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          zIndex: 10
        }}>
          {product.isNew && (
            <span className="badge badge-new">New</span>
          )}
          {discountPercent > 0 && (
            <span className="badge badge-sale">-{discountPercent}%</span>
          )}
          {product.stock === 0 && (
            <span className="badge" style={{ background: 'var(--text-muted)', color: '#000' }}>Out of Stock</span>
          )}
        </div>

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleWishlistClick}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(10, 10, 11, 0.7)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFavorited ? 'var(--accent-gold)' : 'var(--text-primary)',
            zIndex: 10,
            transition: 'background 0.3s ease, color 0.3s ease'
          }}
          className="wishlist-btn"
          aria-label="Add to Wishlist"
        >
          <Heart size={16} fill={isFavorited ? 'var(--accent-gold)' : 'none'} />
        </button>

        {/* Quick Add overlay */}
        {product.stock > 0 && (
          <div 
            className="quick-add-overlay"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px',
              background: 'linear-gradient(to top, rgba(10, 10, 11, 0.9) 0%, rgba(10, 10, 11, 0) 100%)',
              transform: 'translateY(100%)',
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              justifyContent: 'center',
              zIndex: 10
            }}
          >
            <button 
              onClick={handleAddToCartClick}
              className="gold-button"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '0.75rem',
                justifyContent: 'center'
              }}
            >
              <ShoppingBag size={14} /> Quick Add
            </button>
          </div>
        )}
      </Link>

      {/* Info Body */}
      <div style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        justifyContent: 'space-between'
      }}>
        {/* Category & Ratings */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {product.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--accent-gold)' }}>
            <Star size={12} fill="var(--accent-gold)" />
            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: '1rem',
          fontWeight: 500,
          marginBottom: '8px',
          lineHeight: '1.4'
        }}>
          <Link to={`/product/${product.id}`} className="gold-link" style={{ color: 'inherit' }}>
            {product.name}
          </Link>
        </h3>

        {/* Price Tag */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 'auto' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '0.85rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>

      {/* Embedded Styles for hover effect */}
      <style>{`
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
          border-color: rgba(212, 175, 55, 0.2);
        }
        
        .product-card:hover .primary-img {
          transform: scale(1.05);
          ${product.images[1] ? 'opacity: 0;' : ''}
        }
        
        .product-card:hover .secondary-img {
          transform: scale(1.05);
          opacity: 1 !important;
        }

        .product-card:hover .quick-add-overlay {
          transform: translateY(0);
        }

        .wishlist-btn:hover {
          background: var(--accent-gold) !important;
          color: #000 !important;
        }
      `}</style>
    </div>
  );
};
