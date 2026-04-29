import React, { useState } from 'react';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import './styles/App.css';

function App() {
  const [currentView, setCurrentView] = useState('listing');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  const handleBackToListing = () => {
    setCurrentView('listing');
    setSelectedProductId(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🛍️ Product Catalog</h1>
          <p className="app-subtitle">Your one-stop shop for amazing products</p>
        </div>
      </header>

      <main className="app-main">
        {currentView === 'listing' ? (
          <ProductListing onProductClick={handleProductClick} />
        ) : (
          <ProductDetail productId={selectedProductId} onBack={handleBackToListing} />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Product Catalog. Built with React & Node.js</p>
      </footer>
    </div>
  );
}

export default App;
