import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import '../App.css'; 

export default function Counting({ products, onBack }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(products[0].current_stock);

  const product = products[index];

  // Increment/Decrement
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => Math.max(prev - 1, 0));

  // Manual typing handler
  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === "") {
      setCount("");
      return;
    }
    const numeric = parseInt(value, 10);
    if (!isNaN(numeric)) {
      setCount(Math.max(numeric, 0));
    }
  };

  const saveAndNext = async () => {
    try {
      // Prompt for user name
      const countedBy = prompt("Please enter your name:");

      if (!countedBy || countedBy.trim() === "") {
        alert("You must enter a name to save the count.");
        return;
      }

      const oldStock = product.current_stock;

      // Update stock
      const { error: updateError } = await supabase
        .from('products')
        .update({ current_stock: count })
        .eq('id', product.id);
      if (updateError) throw updateError;

      // Snapshot
      const { error: snapshotError } = await supabase
        .from('inventory_snapshots')
        .insert({
          product_id: product.id,
          counted_stock: count,
          counted_by: countedBy
        });
      if (snapshotError) throw snapshotError;

      // History log
      const { error: historyError } = await supabase
        .from('inventory_history')
        .insert({
          product_id: product.id,
          old_stock: oldStock,
          new_stock: count,
          counted_by: countedBy
        });
      if (historyError) throw historyError;

      // Next product
      if (index < products.length - 1) {
        setIndex(index + 1);
        setCount(products[index + 1].current_stock);
      } else {
        alert('All products updated successfully!');
        onBack();
      }
    } catch (err) {
      console.error(err);
      alert('Error saving ' + product.name);
    }
  };

  return (
    <div className="counting-container">
      <h1>Counting: {product.name}</h1>

      <div className="count-input-row">
        <button onClick={decrement} className="decrement-btn">−</button>

        <input
          type="number"
          className="count-input"
          value={count}
          onChange={handleInputChange}
        />

        <button onClick={increment} className="increment-btn">+</button>
      </div>

      <button onClick={saveAndNext} className="save-next-btn">
        Save & Next
      </button>

      <button onClick={onBack} className="back-btn">
        Back to Products
      </button>
    </div>
  );
}
