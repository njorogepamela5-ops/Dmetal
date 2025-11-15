import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import '../App.css'; // Correct path to App.css

export default function ProductList({ onStartCounting }) {
  const [products, setProducts] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error fetching products:', error);
    } else {
      setProducts(data);
    }
  }

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const startCounting = () => {
    const selectedProducts = products.filter((p) => selectedIds.includes(p.id));
    if (selectedProducts.length === 0) {
      alert('Please select at least one product to count');
      return;
    }
    onStartCounting(selectedProducts);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Products</h1>

      <div className="product-grid">
        {products.map((p) => (
          <div
            key={p.id}
            className={`product-item ${selectedIds.includes(p.id) ? 'selected' : ''}`}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={selectedIds.includes(p.id)}
                onChange={() => toggleSelect(p.id)}
                style={{ marginRight: 10 }}
              />
              <div>
                <strong>{p.name}</strong>
                <div>Stock: {p.current_stock}</div>
              </div>
            </label>
            {selectedIds.includes(p.id) && <span style={{ color: '#1976D2', fontWeight: 'bold' }}>✓</span>}
          </div>
        ))}
      </div>

      <button
        onClick={startCounting}
        style={{
          marginTop: 20,
          padding: '10px 20px',
          fontSize: 16,
          cursor: 'pointer',
          borderRadius: 8,
          backgroundColor: '#1976D2',
          color: 'white',
          border: 'none',
        }}
      >
        Count Selected ({selectedIds.length})
      </button>
    </div>
  );
}
