import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, Shield, Truck, Droplets, BookOpen } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

interface FaqSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: FaqItem[];
}

export const Faq: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('care');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  // Allow scrolling to sections via hash in URL
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.replace('#', '');
      if (['care', 'straps', 'shipping', 'warranty'].includes(sectionId)) {
        setActiveSection(sectionId);
        // Scroll to content
        const el = document.getElementById('faq-content-start');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, []);

  const toggleItem = (sectionId: string, index: number) => {
    const key = `${sectionId}-${index}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sections: FaqSection[] = [
    {
      id: 'care',
      title: 'Timepiece Care Guide',
      icon: <BookOpen size={20} />,
      items: [
        {
          question: 'How do I clean and maintain my Aura watch casing?',
          answer: (
            <span>
              For titanium and stainless steel cases, use a soft microfiber cloth slightly dampened with warm water. Gently wipe the surface to remove oil and dust. Avoid getting water on non-waterproof bands. Never use abrasive cleaners, jewelry polishing cloths, or chemicals as they can strip protective brushed or PVD coatings.
            </span>
          )
        },
        {
          question: 'What are the guidelines for water resistance?',
          answer: (
            <span>
              Aura watches have two primary ratings:
              <br />
              • <strong>3 ATM (30 meters):</strong> Splash-resistant. Suitable for rain and hand-washing. Not suitable for showering, swimming, or snorkeling.
              <br />
              • <strong>5 ATM (50 meters):</strong> Suitable for brief swimming in shallow water or showering. Do not wear while diving, surfing, or playing high-impact water sports.
              <br />
              Always ensure the crown is pushed fully in before any exposure to moisture.
            </span>
          )
        },
        {
          question: 'Quartz vs. Automatic: How do I keep time accurately?',
          answer: (
            <span>
              Our Quartz movement models run on a silver-oxide button battery with a typical life of 2-3 years. If your watch stops or loses time, visit an authorized jeweler to replace the battery. Automatic movements wind themselves with the movement of your wrist. If you haven’t worn your automatic timepiece for over 40 hours, wind the crown clockwise 20-30 times manually before setting the time.
            </span>
          )
        }
      ]
    },
    {
      id: 'straps',
      title: 'Leather Strap Care',
      icon: <Droplets size={20} />,
      items: [
        {
          question: 'How does vegetable-tanned leather age (Patina)?',
          answer: (
            <span>
              Vegetable-tanned leather is a natural, organic material that absorbs elements of your environment—oils from your skin, sunlight, and moisture. Over time, it will develop a dark, lustrous sheen called a patina. This is not a defect, but a mark of quality and character unique to your journey. Avoid chemical protective sprays, which prevent this natural aging process.
            </span>
          )
        },
        {
          question: 'What should I do if my leather watch strap gets wet?',
          answer: (
            <span>
              If exposed to water, gently blot the leather immediately with a dry, absorbent cloth. Allow the strap to air-dry naturally in a cool, well-ventilated room. <strong>Never</strong> use direct heat sources like hair dryers or radiators, as excessive heat will crack the leather fibers and ruin the shape.
            </span>
          )
        },
        {
          question: 'How do I care for my stainless steel or titanium link bracelet?',
          answer: (
            <span>
              To clean a metal link bracelet, detach it from the watch casing if possible. Use a soft brush (like a clean toothbrush) with mild dish soap and warm water to clean between links. Rinse with fresh water and dry thoroughly with a soft cloth. Never use steel wool or harsh chemicals.
            </span>
          )
        }
      ]
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      icon: <Truck size={20} />,
      items: [
        {
          question: 'What are your shipping rates and transit times?',
          answer: (
            <span>
              We offer free worldwide express shipping on all orders over $150. For orders under $150, a flat-rate shipping fee of $15 applies.
              <br />
              • Domestic (US/CA): 2–4 business days.
              <br />
              • International: 4–8 business days (via DHL Express / FedEx).
              <br />
              All shipments are fully insured and require a signature upon delivery.
            </span>
          )
        },
        {
          question: 'How do custom customizer orders ship?',
          answer: (
            <span>
              Bespoke timepieces assembled through our online Customizer are built to order. Please allow 3–5 business days for our workshop to assemble, test, and package your custom timepiece before it is shipped out via Express shipping.
            </span>
          )
        },
        {
          question: 'What is your returns policy?',
          answer: (
            <span>
              We offer a 30-day return policy for unused items in original packaging. To initiate a return, contact our support team to receive a prepaid shipping label. Please note that personalized or bespoke items created in the customizer are subject to a 10% re-stocking fee due to their made-to-order nature.
            </span>
          )
        }
      ]
    },
    {
      id: 'warranty',
      title: 'Warranty & Claims',
      icon: <Shield size={20} />,
      items: [
        {
          question: 'What does the Aura Lifetime Casing Guarantee cover?',
          answer: (
            <span>
              Our Lifetime Casing Guarantee covers structural defects on all titanium and stainless steel watch casings. If a bezel comes loose or a screw threads fail due to normal use, we will repair or replace the casing free of charge. This warranty does not cover scratches, crystal glass, straps, or battery life.
            </span>
          )
        },
        {
          question: 'What does the 5-Year Watch Warranty cover?',
          answer: (
            <span>
              Every Aura timepiece is covered by a 5-year limited movement warranty from the date of purchase. This warranty covers manufacturing defects in the mechanical or quartz watch movement. It does not cover the glass crystal, battery life, straps/bracelets, or damage caused by water ingress beyond the rated ATM limits.
            </span>
          )
        }
      ]
    }
  ];

  const currentSection = sections.find(s => s.id === activeSection) || sections[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', padding: '60px 0 100px 0' }} className="animate-fade-in">
      {/* Header Banner */}
      <section className="container" style={{ textAlign: 'center' }}>
        <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.2rem', display: 'block', marginBottom: '12px' }}>
          Customer Support
        </span>
        <h1 className="serif" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 400, letterSpacing: '-0.01em', marginBottom: '20px' }}>
          Assistance & Product Care
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1rem', lineHeight: '1.7' }}>
          Find detailed guides on preserving your timepieces and leather straps, along with information on shipping, warranties, and exchanges.
        </p>
      </section>

      {/* Tabs and Accordion Section */}
      <section className="container" id="faq-content-start" style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '48px',
        alignItems: 'start'
      }}>
        {/* Navigation Sidebar */}
        <div style={{
          position: 'sticky',
          top: 'calc(var(--header-height) + 20px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-md)',
          padding: '20px'
        }} className="faq-sidebar">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.9rem',
                fontWeight: 600,
                textAlign: 'left',
                width: '100%',
                color: activeSection === section.id ? '#000' : 'var(--text-secondary)',
                background: activeSection === section.id ? 'var(--accent-gold)' : 'transparent',
                transition: 'all 0.3s ease'
              }}
            >
              {section.icon}
              <span>{section.title}</span>
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
            <span style={{ color: 'var(--accent-gold)' }}>{currentSection.icon}</span>
            <h2 className="serif" style={{ fontSize: '1.75rem', fontWeight: 400 }}>{currentSection.title}</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {currentSection.items.map((item, idx) => {
              const isOpen = !!openItems[`${currentSection.id}-${idx}`];
              return (
                <div 
                  key={idx} 
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--border-radius-md)',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Accordion Trigger */}
                  <button
                    onClick={() => toggleItem(currentSection.id, idx)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '20px 24px',
                      textAlign: 'left',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      fontSize: '1rem',
                      background: 'none'
                    }}
                  >
                    <span style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <HelpCircle size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                      {item.question}
                    </span>
                    <ChevronDown 
                      size={18} 
                      style={{ 
                        color: 'var(--text-secondary)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                      }} 
                    />
                  </button>

                  {/* Accordion Content */}
                  <div 
                    style={{
                      maxHeight: isOpen ? '400px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      borderTop: isOpen ? '1px solid var(--card-border)' : 'none'
                    }}
                  >
                    <div style={{
                      padding: '20px 24px 24px 24px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.92rem',
                      lineHeight: '1.7',
                      background: 'rgba(255, 255, 255, 0.01)'
                    }}>
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Styled Responsive rules */}
      <style>{`
        @media (max-width: 768px) {
          #faq-content-start {
            grid-template-columns: 1fr !important;
          }
          .faq-sidebar {
            position: relative !important;
            top: 0 !important;
            flex-direction: row !important;
            overflow-x: auto;
            white-space: nowrap;
            gap: 8px !important;
            padding: 12px !important;
          }
          .faq-sidebar button {
            padding: 10px 14px !important;
            width: auto !important;
          }
        }
      `}</style>
    </div>
  );
};
