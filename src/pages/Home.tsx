import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Award, Settings, PenTool, Sparkles, ChevronLeft, ChevronRight, Star 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

interface PressQuote {
  outlet: string;
  quote: string;
  rating: number;
}

export const Home: React.FC = () => {
  const { productsList } = useShop();

  // 1. Tabbed product grid state
  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'best'>('all');
  
  // 2. Interactive homepage teaser watch state
  const [teaserCasing, setTeaserCasing] = useState<'gold' | 'black' | 'silver'>('gold');

  // 3. Testimonial carousel state
  const [currentQuote, setCurrentQuote] = useState(0);

  // 4. Newsletter subscription state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Press / Testimonial Quotes
  const pressQuotes: PressQuote[] = [
    {
      outlet: 'GQ Magazine',
      quote: "Aura rejects the fast-fashion noise, designing premium mechanical timepieces built to age beautifully and last a lifetime.",
      rating: 5
    },
    {
      outlet: 'Esquire',
      quote: "Bespoke engineering meets mid-century luxury. The customizer workshop offers an unrivaled level of artisanal timepiece customization at this price.",
      rating: 5
    },
    {
      outlet: 'Forbes Luxury',
      quote: "Understated elegance. Aura’s mechanical watch movements and surgical-grade metal casings redefine modern wardrobe essentials.",
      rating: 5
    }
  ];

  // Rotate quotes automatically every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote(prev => (prev + 1) % pressQuotes.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNextQuote = () => {
    setCurrentQuote(prev => (prev + 1) % pressQuotes.length);
  };

  const handlePrevQuote = () => {
    setCurrentQuote(prev => (prev - 1 + pressQuotes.length) % pressQuotes.length);
  };

  // Filter products list based on active tab
  const getFilteredProducts = () => {
    switch (activeTab) {
      case 'new':
        return productsList.filter(p => p.isNew).slice(0, 4);
      case 'best':
        return productsList.filter(p => p.rating >= 4.8).slice(0, 4);
      case 'all':
      default:
        // Combined selection of new or highly rated
        return productsList.filter(p => p.isNew || p.rating >= 4.7).slice(0, 4);
    }
  };

  const filteredProducts = getFilteredProducts();

  // Teaser Watch SVG rendering colors
  const getTeaserGradients = () => {
    switch (teaserCasing) {
      case 'gold':
        return {
          outer: ['#fdf0cd', '#d4af37', '#b58c1e', '#e6c35c'],
          inner: '#d4af37'
        };
      case 'black':
        return {
          outer: ['#52525b', '#18181b', '#09090b', '#27272a'],
          inner: '#18181b'
        };
      case 'silver':
      default:
        return {
          outer: ['#fafafa', '#a1a1aa', '#52525b', '#d4d4d8'],
          inner: '#a1a1aa'
        };
    }
  };

  const teaserGrads = getTeaserGradients();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '100px', paddingBottom: '100px' }} className="animate-fade-in">
      
      {/* 1. Immersive Split Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - var(--header-height))',
        background: 'linear-gradient(135deg, #0a0a0b 0%, #15151a 100%)',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid var(--card-border)',
        overflow: 'hidden'
      }}>
        {/* Subtle background visual highlights */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ width: '100%', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '40px',
            alignItems: 'center'
          }} id="hero-grid">
            
            {/* Left side text */}
            <div style={{ animation: 'fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span className="badge badge-gold">The 2026 Collection</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Limited Serialization</span>
              </div>
              <h1 className="serif" style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
                fontWeight: 400,
                lineHeight: 1.15,
                marginBottom: '24px',
                letterSpacing: '-0.02em'
              }}>
                Bespoke Details. <br />
                <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>Enduring Silhouettes.</span>
              </h1>
              <p style={{
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                color: 'var(--text-secondary)',
                marginBottom: '40px',
                lineHeight: 1.6,
                maxWidth: '520px'
              }}>
                Matching surgical-grade titanium cases with precision mechanical movements. Patiently engineered timepieces made to gather character and narrate your personal journey.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                <Link to="/shop" className="gold-button" style={{ padding: '16px 32px' }}>
                  Explore Shop <ArrowRight size={16} />
                </Link>
                <Link to="/customizer" className="outline-button" style={{ padding: '16px 32px' }}>
                  Bespoke Builder
                </Link>
              </div>
            </div>

            {/* Right side image showcase */}
            <div style={{
              position: 'relative',
              borderRadius: 'var(--border-radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--card-border)',
              height: '520px',
              boxShadow: 'var(--shadow-lg)'
            }} className="hero-img-box">
              <img 
                src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=1200&auto=format&fit=crop&q=80" 
                alt="Aura Luxury Chronograph Watch" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 8s ease' }}
                className="hero-zoom-img"
              />
              {/* Overlay styling card details */}
              <div className="glass" style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                right: '24px',
                padding: '20px',
                borderRadius: 'var(--border-radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Featured Specimen</span>
                  <h3 className="serif" style={{ fontSize: '1.1rem', fontWeight: 400, marginTop: '4px' }}>Chronograph Onyx &bull; $289</h3>
                </div>
                <Link to="/product/aura-chrono-onyx" className="gold-button" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
                  View Detail
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll down indicator */}
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-muted)',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase'
        }} className="scroll-indicator">
          <span>Scroll Down</span>
          <div style={{ width: '1px', height: '30px', background: 'var(--text-muted)', position: 'relative', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '15px',
              background: 'var(--accent-gold)',
              animation: 'scrollBarAnim 2s infinite ease-in-out'
            }} />
          </div>
        </div>
      </section>

      {/* 2. Interactive Teaser Section */}
      <section className="container">
        <div style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-lg)',
          padding: '60px 48px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center'
        }} id="teaser-grid">
          
          {/* Teaser left side: Interactive Preview Widget */}
          <div style={{
            background: 'var(--bg-primary)',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid rgba(255,255,255,0.03)',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.4)'
          }}>
            
            {/* Dynamic CSS SVG Watch Teaser */}
            <div style={{ height: '240px', display: 'flex', alignItems: 'center' }}>
              <svg width="240" height="240" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="teaserCaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={teaserGrads.outer[0]} />
                    <stop offset="35%" stopColor={teaserGrads.outer[1]} />
                    <stop offset="70%" stopColor={teaserGrads.outer[2]} />
                    <stop offset="100%" stopColor={teaserGrads.outer[3]} />
                  </linearGradient>
                </defs>

                {/* Strap */}
                <rect x="120" y="20" width="60" height="90" rx="3" fill="#8b5a2b" opacity="0.9" />
                <rect x="120" y="190" width="60" height="90" rx="3" fill="#8b5a2b" opacity="0.9" />

                {/* Lugs */}
                <g stroke="url(#teaserCaseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
                  <path d="M 125 100 L 126 82 L 138 82" />
                  <path d="M 175 100 L 174 82 L 162 82" />
                  <path d="M 125 200 L 126 218 L 138 218" />
                  <path d="M 175 200 L 174 218 L 162 218" />
                </g>

                {/* Watch Case */}
                <circle cx="150" cy="150" r="50" fill="url(#teaserCaseGrad)" />
                <circle cx="150" cy="150" r="44" fill="#fafafa" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />

                {/* Dial details */}
                <g stroke="#18181b" strokeWidth="1.5" opacity="0.4">
                  <line x1="150" y1="112" x2="150" y2="117" />
                  <line x1="188" y1="150" x2="183" y2="150" />
                  <line x1="150" y1="188" x2="150" y2="183" />
                  <line x1="112" y1="150" x2="117" y2="150" />
                </g>
                
                <text x="150" y="136" fontSize="5" fontFamily="var(--font-sans)" letterSpacing="1" fill="#18181b" textAnchor="middle" fontWeight="bold" opacity="0.7">AURA</text>

                {/* Hands */}
                <line x1="150" y1="150" x2="132" y2="138" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                <line x1="150" y1="150" x2="174" y2="134" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="150" cy="150" r="3.5" fill={teaserGrads.inner} />
              </svg>
            </div>

            {/* Colors picker toggles */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Teaser Casing:</span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => setTeaserCasing('gold')}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#d4af37',
                    border: teaserCasing === 'gold' ? '2px solid var(--text-primary)' : '1px solid rgba(255,255,255,0.2)',
                    cursor: 'pointer'
                  }}
                  aria-label="Teaser Gold Bezel"
                />
                <button 
                  onClick={() => setTeaserCasing('black')}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#27272a',
                    border: teaserCasing === 'black' ? '2px solid var(--text-primary)' : '1px solid rgba(255,255,255,0.2)',
                    cursor: 'pointer'
                  }}
                  aria-label="Teaser Black Bezel"
                />
                <button 
                  onClick={() => setTeaserCasing('silver')}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#a1a1aa',
                    border: teaserCasing === 'silver' ? '2px solid var(--text-primary)' : '1px solid rgba(255,255,255,0.2)',
                    cursor: 'pointer'
                  }}
                  aria-label="Teaser Silver Bezel"
                />
              </div>
            </div>

          </div>

          {/* Teaser right side: promotional copy */}
          <div>
            <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
              Interactive Workshop
            </span>
            <h2 className="serif" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '20px' }}>
              Bespoke Timepiece Customization
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '32px' }}>
              Configure a watch tailored completely to your personal taste. Choose from hand-polished casings, premium straps, and custom minimal dials. Our workshop handles final calibration, sealing, and serialization individually for each bespoke build.
            </p>
            <Link to="/customizer" className="gold-button">
              Enter Customizer Workshop <ArrowRight size={14} />
            </Link>
          </div>

        </div>
      </section>

      {/* 3. The Aura Standard Timeline */}
      <section className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
            Production Milestones
          </span>
          <h2 style={{ fontSize: '2rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            The Aura Standard
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '30px'
        }} id="timeline-grid">
          {/* Stage 1 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '30px',
            position: 'relative'
          }}>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '1.5rem', fontWeight: 600, color: 'rgba(212,175,55,0.1)' }}>01</span>
            <div style={{ color: 'var(--accent-gold)', marginBottom: '20px' }}><Sparkles size={28} /></div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '10px' }}>Sourcing Materials</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Using hypoallergenic titanium alloys, custom sapphire crystals, and premium straps sourced from world-class artisan workshops.
            </p>
          </div>

          {/* Stage 2 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '30px',
            position: 'relative'
          }}>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '1.5rem', fontWeight: 600, color: 'rgba(212,175,55,0.1)' }}>02</span>
            <div style={{ color: 'var(--accent-gold)', marginBottom: '20px' }}><PenTool size={28} /></div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '10px' }}>Precision Tuning</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Integrating movements designed by Citizen Miyota and winding spring coils to within microscopic tolerances.
            </p>
          </div>

          {/* Stage 3 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '30px',
            position: 'relative'
          }}>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '1.5rem', fontWeight: 600, color: 'rgba(212,175,55,0.1)' }}>03</span>
            <div style={{ color: 'var(--accent-gold)', marginBottom: '20px' }}><Settings size={28} /></div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '10px' }}>Cleanroom Assembly</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Individual setting of dials, markers, and hands in dust-controlled chambers to maintain crystal-clear visibility.
            </p>
          </div>

          {/* Stage 4 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '30px',
            position: 'relative'
          }}>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '1.5rem', fontWeight: 600, color: 'rgba(212,175,55,0.1)' }}>04</span>
            <div style={{ color: 'var(--accent-gold)', marginBottom: '20px' }}><Award size={28} /></div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '10px' }}>Serial Engraving</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Affixing a unique cohort serial ID and final pressure testing to guarantee durability and warrant lifetime claims.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Tabbed Featured Arrivals Grid */}
      <section className="container">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          marginBottom: '48px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '8px' }}>
              Selected Picks
            </span>
            <h2 style={{ fontSize: '2rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Featured Catalog</h2>
          </div>

          {/* Tabs Selector */}
          <div style={{
            display: 'inline-flex',
            background: 'var(--bg-secondary)',
            padding: '6px',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid var(--card-border)',
            gap: '4px'
          }}>
            <button
              onClick={() => setActiveTab('all')}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: activeTab === 'all' ? '#000' : 'var(--text-secondary)',
                background: activeTab === 'all' ? 'var(--accent-gold)' : 'transparent',
                transition: 'all 0.25s ease'
              }}
            >
              All Featured
            </button>
            <button
              onClick={() => setActiveTab('new')}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: activeTab === 'new' ? '#000' : 'var(--text-secondary)',
                background: activeTab === 'new' ? 'var(--accent-gold)' : 'transparent',
                transition: 'all 0.25s ease'
              }}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('best')}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: activeTab === 'best' ? '#000' : 'var(--text-secondary)',
                background: activeTab === 'best' ? 'var(--accent-gold)' : 'transparent',
                transition: 'all 0.25s ease'
              }}
            >
              Best Sellers
            </button>
          </div>
        </div>

        {/* Tabbed Products Render */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px',
          animation: 'fadeIn 0.5s ease'
        }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/shop" className="outline-button">
            View All Catalog Products <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* 5. Luxury Press & Testimonial quote Slider */}
      <section style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px'
          }}>
            <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem' }}>
              Press & Reviews
            </span>

            {/* Stars rating */}
            <div style={{ display: 'flex', gap: '4px' }}>
              {[...Array(pressQuotes[currentQuote].rating)].map((_, i) => (
                <Star key={i} size={16} fill="var(--accent-gold)" stroke="var(--accent-gold)" />
              ))}
            </div>

            {/* Quote with fade transition effect */}
            <blockquote className="serif" style={{
              fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
              lineHeight: '1.5',
              fontWeight: 400,
              color: 'var(--text-primary)',
              minHeight: '140px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontStyle: 'italic'
            }}>
              "{pressQuotes[currentQuote].quote}"
            </blockquote>

            {/* Outlet Name */}
            <cite style={{
              fontSize: '0.9rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              fontStyle: 'normal',
              fontWeight: 600,
              color: 'var(--accent-gold)'
            }}>
              — {pressQuotes[currentQuote].outlet}
            </cite>

            {/* Manual navigation toggles */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '24px' }}>
              <button 
                onClick={handlePrevQuote} 
                style={{
                  padding: '12px',
                  borderRadius: '50%',
                  border: '1px solid var(--card-border)',
                  color: 'var(--text-primary)',
                  display: 'flex'
                }}
                className="arrow-circle"
                aria-label="Previous review"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={handleNextQuote} 
                style={{
                  padding: '12px',
                  borderRadius: '50%',
                  border: '1px solid var(--card-border)',
                  color: 'var(--text-primary)',
                  display: 'flex'
                }}
                className="arrow-circle"
                aria-label="Next review"
              >
                <ChevronRight size={20} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 6. Editorial Newsletter Signup Banner */}
      <section className="container">
        <div style={{
          background: 'linear-gradient(to right, rgba(10, 10, 11, 0.95), rgba(26, 26, 31, 0.9)), url("https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1600&auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-lg)',
          padding: '80px 60px',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '60px',
          alignItems: 'center'
        }} id="newsletter-grid">
          <div>
            <span className="badge badge-gold" style={{ marginBottom: '16px', display: 'inline-block' }}>Exclusive Circle</span>
            <h2 className="serif" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '20px' }}>
              Subscribe to the <br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent-gold)' }}>Aura Journal</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.7', maxWidth: '500px' }}>
              Join our journal to receive private designer updates, early notifications for limited-run serial releases, and a welcome privilege for your first bespoke build.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {subscribed ? (
              <div className="glass" style={{
                color: 'var(--accent-gold)',
                fontWeight: 600,
                fontSize: '1rem',
                padding: '24px',
                borderRadius: 'var(--border-radius-md)',
                textAlign: 'center',
                border: '1px solid rgba(212,175,55,0.2)'
              }}>
                Welcome. Verification email sent to your address.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: '16px 20px',
                    fontSize: '0.9rem',
                    color: 'var(--text-primary)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
                  }}
                />
                <button 
                  type="submit" 
                  className="gold-button"
                  style={{ justifyContent: 'center', padding: '16px' }}
                >
                  Request Early Access <ArrowRight size={16} />
                </button>
              </form>
            )}
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              We value your privacy. Unsubscribe at any time.
            </span>
          </div>
        </div>
      </section>

      {/* Styled Animations for Split Hero & elements */}
      <style>{`
        .hero-zoom-img {
          transform: scale(1.0);
        }
        .hero-img-box:hover .hero-zoom-img {
          transform: scale(1.05);
        }
        .arrow-circle {
          transition: all 0.3s ease;
          background: transparent;
        }
        .arrow-circle:hover {
          background: rgba(255,255,255,0.05) !important;
          border-color: var(--accent-gold) !important;
          color: var(--accent-gold) !important;
        }
        @keyframes scrollBarAnim {
          0% { top: -15px; }
          50% { top: 30px; }
          100% { top: 30px; opacity: 0; }
        }
        @media (max-width: 992px) {
          #hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .hero-img-box {
            height: 380px !important;
          }
          #teaser-grid, #newsletter-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding: 40px 24px !important;
          }
        }
      `}</style>

    </div>
  );
};
