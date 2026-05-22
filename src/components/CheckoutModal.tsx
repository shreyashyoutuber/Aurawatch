import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, MapPin, Check, Loader2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutModal: React.FC = () => {
  const {
    checkoutStep,
    setCheckoutStep,
    cartTotal,
    lastOrderNumber,
    submitCheckout,
    clearCart
  } = useShop();

  // Form States
  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  // UI States
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!checkoutStep) return null;

  // Handlers
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingForm.name.trim() || !shippingForm.email.trim() || !shippingForm.address.trim() || !shippingForm.city.trim() || !shippingForm.zip.trim()) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    
    // Quick email check
    if (!/\S+@\S+\.\S+/.test(shippingForm.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setCheckoutStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentForm.cardName.trim() || !paymentForm.cardNumber.trim() || !paymentForm.cardExpiry.trim() || !paymentForm.cardCvv.trim()) {
      setErrorMsg('Please complete card details.');
      return;
    }

    setErrorMsg('');
    setIsProcessing(true);

    // Simulate merchant gateway network call
    setTimeout(() => {
      setIsProcessing(false);
      submitCheckout({
        ...shippingForm,
        ...paymentForm
      });
    }, 2000);
  };

  const handleClose = () => {
    if (isProcessing) return; // Prevent closing while processing payment
    
    if (checkoutStep === 'confirmation') {
      clearCart();
    }
    setCheckoutStep(null);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      {/* Backdrop */}
      <div 
        onClick={handleClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)'
        }}
      />

      {/* Modal Dialog */}
      <div 
        className="glass animate-fade-in"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '540px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
          zIndex: 10
        }}
      >
        {/* Header bar */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--card-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Checkout Flow
          </h2>
          {!isProcessing && (
            <button onClick={handleClose} style={{ color: 'var(--text-primary)', padding: '4px' }}>
              <X size={20} />
            </button>
          )}
        </div>

        {/* Progress Timeline Indicator */}
        <div style={{
          background: 'var(--bg-tertiary)',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--card-border)',
          fontSize: '0.8rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: checkoutStep === 'shipping' ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
            <span style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: checkoutStep === 'shipping' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
              color: checkoutStep === 'shipping' ? '#000' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem'
            }}>
              {checkoutStep !== 'shipping' ? <Check size={12} /> : '1'}
            </span>
            <span>Shipping</span>
          </div>

          <div style={{ width: '40px', height: '1px', background: 'var(--card-border)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: checkoutStep === 'payment' ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
            <span style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: checkoutStep === 'payment' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
              color: checkoutStep === 'payment' ? '#000' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem'
            }}>
              {checkoutStep === 'confirmation' ? <Check size={12} /> : '2'}
            </span>
            <span>Payment</span>
          </div>

          <div style={{ width: '40px', height: '1px', background: 'var(--card-border)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: checkoutStep === 'confirmation' ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
            <span style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: checkoutStep === 'confirmation' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
              color: checkoutStep === 'confirmation' ? '#000' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem'
            }}>
              3
            </span>
            <span>Receipt</span>
          </div>
        </div>

        {/* Form Body Area */}
        <div style={{ padding: '24px' }}>
          
          {errorMsg && (
            <div style={{
              background: 'var(--danger-light)',
              color: 'var(--danger)',
              padding: '10px 14px',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '20px'
            }}>
              {errorMsg}
            </div>
          )}

          {/* STEP 1: SHIPPING INFORMATION */}
          {checkoutStep === 'shipping' && (
            <form onSubmit={handleShippingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '8px', color: 'var(--accent-gold)', alignItems: 'center', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                <MapPin size={16} /> Delivery Address
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexander Mercer"
                  value={shippingForm.name}
                  onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="Apartment, suite, unit, street number"
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>City</label>
                  <input
                    type="text"
                    required
                    placeholder="New York"
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>ZIP / Postal Code</label>
                  <input
                    type="text"
                    required
                    placeholder="10001"
                    value={shippingForm.zip}
                    onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <button type="submit" className="gold-button" style={{ justifyContent: 'center', padding: '14px', marginTop: '12px' }}>
                Continue to Payment
              </button>
            </form>
          )}

          {/* STEP 2: PAYMENT CARD DETAILS */}
          {checkoutStep === 'payment' && (
            <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '8px', color: 'var(--accent-gold)', alignItems: 'center', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                <CreditCard size={16} /> Credit Card Payment
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Name on Card</label>
                <input
                  type="text"
                  required
                  placeholder="ALEXANDER MERCER"
                  value={paymentForm.cardName}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Card Number</label>
                <input
                  type="text"
                  required
                  maxLength={16}
                  placeholder="4111 2222 3333 4444"
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value.replace(/\D/g, '') })}
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Expiration (MM/YY)</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="12/28"
                    value={paymentForm.cardExpiry}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardExpiry: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>CVV Code</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="123"
                    value={paymentForm.cardCvv}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardCvv: e.target.value.replace(/\D/g, '') })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '12px 16px',
                border: '1px solid var(--card-border)',
                marginTop: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.9rem',
                fontWeight: 600
              }}>
                <span>Total Payment Due:</span>
                <span style={{ color: 'var(--accent-gold)' }}>${cartTotal.toFixed(2)}</span>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button 
                  type="button" 
                  onClick={() => setCheckoutStep('shipping')}
                  className="outline-button"
                  style={{ flex: 1, justifyContent: 'center' }}
                  disabled={isProcessing}
                >
                  Back
                </button>
                
                <button 
                  type="submit" 
                  className="gold-button" 
                  style={{ flex: 2, justifyContent: 'center' }}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={16} className="spinner" /> Processing...
                    </>
                  ) : (
                    `Pay $${cartTotal.toFixed(2)}`
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: ORDER CONFIRMED RECEIPT */}
          {checkoutStep === 'confirmation' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '20px',
              padding: '12px 0'
            }}>
              <div style={{
                color: 'var(--success)',
                animation: 'pulseGold 2s infinite',
                borderRadius: '50%',
                display: 'inline-flex'
              }}>
                <CheckCircle size={64} fill="var(--success-light)" />
              </div>

              <div>
                <h3 className="serif" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Payment Approved</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Order Reference: <strong style={{ color: 'var(--accent-gold)' }}>{lastOrderNumber}</strong>
                </span>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '400px' }}>
                Thank you for your purchase. We have dispatched a confirmation email to <strong>{shippingForm.email}</strong> detailing your shipping schedule. Your serialized Aura design will be packaged and shipped shortly.
              </p>

              <div style={{
                width: '100%',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '16px',
                border: '1px solid var(--card-border)',
                textAlign: 'left',
                fontSize: '0.85rem'
              }}>
                <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--text-primary)' }}>Shipping Summary:</strong>
                <span style={{ display: 'block', color: 'var(--text-secondary)' }}>{shippingForm.name}</span>
                <span style={{ display: 'block', color: 'var(--text-secondary)' }}>{shippingForm.address}</span>
                <span style={{ display: 'block', color: 'var(--text-secondary)' }}>{shippingForm.city}, {shippingForm.zip}</span>
              </div>

              <button 
                onClick={handleClose} 
                className="gold-button"
                style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '12px' }}
              >
                Continue Shopping
              </button>
            </div>
          )}

        </div>

      </div>
      
      {/* Styles for loader animation */}
      <style>{`
        .spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// Reusable style constant
const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg-primary)',
  border: '1px solid var(--card-border)',
  borderRadius: 'var(--border-radius-sm)',
  padding: '12px 14px',
  fontSize: '0.9rem',
  color: 'var(--text-primary)',
  transition: 'border-color 0.2s ease'
};
