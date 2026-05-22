import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Tag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    promoCode,
    discountPercentage,
    promoError,
    applyPromo,
    removePromo,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTax,
    cartTotal,
    setCheckoutStep
  } = useShop();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromo(promoInput);
    }
  };

  const handleCheckoutClick = () => {
    setCartOpen(false);
    setCheckoutStep('shipping');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
    }}>
      {/* Backdrop */}
      <div 
        onClick={() => setCartOpen(false)}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Drawer Panel */}
      <div 
        className="glass"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          borderLeft: '1px solid var(--card-border)',
          background: 'var(--bg-secondary)'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid var(--card-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.25rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </h2>
          <button 
            onClick={() => setCartOpen(false)}
            style={{ color: 'var(--text-primary)', padding: '4px' }}
            aria-label="Close Cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {cart.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '16px',
              color: 'var(--text-muted)'
            }}>
              <span className="serif" style={{ fontSize: '1.5rem' }}>Your cart is empty</span>
              <button 
                onClick={() => setCartOpen(false)}
                className="outline-button"
                style={{ marginTop: '8px' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.product.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  paddingBottom: '16px'
                }}
              >
                {/* Product Image */}
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name}
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'cover',
                    borderRadius: 'var(--border-radius-sm)',
                    background: 'var(--bg-tertiary)'
                  }}
                />

                {/* Details */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 500 }}>{item.product.name}</h3>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                      Category: {item.product.category}
                    </span>
                  </div>

                  {/* Quantity and Actions */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      border: '1px solid var(--card-border)', 
                      borderRadius: 'var(--border-radius-sm)',
                      background: 'var(--bg-primary)'
                    }}>
                      <button 
                        onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                        style={{ padding: '6px 10px', color: 'var(--text-secondary)' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ padding: '0 8px', fontSize: '0.85rem', minWidth: '24px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                        style={{ 
                          padding: '6px 10px', 
                          color: 'var(--text-secondary)',
                          opacity: item.quantity >= item.product.stock ? 0.4 : 1
                        }}
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
                      className="delete-item-btn"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout calculations */}
        {cart.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid var(--card-border)',
            background: 'var(--bg-tertiary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {/* Promo Code Input */}
            {discountPercentage > 0 ? (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'var(--accent-teal-light)',
                padding: '10px 14px',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid rgba(13, 148, 136, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-teal)' }}>
                  <Tag size={16} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    Promo Code "{promoCode}" applied ({discountPercentage}% Off)
                  </span>
                </div>
                <button 
                  onClick={removePromo}
                  style={{ color: 'var(--accent-teal)', fontWeight: 600, fontSize: '0.8rem' }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Promo Code (AURA10, WELCOME20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: '10px 12px',
                    fontSize: '0.85rem'
                  }}
                />
                <button 
                  type="submit" 
                  className="outline-button"
                  style={{ padding: '10px 16px', fontSize: '0.8rem' }}
                >
                  Apply
                </button>
              </form>
            )}
            {promoError && (
              <span style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '-8px' }}>
                {promoError}
              </span>
            )}

            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {discountPercentage > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount</span>
                  <span>-${cartDiscount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping</span>
                <span>{cartShipping === 0 ? 'Free' : `$${cartShipping.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Estimated Tax (8%)</span>
                <span>${cartTax.toFixed(2)}</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                color: 'var(--text-primary)', 
                fontWeight: 600, 
                fontSize: '1.1rem',
                borderTop: '1px dashed var(--card-border)',
                paddingTop: '8px',
                marginTop: '4px'
              }}>
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button 
              onClick={handleCheckoutClick}
              className="gold-button"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '16px',
                fontSize: '0.9rem'
              }}
            >
              Secure Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
