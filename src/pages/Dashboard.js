import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import '../App.css'; // <- fixed path

export default function Dashboard({ onBack }) {
  const [snapshots, setSnapshots] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchSnapshots();
    fetchHistory();
  }, []);

  const fetchSnapshots = async () => {
    const { data, error } = await supabase
      .from('inventory_snapshots')
      .select(`
        id,
        counted_stock,
        counted_at,
        counted_by,
        product:products(name)
      `)
      .order('counted_at', { ascending: false });

    if (error) console.error(error);
    else setSnapshots(data);
  };

  const fetchHistory = async () => {
    const { data, error } = await supabase
      .from('inventory_history')
      .select(`
        id,
        old_stock,
        new_stock,
        changed_at,
        counted_by,
        product:products(name)
      `)
      .order('changed_at', { ascending: false });

    if (error) console.error(error);
    else setHistory(data);
  };

  const clearDashboard = () => {
    setSnapshots([]);
    setHistory([]);
  };

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      <div className="dashboard-buttons">
        <button className="back-btn" onClick={onBack}>Back to Products</button>
        <button className="clear-btn" onClick={clearDashboard}>Clear Dashboard</button>
      </div>

      <section className="dashboard-section">
        <h2>Daily Totals</h2>
        {snapshots.length === 0 ? (
          <p>No snapshots yet.</p>
        ) : (
          <div className="cards-grid">
            {snapshots.map(s => (
              <div key={s.id} className="card snapshot-card">
                <strong>{s.product.name}</strong>
                <p>Counted: {s.counted_stock}</p>
                <p>By: {s.counted_by}</p>
                <p>{new Date(s.counted_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2>History</h2>
        {history.length === 0 ? (
          <p>No history yet.</p>
        ) : (
          <div className="cards-grid">
            {history.map(h => (
              <div key={h.id} className="card history-card">
                <strong>{h.product.name}</strong>
                <p>{h.old_stock} → {h.new_stock}</p>
                <p>By: {h.counted_by}</p>
                <p>{new Date(h.changed_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
