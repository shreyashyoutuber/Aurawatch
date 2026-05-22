import React from 'react';
import { Search, RotateCcw, Check, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const FilterSidebar: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    inStockOnly,
    setInStockOnly,
    resetFilters
  } = useShop();

  const categories = [
    { id: 'chronograph', name: 'Chronograph' },
    { id: 'classic', name: 'Classic Leather' },
    { id: 'automatic', name: 'Automatic Mechanical' },
    { id: 'active', name: 'Active Utility' },
    { id: 'minimalist', name: 'Minimalist' }
  ];

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      }
      return [...prev, categoryId];
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }}>
      {/* Title / Clear Filters */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--card-border)',
        paddingBottom: '16px'
      }}>
        <h3 style={{ fontSize: '1.1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Filters</h3>
        <button 
          onClick={resetFilters}
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
          className="reset-filters-btn"
        >
          <RotateCcw size={12} /> Clear All
        </button>
      </div>

      {/* Live Search Bar */}
      <div>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', color: 'var(--text-secondary)' }}>
          Search Catalog
        </h4>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--border-radius-sm)',
          padding: '10px 14px',
          gap: '10px'
        }}>
          <Search size={16} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Type search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', fontSize: '0.85rem', color: 'var(--text-primary)' }}
          />
        </div>
      </div>

      {/* Categories Multi-Select */}
      <div>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Categories
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {categories.map((cat) => {
            const isChecked = selectedCategories.includes(cat.id);
            return (
              <label 
                key={cat.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  color: isChecked ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}
              >
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '1px solid var(--text-muted)',
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isChecked ? 'var(--accent-gold)' : 'transparent',
                  borderColor: isChecked ? 'var(--accent-gold)' : 'var(--text-muted)',
                  transition: 'var(--transition-fast)'
                }}>
                  {isChecked && <Check size={12} stroke="#000" strokeWidth={3} />}
                </div>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCategoryChange(cat.id)}
                  style={{ display: 'none' }}
                />
                {cat.name}
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            Price Range
          </h4>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-gold)' }}>
            Up to ${priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="500"
          step="10"
          value={priceRange[1]}
          onChange={handlePriceChange}
          style={{ width: '100%' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
          <span>$0</span>
          <span>$500</span>
        </div>
      </div>

      {/* Minimum Rating Selector */}
      <div>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Minimum Rating
        </h4>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[0, 3, 4, 4.5].map((rating) => {
            const isSelected = minRating === rating;
            return (
              <button
                key={rating}
                onClick={() => setMinRating(rating)}
                style={{
                  flex: 1,
                  padding: '8px 4px',
                  fontSize: '0.8rem',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--accent-gold)' : 'var(--card-border)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: isSelected ? 'var(--accent-gold-light)' : 'var(--bg-secondary)',
                  color: isSelected ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px'
                }}
              >
                {rating === 0 ? 'All' : (
                  <>
                    {rating} <Star size={10} fill={isSelected ? 'var(--accent-gold)' : 'var(--text-muted)'} />
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stock Availability */}
      <div>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          color: inStockOnly ? 'var(--text-primary)' : 'var(--text-secondary)'
        }}>
          <div style={{
            width: '18px',
            height: '18px',
            border: '1px solid var(--text-muted)',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: inStockOnly ? 'var(--accent-gold)' : 'transparent',
            borderColor: inStockOnly ? 'var(--accent-gold)' : 'var(--text-muted)',
            transition: 'var(--transition-fast)'
          }}>
            {inStockOnly && <Check size={12} stroke="#000" strokeWidth={3} />}
          </div>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            style={{ display: 'none' }}
          />
          In Stock Only
        </label>
      </div>
      
      <style>{`
        .reset-filters-btn:hover {
          color: var(--text-primary) !important;
        }
      `}</style>
    </div>
  );
};
