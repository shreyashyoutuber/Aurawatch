import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Shield, ArrowLeft, RefreshCw, Send, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { productsList, addToCart, toggleWishlist, isInWishlist } = useShop();

  const product = productsList.find((p) => p.id === id);

  // States
  const [activeImg, setActiveImg] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [selectedColor, setSelectedColor] = useState('Default');

  // Customer Review Form States
  const [reviewsList, setReviewsList] = useState(product?.reviews || []);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Sync state when ID or product changes
  useEffect(() => {
    if (product) {
      setActiveImg(product.images[0]);
      setQuantity(1);
      setReviewsList(product.reviews);
      setSelectedColor(['chronograph', 'classic', 'active', 'automatic', 'minimalist', 'watches'].includes(product.category) ? 'Onyx Black' : 'Default');
      setReviewSubmitted(false);
      
      // Scroll to top on route change
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 className="serif" style={{ fontSize: '2rem', marginBottom: '24px' }}>Product Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          The product you are looking for does not exist in our catalog.
        </p>
        <Link to="/shop" className="gold-button">
          Return to Shop
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    if (val > product.stock) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    if (product.stock > 0) {
      addToCart(product, quantity);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const newRev = {
      id: 'rev-' + Date.now(),
      name: newReview.name,
      rating: newReview.rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      comment: newReview.comment
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setNewReview({ name: '', rating: 5, comment: '' });
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 5000);
  };

  // Filter out current product and slice 3 related ones
  const relatedProducts = productsList
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="container" style={{ padding: '60px 24px 100px 24px' }}>
      
      {/* Back Button */}
      <Link 
        to="/shop" 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          marginBottom: '40px'
        }}
        className="gold-link"
      >
        <ArrowLeft size={16} /> Back to Catalog
      </Link>

      {/* Main Details Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '60px',
        marginBottom: '80px',
        alignItems: 'start'
      }} className="detail-layout">
        
        {/* Left Side: Product Gallery */}
        <div>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-md)',
            overflow: 'hidden',
            marginBottom: '20px',
            position: 'relative',
            paddingBottom: '100%'
          }}>
            <img 
              src={activeImg} 
              alt={product.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Thumbnails Row */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImg(img)}
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: 'var(--border-radius-sm)',
                  border: activeImg === img ? '2px solid var(--accent-gold)' : '1px solid var(--card-border)',
                  background: 'var(--bg-secondary)',
                  overflow: 'hidden',
                  padding: 0
                }}
              >
                <img 
                  src={img} 
                  alt={`${product.name} Preview ${index}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Product Details Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Header Info */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="badge badge-gold">{product.category}</span>
              <span style={{ fontSize: '0.85rem', color: product.stock > 0 ? 'var(--success)' : 'var(--danger)' }}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>
            
            <h1 className="serif" style={{ fontSize: '2.5rem', fontWeight: 400, marginBottom: '12px', lineHeight: '1.2' }}>
              {product.name}
            </h1>

            {/* Ratings Summary */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-gold)' }}>
                <Star size={16} fill="var(--accent-gold)" />
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{product.rating}</span>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>|</span>
              <a 
                href="#tabs-section" 
                onClick={() => setActiveTab('reviews')}
                style={{ color: 'var(--text-secondary)' }}
                className="gold-link"
              >
                {reviewsList.length} Customer Reviews
              </a>
            </div>
          </div>

          {/* Pricing */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
            <span style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <>
                <span style={{ fontSize: '1.25rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                  ${product.originalPrice}
                </span>
                <span className="badge badge-sale">Save {discountPercent}%</span>
              </>
            )}
          </div>

          {/* Short Blurb */}
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.95rem' }}>
            {product.description}
          </p>

          {/* Color Selectors (Simulated Detail Option) */}
          {['chronograph', 'classic', 'active', 'automatic', 'minimalist', 'watches'].includes(product.category) && (
            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Case Finish / Strap: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{selectedColor}</span>
              </h4>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['Onyx Black', 'Platinum Silver', 'Champagne Gold'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      border: '1px solid',
                      borderColor: selectedColor === color ? 'var(--accent-gold)' : 'var(--card-border)',
                      background: selectedColor === color ? 'var(--accent-gold-light)' : 'var(--bg-secondary)',
                      color: selectedColor === color ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      borderRadius: 'var(--border-radius-sm)',
                      padding: '8px 14px',
                      fontSize: '0.8rem'
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector and Add-to-cart operations */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '12px' }}>
            {/* Quantity Selector */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid var(--card-border)', 
              borderRadius: 'var(--border-radius-sm)',
              background: 'var(--bg-secondary)',
              height: '48px'
            }}>
              <button 
                onClick={() => handleQtyChange(quantity - 1)}
                style={{ padding: '0 16px', height: '100%', color: 'var(--text-secondary)' }}
                disabled={product.stock === 0}
              >
                -
              </button>
              <span style={{ fontSize: '0.9rem', width: '32px', textAlign: 'center', fontWeight: 600 }}>
                {product.stock === 0 ? 0 : quantity}
              </span>
              <button 
                onClick={() => handleQtyChange(quantity + 1)}
                style={{ padding: '0 16px', height: '100%', color: 'var(--text-secondary)' }}
                disabled={product.stock === 0 || quantity >= product.stock}
              >
                +
              </button>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAddToCart}
              className="gold-button"
              style={{
                flex: 1,
                height: '48px',
                justifyContent: 'center',
                opacity: product.stock === 0 ? 0.5 : 1
              }}
              disabled={product.stock === 0}
            >
              <ShoppingBag size={16} /> Add To Cart
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => toggleWishlist(product)}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid var(--card-border)',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isFavorited ? 'var(--accent-gold)' : 'var(--text-primary)'
              }}
              className="wishlist-detail-btn"
              aria-label="Add to Wishlist"
            >
              <Heart size={20} fill={isFavorited ? 'var(--accent-gold)' : 'none'} />
            </button>
          </div>

          {/* Shipping & Trust badges */}
          <div style={{
            borderTop: '1px solid var(--card-border)',
            paddingTop: '24px',
            marginTop: '12px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Shield size={16} style={{ color: 'var(--accent-gold)' }} />
              <span>2 Year Aura Warranty</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <RefreshCw size={16} style={{ color: 'var(--accent-gold)' }} />
              <span>Complimentary Returns</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Section: Description, Specifications, Reviews */}
      <section 
        id="tabs-section"
        style={{
          borderTop: '1px solid var(--card-border)',
          paddingTop: '40px',
          marginBottom: '80px'
        }}
      >
        {/* Tab Headers */}
        <div style={{
          display: 'flex',
          gap: '32px',
          borderBottom: '1px solid var(--card-border)',
          marginBottom: '32px'
        }}>
          <button
            onClick={() => setActiveTab('desc')}
            style={{
              paddingBottom: '12px',
              fontSize: '1rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: activeTab === 'desc' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'desc' ? '2px solid var(--accent-gold)' : 'none',
              marginTop: '1px'
            }}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            style={{
              paddingBottom: '12px',
              fontSize: '1rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: activeTab === 'specs' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'specs' ? '2px solid var(--accent-gold)' : 'none',
              marginTop: '1px'
            }}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            style={{
              paddingBottom: '12px',
              fontSize: '1rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: activeTab === 'reviews' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'reviews' ? '2px solid var(--accent-gold)' : 'none',
              marginTop: '1px'
            }}
          >
            Reviews ({reviewsList.length})
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {/* 1. Description Tab */}
          {activeTab === 'desc' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }} className="tab-desc-grid">
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', fontWeight: 500 }}>
                  Crafted for Excellence
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '0.95rem' }}>
                  {product.longDescription}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', fontWeight: 500 }}>
                  Signature Features
                </h3>
                <ul style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem'
                }}>
                  {product.features.map((feat, index) => (
                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Check size={16} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 2. Specifications Tab */}
          {activeTab === 'specs' && (
            <div style={{ maxWidth: '800px' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.95rem',
                color: 'var(--text-secondary)'
              }}>
                <tbody>
                  {Object.entries(product.specs).map(([key, val], idx) => (
                    <tr 
                      key={key}
                      style={{
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        background: idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent'
                      }}
                    >
                      <td style={{ padding: '16px 20px', fontWeight: 500, color: 'var(--text-primary)', width: '40%' }}>
                        {key}
                      </td>
                      <td style={{ padding: '16px 20px' }}>
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 3. Reviews Tab */}
          {activeTab === 'reviews' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '60px' }} className="tab-reviews-grid">
              
              {/* Reviews List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 500 }}>Customer Feedback</h3>
                
                {reviewsList.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>There are no reviews for this product yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {reviewsList.map((rev) => (
                      <div 
                        key={rev.id}
                        style={{
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                          paddingBottom: '20px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{rev.name}</span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '4px', color: 'var(--accent-gold)', marginBottom: '10px' }}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              size={12} 
                              fill={i < rev.rating ? 'var(--accent-gold)' : 'none'} 
                              stroke={i < rev.rating ? 'none' : 'currentColor'}
                            />
                          ))}
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Review Form */}
              <div style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--border-radius-md)',
                padding: '30px',
                alignSelf: 'start'
              }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', fontWeight: 500 }}>Add a Review</h3>
                
                {reviewSubmitted && (
                  <div style={{
                    background: 'var(--accent-teal-light)',
                    color: 'var(--accent-teal)',
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-sm)',
                    marginBottom: '20px',
                    fontSize: '0.85rem',
                    fontWeight: 500
                  }}>
                    Thank you! Your review has been added successfully.
                  </div>
                )}

                <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Rating Selector */}
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                      Your Rating
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          style={{ color: 'var(--accent-gold)' }}
                        >
                          <Star size={20} fill={star <= newReview.rating ? 'var(--accent-gold)' : 'none'} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      style={{
                        width: '100%',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--card-border)',
                        borderRadius: 'var(--border-radius-sm)',
                        padding: '10px 14px',
                        fontSize: '0.9rem'
                      }}
                    />
                  </div>

                  {/* Comment Textarea */}
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                      Comments
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      placeholder="What did you like or dislike about the craftsmanship?"
                      style={{
                        width: '100%',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--card-border)',
                        borderRadius: 'var(--border-radius-sm)',
                        padding: '10px 14px',
                        fontSize: '0.9rem',
                        resize: 'none'
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="gold-button" style={{ justifyContent: 'center' }}>
                    <Send size={14} /> Submit Feedback
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '1px solid var(--card-border)',
            paddingBottom: '16px',
            marginBottom: '40px'
          }}>
            <h2 className="serif" style={{ fontSize: '1.75rem', fontWeight: 400 }}>You May Also Like</h2>
            <Link to="/shop" className="gold-link" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              View Catalog
            </Link>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '30px'
          }}>
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {styleHelper}
    </div>
  );
};

// Embedded Style helper to support responsive grids
const styleHelper = (
  <style>{`
    @media (max-width: 768px) {
      .detail-layout {
        grid-template-columns: 1fr !important;
      }
      .tab-reviews-grid {
        grid-template-columns: 1fr !important;
        gap: 40px !important;
      }
      .tab-desc-grid {
        grid-template-columns: 1fr !important;
      }
    }
    
    .wishlist-detail-btn:hover {
      background: var(--bg-tertiary) !important;
      border-color: var(--accent-gold) !important;
    }
  `}</style>
);
