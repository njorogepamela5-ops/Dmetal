import React, { useState } from 'react';
import ProductList from './pages/ProductList';
import Counting from './pages/Counting';
import Dashboard from './pages/Dashboard';

function App() {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showDashboard, setShowDashboard] = useState(false);

  // Show Dashboard page if requested
  if (showDashboard) {
    return <Dashboard onBack={() => setShowDashboard(false)} />;
  }

  // Show Counting page if products are selected
  if (selectedProducts.length > 0) {
    return (
      <Counting
        products={selectedProducts}
        onBack={() => setSelectedProducts([])}
      />
    );
  }

  // Default: show product list with Dashboard button
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <button
        onClick={() => setShowDashboard(true)}
        style={{ marginBottom: 20, padding: '8px 16px', fontSize: 16, cursor: 'pointer' }}
      >
        View Dashboard
      </button>

      <ProductList onStartCounting={setSelectedProducts} />
    </div>
  );
}

export default App;
