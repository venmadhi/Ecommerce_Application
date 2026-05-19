import React, { useState } from 'react';
import { useRole } from '../context/RoleContext';
import { ORDERS } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import type { OrderStatus } from '../types';
import './Orders.css';

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending:    'badge-warning',
  processing: 'badge-info',
  shipped:    'badge-customer',
  delivered:  'badge-success',
  cancelled:  'badge-danger',
};

const Orders: React.FC = () => {
  const { can, role } = useRole();
  if (!can('orders')) return <AccessDenied path="/orders" />;

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Customers see only "their" orders (userId u1 = demo customer)
  const visible = role === 'customer'
    ? ORDERS.filter((o) => o.userId === 'u1')
    : ORDERS;

  const filtered = visible.filter((o) => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const total = filtered.reduce((s, o) => s + o.total, 0);

  return (
    <div className="orders-page animate-in">
      <div className="page-header">
        <h1 className="page-title">📋 Orders</h1>
        <p className="page-sub">{role === 'customer' ? 'Your order history' : 'All store orders'}</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {(['pending','processing','shipped','delivered'] as OrderStatus[]).map((s) => (
          <div key={s} className="stat-card">
            <p className="stat-label">{s}</p>
            <p className="stat-value">{visible.filter((o)=>o.status===s).length}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="orders-filters">
        <input className="input" placeholder="🔍 Search orders…" value={search} onChange={(e)=>setSearch(e.target.value)} style={{maxWidth:240}} />
        <select className="select" value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)}>
          {['All','pending','processing','shipped','delivered','cancelled'].map((s)=>(
            <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>
          ))}
        </select>
        <span className="orders-total">Revenue: <strong>${total.toLocaleString()}</strong></span>
      </div>

      {/* Table */}
      <div className="card" style={{overflow:'hidden'}}>
        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              {role !== 'customer' && <th>Customer</th>}
              <th>Items</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id}>
                <td><code className="order-id">{order.id}</code></td>
                {role !== 'customer' && (
                  <td>
                    <p style={{fontWeight:600,fontSize:'0.875rem'}}>{order.customer}</p>
                    <p style={{color:'var(--text-muted)',fontSize:'0.78rem'}}>{order.email}</p>
                  </td>
                )}
                <td style={{color:'var(--text-muted)'}}>{order.items.length} item{order.items.length!==1?'s':''}</td>
                <td style={{fontWeight:700,color:'#fb923c'}}>${order.total}</td>
                <td style={{color:'var(--text-muted)',fontSize:'0.85rem'}}>{order.createdAt}</td>
                <td>
                  <span className={`badge ${STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-ghost btn-sm">View</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{textAlign:'center',color:'var(--text-muted)',padding:'2rem'}}>No orders found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
