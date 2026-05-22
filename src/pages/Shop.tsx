import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid, List, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { FilterSidebar } from '../components/FilterSidebar';

export const Shop: React.FC = () => {
  const {
    productsList,
    searchQuery,
    selectedCategories,
    setSelectedCategories,
    priceRange,
    minRating,
    inStockOnly,
    sortBy,
    setSortBy,
    resetFilters
  } = useShop();

  const [searchParams] = useSearchParams();
  const [isListView, setIsListView] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync category URL param with context filter on mount/URL change
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    }
  }, [searchParams, setSelectedCategories]);

  // Filter products logic
  const filteredProducts = productsList.filter((product) => {
    // 1. Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDesc = product.description.toLowerCase().includes(query);
      const matchesCat = product.category.toLowerCase().includes(query);
      if (!matchesName && !matchesDesc && !matchesCat) return false;
    }

    // 2. Categories
    if (selectedCategories.length > 0) {
      if (!selectedCategories.includes(product.category)) return false;
    }

    // 3. Price Range
    if (product.price > priceRange[1]) return false;

    // 4. Min Rating
    if (product.rating < minRating) return false;

    // 5. In Stock Only
    if (inStockOnly && product.stock === 0) return false;

    return true;
  });

  // Sort products logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'featured':
      default:
        // Featured = isNew products first, then highest rating
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return b.rating - a.rating;
    }
  });

  return (
    <div className="container" style={{ padding: '60px 24px', minHeight: '80vh' }}>
      
      {/* Top Header & Page Info */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '48px',
        borderBottom: '1px solid var(--card-border)',
        paddingBottom: '24px'
      }}>
        <span className="serif" style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontSize: '1.15rem' }}>
          Explore Our Goods
        </span>
        <h1 style={{ fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Product Catalog
        </h1>
      </div>

      {/* Sorting & Layout Toggles Toolbar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--card-border)',
        borderRadius: 'var(--border-radius-sm)',
        padding: '16px 24px',
        marginBottom: '40px',
        gap: '16px',
        flexWrap: 'wrap'
      }}>
        {/* Results Count & Mobile Filter Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="mobile-filter-trigger"
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--border-radius-sm)',
              padding: '10px 16px',
              fontSize: '0.85rem',
              fontWeight: 500,
              display: 'none',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-primary)'
            }}
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
          
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Showing {sortedProducts.length} of {productsList.length} products
          </span>
        </div>

        {/* Toolbar Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          {/* Sorting Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ArrowUpDown size={12} /> Sort By
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '8px 12px',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              <option value="featured">Featured Picks</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {/* Grid / List Layout Toggle */}
          <div className="layout-toggles" style={{ display: 'flex', gap: '4px', border: '1px solid var(--card-border)', borderRadius: 'var(--border-radius-sm)', padding: '2px', background: 'var(--bg-primary)' }}>
            <button
              onClick={() => setIsListView(false)}
              style={{
                padding: '6px',
                borderRadius: '2px',
                background: !isListView ? 'var(--accent-gold-light)' : 'transparent',
                color: !isListView ? 'var(--accent-gold)' : 'var(--text-muted)'
              }}
              aria-label="Grid View"
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setIsListView(true)}
              style={{
                padding: '6px',
                borderRadius: '2px',
                background: isListView ? 'var(--accent-gold-light)' : 'transparent',
                color: isListView ? 'var(--accent-gold)' : 'var(--text-muted)'
              }}
              aria-label="List View"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '40px',
        alignItems: 'start'
      }} className="shop-grid">
        
        {/* Desktop Sidebar Panel */}
        <aside className="shop-sidebar" style={{
          position: 'sticky',
          top: '110px'
        }}>
          <FilterSidebar />
        </aside>

        {/* Mobile Sidebar Modal overlay */}
        {isMobileFilterOpen && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            display: 'flex',
            justifyContent: 'flex-start'
          }}>
            <div 
              onClick={() => setIsMobileFilterOpen(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }}
            />
            <div className="glass animate-fade-in" style={{
              position: 'relative',
              width: '100%',
              maxWidth: '320px',
              height: '100%',
              background: 'var(--bg-secondary)',
              padding: '30px 24px',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                <button onClick={() => setIsMobileFilterOpen(false)} style={{ color: 'var(--text-primary)' }}>Close</button>
              </div>
              <FilterSidebar />
            </div>
          </div>
        )}

        {/* Products Stream */}
        <main style={{ flex: 1 }}>
          {sortedProducts.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px',
              minHeight: '300px',
              background: 'var(--bg-secondary)',
              border: '1px dashed var(--card-border)',
              borderRadius: 'var(--border-radius-md)',
              padding: '40px',
              textAlign: 'center',
              color: 'var(--text-secondary)'
            }}>
              <span className="serif" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>No products found</span>
              <p style={{ fontSize: '0.9rem', maxWidth: '380px' }}>
                Your current combination of search terms, category filters, and price ranges yielded no listings.
              </p>
              <button
                onClick={resetFilters}
                className="gold-button"
                style={{ padding: '10px 20px', fontSize: '0.8rem' }}
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div 
              style={
                isListView 
                  ? { display: 'flex', flexDirection: 'column', gap: '20px' } 
                  : { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '30px' }
              }
              className="products-grid"
            >
              {sortedProducts.map((product) => {
                if (isListView) {
                  // Custom list row component for List View
                  return (
                    <div 
                      key={product.id}
                      style={{
                        display: 'flex',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: 'var(--border-radius-md)',
                        overflow: 'hidden',
                        gap: '24px',
                        transition: 'transform 0.3s ease, border-color 0.3s ease',
                        alignItems: 'center',
                        padding: '16px'
                      }}
                      className="list-item-row"
                    >
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        style={{
                          width: '120px',
                          height: '120px',
                          objectFit: 'cover',
                          borderRadius: 'var(--border-radius-sm)',
                          background: 'var(--bg-tertiary)'
                        }}
                      />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                          {product.category}
                        </span>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>{product.name}</h3>
                        <p style={{ 
                          fontSize: '0.85rem', 
                          color: 'var(--text-secondary)', 
                          display: '-webkit-box', 
                          WebkitLineClamp: 2, 
                          WebkitBoxOrient: 'vertical', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis' 
                        }}>
                          {product.description}
                        </p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', minWidth: '120px' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>${product.price}</span>
                        <a href={`/product/${product.id}`} className="outline-button" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
                          Details
                        </a>
                      </div>
                    </div>
                  );
                } else {
                  return <ProductCard key={product.id} product={product} />;
                }
              })}
            </div>
          )}
        </main>

      </div>

      {/* Styled Responsive Helpers */}
      <style>{`
        @media (max-width: 992px) {
          .shop-grid {
            grid-template-columns: 1fr !important;
          }
          .shop-sidebar {
            display: none !important;
          }
          .mobile-filter-trigger {
            display: flex !important;
          }
        }
        
        .list-item-row:hover {
          transform: translateY(-4px);
          border-color: rgba(212, 175, 55, 0.2);
        }
      `}</style>
    </div>
  );
};
