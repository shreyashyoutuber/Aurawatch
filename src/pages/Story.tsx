import React from 'react';
import { ArrowRight, Feather, ShieldAlert, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Story: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '100px', paddingBottom: '100px' }} className="animate-fade-in">
      
      {/* Editorial Hero Banner */}
      <section style={{
        position: 'relative',
        height: '70vh',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(to top, rgba(10, 10, 11, 0.95) 10%, rgba(10, 10, 11, 0.3) 50%, rgba(10, 10, 11, 0.1) 100%), url("https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1600&auto=format&fit=crop&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderBottom: '1px solid var(--card-border)'
      }}>
        <div className="container" style={{ width: '100%' }}>
          <div style={{ maxWidth: '680px' }}>
            <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '16px' }}>
              Our Roots & Narrative
            </span>
            <h1 className="serif" style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: '24px',
              letterSpacing: '-0.02em'
            }}>
              Crafting Objects <br />
              With <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>Patient Precision</span>
            </h1>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.7',
              maxWidth: '550px'
            }}>
              Born from a quiet rejection of temporary fashion, Aura designs essential timepieces engineered to endure a lifetime and gather beauty with age.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '60px',
        alignItems: 'center'
      }}>
        <div>
          <span className="badge badge-gold" style={{ marginBottom: '16px', display: 'inline-block' }}>
            Our Manifesto
          </span>
          <h2 className="serif" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '24px' }}>
            Rejecting the noise. <br />Embracing the slow.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.8', marginBottom: '20px' }}>
            In a world dominated by instant obsolescence and rapid production cycles, we make a deliberate choice to stand apart. We believe that an object carries the energy of its creation. By sourcing materials slow-tanned with tree bark, machining aerospace metal alloys, and assembling components by hand, we create items that feel grounded, purposeful, and permanent.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.8' }}>
            Our timepieces do not merely count minutes; they commemorate them. Our premium straps do not wear out; they settle into your daily patterns, developing a rich, custom patina that narrates your personal journey.
          </p>
        </div>
        <div style={{
          position: 'relative',
          borderRadius: 'var(--border-radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--card-border)'
        }}>
          <img 
            src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=800&auto=format&fit=crop&q=80" 
            alt="Watch Assembly Tool Bench"
            style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </section>

      {/* Materials Deep Dive */}
      <section style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)',
        padding: '100px 0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
              Uncompromising Standards
            </span>
            <h2 className="serif" style={{ fontSize: '2.25rem', fontWeight: 400, letterSpacing: '0.02em' }}>
              The Anatomy of Our Materials
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px'
          }}>
            {/* Material 1 */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--border-radius-md)',
              padding: '36px',
              transition: 'transform 0.3s ease'
            }} className="material-card">
              <div style={{ color: 'var(--accent-gold)', marginBottom: '24px' }}>
                <Award size={32} />
              </div>
              <h3 className="serif" style={{ fontSize: '1.4rem', fontWeight: 400, marginBottom: '16px' }}>
                Surgical & Titanium Casing
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>
                We build our watch cases with 316L stainless steel and surgical titanium alloy. Lightweight, highly corrosion-resistant, and completely hypoallergenic, these metals withstand everyday impact while maintaining a refined weight on the wrist.
              </p>
            </div>

            {/* Material 2 */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--border-radius-md)',
              padding: '36px',
              transition: 'transform 0.3s ease'
            }} className="material-card">
              <div style={{ color: 'var(--accent-gold)', marginBottom: '24px' }}>
                <Feather size={32} />
              </div>
              <h3 className="serif" style={{ fontSize: '1.4rem', fontWeight: 400, marginBottom: '16px' }}>
                Tuscan Vegetable Leather
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>
                Our straps are crafted from vegetable-tanned leather sourced from historic family-owned tanneries in Tuscany, Italy. Tanned using natural organic tannins from oak and chestnut bark, it is free of heavy metals and ages with a beautiful, natural shine.
              </p>
            </div>

            {/* Material 3 */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--border-radius-md)',
              padding: '36px',
              transition: 'transform 0.3s ease'
            }} className="material-card">
              <div style={{ color: 'var(--accent-gold)', marginBottom: '24px' }}>
                <ShieldAlert size={32} />
              </div>
              <h3 className="serif" style={{ fontSize: '1.4rem', fontWeight: 400, marginBottom: '16px' }}>
                Sapphire Coated Crystal
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>
                To shield watch faces, we employ ultra-hard double-domed mineral crystals finished with an anti-reflective sapphire coating. This ensures optimal readability in direct glare and high resistance against accidental scrapes or daily wear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Production Process Grid */}
      <section className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '80px',
        alignItems: 'center'
      }} id="story-grid-section">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px'
        }} className="story-image-group">
          <img 
            src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&auto=format&fit=crop&q=80" 
            alt="Artisan Watch Detail Close Up" 
            style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--card-border)' }}
          />
          <img 
            src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&auto=format&fit=crop&q=80" 
            alt="Handcrafted Leather Watch Strap" 
            style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--card-border)', marginTop: '30px' }}
          />
        </div>

        <div>
          <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
            Circular Vision
          </span>
          <h2 className="serif" style={{ fontSize: '2rem', fontWeight: 400, marginBottom: '24px', lineHeight: 1.3 }}>
            Serialized assembly, built to be repaired.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '20px' }}>
            Every single watch is hand-stamped with a unique serial number marking its production cohort. We maintain meticulous design blueprints for every collection, allowing us to repair, re-strap, or adjust components for decades. 
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '32px' }}>
            We back our premium straps with a lifetime structural guarantee, and our watches with a 5-year movement warranty. If you ever require servicing, our workshop artisans will restore it to its optimal state.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/customizer" className="gold-button">
              Bespoke Watch Customizer <ArrowRight size={14} />
            </Link>
            <Link to="/faq#care" className="outline-button">
              Product Care Guide
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .material-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.25);
        }
        @media (max-width: 768px) {
          #story-grid-section {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .story-image-group {
            margin-top: 0 !important;
          }
          .story-image-group img {
            margin-top: 0 !important;
            height: 180px !important;
          }
        }
      `}</style>
    </div>
  );
};
