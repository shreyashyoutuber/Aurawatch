import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Wishlist } from './pages/Wishlist';
import { Customizer } from './pages/Customizer';
import { Story } from './pages/Story';
import { Faq } from './pages/Faq';
import { NotFound } from './pages/NotFound';

import './App.css';

const App: React.FC = () => {
  return (
    <ShopProvider>
      <Router>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)'
        }}>
          {/* Universal Nav */}
          <Navbar />

          {/* Page Routing */}
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/customizer" element={<Customizer />} />
              <Route path="/story" element={<Story />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          {/* Universal Footer */}
          <Footer />

          {/* Cart Sliding Overlay */}
          <CartDrawer />

          {/* Secure Checkout Overlay */}
          <CheckoutModal />
        </div>
      </Router>
    </ShopProvider>
  );
};

export default App;
