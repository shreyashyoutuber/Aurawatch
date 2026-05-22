import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import type { Product } from '../data/products';

interface OptionItem {
  id: string;
  name: string;
  priceAdd: number;
  value: string;
  colorHex?: string;
  bgHex?: string;
}

export const Customizer: React.FC = () => {
  const { addToCart } = useShop();

  // Customizer State
  const [casing, setCasing] = useState<string>('silver');
  const [strap, setStrap] = useState<string>('cognac');
  const [dial, setDial] = useState<string>('white');

  // Option Sets
  const casings: OptionItem[] = [
    { id: 'silver', name: 'Brushed Silver Steel', priceAdd: 0, value: 'silver', bgHex: '#b0b3b8' },
    { id: 'gold', name: '18k Polished Gold', priceAdd: 40, value: 'gold', bgHex: '#d4af37' },
    { id: 'black', name: 'Matte Onyx Black', priceAdd: 20, value: 'black', bgHex: '#27272a' },
    { id: 'rosegold', name: 'Polished Rose Gold', priceAdd: 30, value: 'rosegold', bgHex: '#dc9e8a' },
  ];

  const straps: OptionItem[] = [
    { id: 'cognac', name: 'Italian Cognac Leather', priceAdd: 30, value: 'cognac', bgHex: '#8b5a2b' },
    { id: 'blackmesh', name: 'Matte Black Steel Mesh', priceAdd: 25, value: 'blackmesh', bgHex: '#1f1f23' },
    { id: 'sandcanvas', name: 'Sand Utility Canvas', priceAdd: 15, value: 'sandcanvas', bgHex: '#c2a679' },
    { id: 'ivory', name: 'Ivory Cream Leather', priceAdd: 30, value: 'ivory', bgHex: '#eae6df' },
  ];

  const dials: OptionItem[] = [
    { id: 'white', name: 'Minimalist White Dial', priceAdd: 0, value: 'white', bgHex: '#f4f4f5' },
    { id: 'onyx', name: 'Triple Chronograph Onyx', priceAdd: 50, value: 'onyx', bgHex: '#121214' },
    { id: 'golddial', name: 'Sunburst Gold Dial', priceAdd: 40, value: 'golddial', bgHex: '#e5c053' },
  ];

  // Helper values
  const activeCasing = casings.find(c => c.value === casing) || casings[0];
  const activeStrap = straps.find(s => s.value === strap) || straps[0];
  const activeDial = dials.find(d => d.value === dial) || dials[0];

  const basePrice = 199;
  const totalPrice = basePrice + activeCasing.priceAdd + activeStrap.priceAdd + activeDial.priceAdd;

  // Generate colors for the SVG watch preview
  const getStrapColor = () => {
    switch (strap) {
      case 'cognac': return '#8b5a2b';
      case 'blackmesh': return '#1f1f23';
      case 'sandcanvas': return '#c2a679';
      case 'ivory': return '#eae6df';
      default: return '#8b5a2b';
    }
  };

  const getCaseGradients = () => {
    switch (casing) {
      case 'gold':
        return {
          outer: ['#fdf0cd', '#d4af37', '#b58c1e', '#e6c35c'],
          inner: '#d4af37',
          highlights: '#f3cf65'
        };
      case 'black':
        return {
          outer: ['#52525b', '#18181b', '#09090b', '#27272a'],
          inner: '#18181b',
          highlights: '#3f3f46'
        };
      case 'rosegold':
        return {
          outer: ['#fce7e0', '#dca694', '#c38f7e', '#f4bca9'],
          inner: '#dca694',
          highlights: '#f7cfc4'
        };
      case 'silver':
      default:
        return {
          outer: ['#fafafa', '#a1a1aa', '#52525b', '#d4d4d8'],
          inner: '#a1a1aa',
          highlights: '#d4d4d8'
        };
    }
  };

  const getDialStyle = () => {
    switch (dial) {
      case 'onyx':
        return { bg: '#121214', text: '#e4e4e7', accent: '#d4af37' };
      case 'golddial':
        return { bg: '#e5c053', text: '#3f3f46', accent: '#000000' };
      case 'white':
      default:
        return { bg: '#fafafa', text: '#18181b', accent: getCaseGradients().inner };
    }
  };

  const gradients = getCaseGradients();
  const dialStyle = getDialStyle();
  const strapColor = getStrapColor();

  // Render watch SVG template
  const renderWatchSvg = (isForCart = false) => {
    const size = isForCart ? 200 : 380;
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 300 300" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', margin: '0 auto', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.45))' }}
      >
        <defs>
          {/* Casing metal radial gradient */}
          <linearGradient id="caseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradients.outer[0]} />
            <stop offset="35%" stopColor={gradients.outer[1]} />
            <stop offset="70%" stopColor={gradients.outer[2]} />
            <stop offset="100%" stopColor={gradients.outer[3]} />
          </linearGradient>

          {/* Strap stitch pattern (canvas / leather) */}
          <pattern id="stitchPattern" width="10" height="20" patternUnits="userSpaceOnUse">
            <line x1="2" y1="2" x2="2" y2="8" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="2,2" />
          </pattern>
          
          {/* Mesh strap pattern overlay */}
          {strap === 'blackmesh' && (
            <pattern id="meshPattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <path d="M 0 3 L 6 3 M 3 0 L 3 6" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <path d="M 0 0 L 6 6 M 6 0 L 0 6" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
            </pattern>
          )}
        </defs>

        {/* Watch Strap */}
        <g id="strap">
          {/* Top Strap */}
          <rect x="115" y="15" width="70" height="100" rx="3" fill={strapColor} />
          {/* Top Strap Details */}
          {strap === 'blackmesh' ? (
            <rect x="115" y="15" width="70" height="100" rx="3" fill="url(#meshPattern)" />
          ) : (
            <>
              {/* Stitching left and right */}
              <line x1="120" y1="15" x2="120" y2="115" stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="180" y1="15" x2="180" y2="115" stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3,3" />
              {/* Strap shading */}
              <rect x="115" y="15" width="70" height="100" fill="linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0), rgba(0,0,0,0.2))" />
            </>
          )}

          {/* Bottom Strap */}
          <rect x="115" y="185" width="70" height="100" rx="3" fill={strapColor} />
          {/* Bottom Strap Details */}
          {strap === 'blackmesh' ? (
            <rect x="115" y="185" width="70" height="100" rx="3" fill="url(#meshPattern)" />
          ) : (
            <>
              <line x1="120" y1="185" x2="120" y2="285" stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="180" y1="185" x2="180" y2="285" stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3,3" />
              <rect x="115" y="185" width="70" height="100" fill="linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0), rgba(0,0,0,0.2))" />
            </>
          )}

          {/* Watch band keepers (loops) for leather/canvas */}
          {strap !== 'blackmesh' && (
            <rect x="112" y="210" width="76" height="14" rx="2" fill={strapColor} filter="brightness(0.85)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
          )}
        </g>

        {/* Casing Lugs */}
        <g id="lugs" stroke="url(#caseGrad)" strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M 120 100 L 122 80 L 135 80" />
          <path d="M 180 100 L 178 80 L 165 80" />
          <path d="M 120 200 L 122 220 L 135 220" />
          <path d="M 180 200 L 178 220 L 165 220" />
        </g>

        {/* Watch Case (Outer) */}
        <circle cx="150" cy="150" r="54" fill="url(#caseGrad)" />
        
        {/* Crown (Dial setter button) */}
        <rect x="202" y="144" width="8" height="12" rx="1.5" fill="url(#caseGrad)" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
        <line x1="205" y1="144" x2="205" y2="156" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
        <line x1="208" y1="144" x2="208" y2="156" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />

        {/* Watch Bezel Ring */}
        <circle cx="150" cy="150" r="48" fill={dialStyle.bg} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />

        {/* Dial Content */}
        <g id="dial-face">
          {/* Ticks/Indices */}
          <g stroke={dialStyle.text} strokeWidth="1.5" opacity="0.6">
            {/* 12, 3, 6, 9 ticks */}
            <line x1="150" y1="106" x2="150" y2="112" />
            <line x1="194" y1="150" x2="188" y2="150" />
            <line x1="150" y1="194" x2="150" y2="188" />
            <line x1="106" y1="150" x2="112" y2="150" />
          </g>

          {/* Detailed ticks for white / onyx */}
          {dial !== 'white' && (
            <g stroke={dialStyle.text} strokeWidth="0.75" opacity="0.3">
              {/* Hour intermediate markers */}
              <line x1="172" y1="112" x2="169" y2="117" />
              <line x1="188" y1="128" x2="183" y2="131" />
              <line x1="188" y1="172" x2="183" y2="169" />
              <line x1="172" y1="188" x2="169" y2="183" />
              <line x1="128" y1="188" x2="131" y2="183" />
              <line x1="112" y1="172" x2="117" y2="169" />
              <line x1="112" y1="128" x2="117" y2="131" />
              <line x1="128" y1="106" x2="131" y2="112" />
            </g>
          )}

          {/* Chronograph Sub-dials */}
          {dial === 'onyx' && (
            <g stroke="rgba(255,255,255,0.25)" strokeWidth="0.75" fill="none">
              {/* Left Sub-dial */}
              <circle cx="136" cy="150" r="10" />
              <line x1="136" y1="150" x2="132" y2="147" stroke={dialStyle.accent} />
              
              {/* Right Sub-dial */}
              <circle cx="164" cy="150" r="10" />
              <line x1="164" y1="150" x2="167" y2="146" stroke={dialStyle.accent} />
              
              {/* Bottom Sub-dial */}
              <circle cx="150" cy="164" r="10" />
              <line x1="150" y1="164" x2="150" y2="170" stroke={dialStyle.accent} />
            </g>
          )}

          {/* Brand Logo text inside dial */}
          <text 
            x="150" 
            y="132" 
            fontSize="5.5" 
            fontFamily="var(--font-sans)" 
            letterSpacing="1"
            fill={dialStyle.text} 
            textAnchor="middle" 
            fontWeight="bold"
            opacity="0.8"
          >
            AURA
          </text>

          {/* Sub-text "Chronograph" or "Bespoke" */}
          <text 
            x="150" 
            y="176" 
            fontSize="3.5" 
            fontFamily="var(--font-sans)" 
            letterSpacing="0.5"
            fill={dialStyle.accent || dialStyle.text} 
            textAnchor="middle" 
            opacity="0.6"
          >
            {dial === 'onyx' ? 'CHRONOGRAPH' : 'BESPOKE'}
          </text>
          
          {/* Date window (only on chronograph/white) */}
          {dial !== 'golddial' && (
            <g>
              <rect x="170" y="146" width="10" height="8" rx="1" fill="rgba(0,0,0,0.1)" stroke={dialStyle.text} strokeWidth="0.5" opacity="0.3" />
              <text x="175" y="152" fontSize="5" fontFamily="var(--font-sans)" fill={dialStyle.text} textAnchor="middle" fontWeight="bold">22</text>
            </g>
          )}

          {/* Hands set at elegant 10:10 */}
          {/* Hour hand */}
          <line 
            x1="150" 
            y1="150" 
            x2="128" 
            y2="136" 
            stroke={dialStyle.text} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          {/* Minute hand */}
          <line 
            x1="150" 
            y1="150" 
            x2="178" 
            y2="130" 
            stroke={dialStyle.text} 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />
          
          {/* Seconds hand (thin gold or accent line) */}
          <line 
            x1="150" 
            y1="150" 
            x2="150" 
            y2="114" 
            stroke={gradients.inner} 
            strokeWidth="0.75" 
            strokeLinecap="round" 
          />

          {/* Center cap cover */}
          <circle cx="150" cy="150" r="3.5" fill={gradients.inner} stroke={dialStyle.text} strokeWidth="0.5" />
        </g>

        {/* Watch Glass glare highlight (Premium effect) */}
        <path 
          d="M 106 130 A 46 46 0 0 1 194 130 A 48 48 0 0 0 106 130 Z" 
          fill="rgba(255,255,255,0.06)" 
        />
        <path 
          d="M 112 120 A 45 45 0 0 1 188 120 A 46 46 0 0 0 112 120 Z" 
          fill="rgba(255,255,255,0.03)" 
        />
      </svg>
    );
  };

  // Convert SVG component to dynamic image Data URI
  const getWatchSvgDataUri = () => {
    // Basic SVG string representation of active selections to pass to cart drawer
    const caseColorStr = activeCasing.value;
    const strapColorStr = activeStrap.value;
    const dialColorStr = activeDial.value;

    const caseColors: Record<string, string> = {
      gold: '%23d4af37',
      black: '%2327272a',
      rosegold: '%23dc9e8a',
      silver: '%23a1a1aa'
    };

    const strapColors: Record<string, string> = {
      cognac: '%238b5a2b',
      blackmesh: '%231f1f23',
      sandcanvas: '%23c2a679',
      ivory: '%23eae6df'
    };

    const dialColors: Record<string, string> = {
      white: '%23fafafa',
      onyx: '%23121214',
      golddial: '%23e5c053'
    };

    const cCol = caseColors[caseColorStr];
    const sCol = strapColors[strapColorStr];
    const dCol = dialColors[dialColorStr];
    const txt = dialColorStr === 'white' ? '%2318181b' : '%23e4e4e7';

    // Simple robust encoded SVG representing the custom configuration
    const svgString = `<svg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='200' fill='%23151519' rx='8'/><rect x='80' y='10' width='40' height='180' fill='${sCol}' rx='2'/><circle cx='100' cy='100' r='50' fill='${cCol}'/><circle cx='100' cy='100' r='42' fill='${dCol}'/><text x='100' y='92' font-size='6' font-family='sans-serif' fill='${txt}' text-anchor='middle' font-weight='bold' letter-spacing='1'>AURA</text><text x='100' y='114' font-size='4.5' font-family='sans-serif' fill='${cCol}' text-anchor='middle' opacity='0.7'>BESPOKE</text><line x1='100' y1='100' x2='85' y2='90' stroke='${txt}' stroke-width='2' stroke-linecap='round'/><line x1='100' y1='100' x2='120' y2='88' stroke='${txt}' stroke-width='1.5' stroke-linecap='round'/><circle cx='100' cy='100' r='3.5' fill='${cCol}'/></svg>`;
    return `data:image/svg+xml;utf8,${svgString}`;
  };

  const handleAddToCart = () => {
    const customWatchProduct: Product = {
      id: `custom-watch-${Date.now()}`,
      name: 'Aura Bespoke Timepiece',
      price: totalPrice,
      category: 'watches',
      description: `Custom ${activeCasing.name} casing with ${activeStrap.name} strap and ${activeDial.name}.`,
      longDescription: `A handcrafted custom timepiece matching a 40mm surgical titanium case in ${activeCasing.name} plating, configured with a high-durability ${activeStrap.name} band, and a custom engineered ${activeDial.name}. Hand assembled and tested individually.`,
      images: [getWatchSvgDataUri()], // Inject dynamic data URI representing custom SVG
      rating: 5.0,
      stock: 99,
      features: [
        `Custom Casing: ${activeCasing.name}`,
        `Strap Config: ${activeStrap.name}`,
        `Dial Selection: ${activeDial.name}`,
        'Surgical Grade 316L Base',
        'Lifetime Assembly Guarantee'
      ],
      specs: {
        'Casing Plating': activeCasing.name,
        'Strap Material': activeStrap.name,
        'Dial Configuration': activeDial.name,
        'Movement': 'Miyota Japanese Quartz',
        'Water Resistance': '5 ATM / 50m',
        'Glass Crystal': 'Sapphire-Coated Mineral Lens',
        'Bespoke Assembly': 'Individually serialized & hand-assembled'
      },
      reviews: []
    };

    addToCart(customWatchProduct, 1);
  };

  return (
    <div style={{ padding: '60px 0 100px 0' }} className="container animate-fade-in">
      {/* Intro Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
          Interactive Workshop
        </span>
        <h1 className="serif" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 400, letterSpacing: '-0.01em', marginBottom: '20px' }}>
          Design Your Timepiece
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1rem', lineHeight: '1.7' }}>
          Select your choice of hand-plated casings, vegetable-tanned straps, and crafted dials. Our workshop will assemble and calibrate your bespoke watch to order.
        </p>
      </div>

      {/* Grid Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '60px',
        alignItems: 'start'
      }} id="customizer-grid">
        
        {/* Left Column: SVG Preview */}
        <div style={{
          position: 'sticky',
          top: 'calc(var(--header-height) + 20px)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-lg)',
          padding: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '450px',
          boxShadow: 'var(--shadow-md)'
        }} className="customizer-preview-box">
          {renderWatchSvg()}
        </div>

        {/* Right Column: Customizer Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          
          {/* Section 1: Casing */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                1. Casing Finish
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{activeCasing.name}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {casings.map(option => (
                <button
                  key={option.id}
                  onClick={() => setCasing(option.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-md)',
                    border: casing === option.value ? '1px solid var(--accent-gold)' : '1px solid var(--card-border)',
                    background: casing === option.value ? 'var(--accent-gold-light)' : 'var(--bg-secondary)',
                    flex: '1 1 calc(50% - 12px)',
                    minWidth: '150px',
                    textAlign: 'left',
                    color: casing === option.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: option.bgHex,
                    display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{option.name}</span>
                    <span style={{ fontSize: '0.75rem' }}>{option.priceAdd === 0 ? 'Included' : `+$${option.priceAdd}`}</span>
                  </div>
                  {casing === option.value && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--accent-gold)' }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Strap */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                2. Strap Selection
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{activeStrap.name}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {straps.map(option => (
                <button
                  key={option.id}
                  onClick={() => setStrap(option.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-md)',
                    border: strap === option.value ? '1px solid var(--accent-gold)' : '1px solid var(--card-border)',
                    background: strap === option.value ? 'var(--accent-gold-light)' : 'var(--bg-secondary)',
                    flex: '1 1 calc(50% - 12px)',
                    minWidth: '150px',
                    textAlign: 'left',
                    color: strap === option.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '3px',
                    background: option.bgHex,
                    display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{option.name}</span>
                    <span style={{ fontSize: '0.75rem' }}>{option.priceAdd === 0 ? 'Included' : `+$${option.priceAdd}`}</span>
                  </div>
                  {strap === option.value && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--accent-gold)' }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Dial */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                3. Dial Design
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{activeDial.name}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {dials.map(option => (
                <button
                  key={option.id}
                  onClick={() => setDial(option.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-md)',
                    border: dial === option.value ? '1px solid var(--accent-gold)' : '1px solid var(--card-border)',
                    background: dial === option.value ? 'var(--accent-gold-light)' : 'var(--bg-secondary)',
                    flex: '1 1 calc(50% - 12px)',
                    minWidth: '150px',
                    textAlign: 'left',
                    color: dial === option.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: option.bgHex,
                    display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{option.name}</span>
                    <span style={{ fontSize: '0.75rem' }}>{option.priceAdd === 0 ? 'Included' : `+$${option.priceAdd}`}</span>
                  </div>
                  {dial === option.value && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--accent-gold)' }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Box & Add to Cart */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Bespoke Base Timepiece</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>${basePrice}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Casing Plating ({activeCasing.name})</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{activeCasing.priceAdd === 0 ? '—' : `+$${activeCasing.priceAdd}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Strap Type ({activeStrap.name})</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{activeStrap.priceAdd === 0 ? '—' : `+$${activeStrap.priceAdd}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Dial Layout ({activeDial.name})</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{activeDial.priceAdd === 0 ? '—' : `+$${activeDial.priceAdd}`}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '1.25rem',
                borderTop: '1px dashed var(--card-border)',
                paddingTop: '16px',
                marginTop: '8px'
              }}>
                <span>Total Price</span>
                <span style={{ color: 'var(--accent-gold)' }}>${totalPrice}</span>
              </div>
            </div>

            {/* Build Summary Description */}
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Your watch is built-to-order. Our master artisans in our local workshop hand-assemble the case, fit the indices, install the hands, calibrate quartz movements, and finish with a full pressure check. Assembled custom pieces ship in 3-5 business days.
            </p>

            {/* Cart Button */}
            <button 
              onClick={handleAddToCart}
              className="gold-button"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '16px',
                fontSize: '0.9rem'
              }}
            >
              Add Bespoke Build to Cart <ShoppingBag size={16} />
            </button>
          </div>

          {/* Guarantee Badges */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            textAlign: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={20} style={{ color: 'var(--accent-gold)' }} />
              <span>2-Year Watch Warranty</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <HelpCircle size={20} style={{ color: 'var(--accent-gold)' }} />
              <span>Complimentary Support</span>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          #customizer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .customizer-preview-box {
            position: relative !important;
            top: 0 !important;
            min-height: 300px !important;
            padding: 20px !important;
          }
        }
      `}</style>

    </div>
  );
};
