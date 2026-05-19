import React, { useState } from 'react';
import { useRole } from '../context/RoleContext';
import { PRODUCTS } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import type { Product } from '../types';
import './Inventory.css';

const Inventory: React.FC = () => {
  const { can } = useRole();
  if (!can('inventory')) return <AccessDenied path="/inventory" />;

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (p: Product) => { setEditId(p.id); setEditStock(p.stock); };
  const saveEdit = () => {
    setProducts((prev) => prev.map((p) => p.id === editId ? { ...p, stock: editStock } : p));
    setEditId(null);
  };
  const toggleActive = (id: string) =>
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, isActive: !p.isActive } : p));

  const lowStockCount = products.filter((p) => p.stock <= p.lowStock).length;
  const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);

  return (
    <div className="inventory-page animate-in">
      <div className="page-header">
        <h1 className="page-title">📦 Inventory</h1>
        <p className="page-sub">Manage stock levels and product status</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><p className="stat-label">Total Products</p><p className="stat-value">{products.length}</p></div>
        <div className="stat-card"><p className="stat-label">Low Stock Alerts</p><p className="stat-value" style={{color:'#f87171'}}>{lowStockCount}</p></div>
        <div className="stat-card"><p className="stat-label">Active Products</p><p className="stat-value">{products.filter(p=>p.isActive).length}</p></div>
        <div className="stat-card"><p className="stat-label">Inventory Value</p><p className="stat-value" style={{fontSize:'1.3rem'}}>${totalValue.toLocaleString()}</p></div>
      </div>

      <div className="inv-toolbar">
        <input className="input" placeholder="🔍 Search inventory…" value={search} onChange={(e)=>setSearch(e.target.value)} style={{maxWidth:260}} />
        <button className="btn btn-primary btn-sm" style={{marginLeft:'auto'}}>+ Add Product</button>
      </div>

      <div className="card" style={{overflow:'hidden'}}>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{display:'flex',alignItems:'center',gap:'0.6rem'}}>
                    <div className="inv-thumb" style={{background:p.cardColor}}>{p.emoji}</div>
                    <span style={{fontWeight:600,fontSize:'0.875rem'}}>{p.name}</span>
                  </div>
                </td>
                <td style={{color:'var(--text-muted)',fontSize:'0.85rem'}}>{p.category}</td>
                <td style={{fontWeight:700}}>${p.price}</td>
                <td>
                  {editId === p.id ? (
                    <div style={{display:'flex',gap:'0.4rem',alignItems:'center'}}>
                      <input
                        type="number" className="input" value={editStock} min={0}
                        onChange={(e)=>setEditStock(Number(e.target.value))}
                        style={{width:70,padding:'0.3rem 0.5rem'}}
                      />
                      <button className="btn btn-success btn-sm" onClick={saveEdit}>✓</button>
                      <button className="btn btn-ghost btn-sm" onClick={()=>setEditId(null)}>✕</button>
                    </div>
                  ) : (
                    <span className={`badge ${p.stock <= p.lowStock ? 'badge-danger' : 'badge-success'}`}>{p.stock} units</span>
                  )}
                </td>
                <td>
                  {p.stock <= p.lowStock
                    ? <span className="badge badge-danger">Low Stock</span>
                    : <span className="badge badge-success">In Stock</span>}
                </td>
                <td>
                  <button
                    className={`toggle-btn ${p.isActive ? 'toggle-on' : 'toggle-off'}`}
                    onClick={() => toggleActive(p.id)}
                  >
                    {p.isActive ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td>
                  <div style={{display:'flex',gap:'0.4rem'}}>
                    <button className="btn btn-ghost btn-sm" onClick={() => startEdit(p)}>✏️ Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
