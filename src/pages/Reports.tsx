import React from 'react';
import { useRole } from '../context/RoleContext';
import { SALES_DATA, TOP_PRODUCTS, ORDERS } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import './Reports.css';

const Reports: React.FC = () => {
  const { can } = useRole();
  if (!can('reports')) return <AccessDenied path="/reports" />;

  const totalRevenue = SALES_DATA.reduce((s, m) => s + m.revenue, 0);
  const totalOrders  = SALES_DATA.reduce((s, m) => s + m.orders, 0);
  const avgOrder     = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
  const maxRevenue   = Math.max(...SALES_DATA.map((m) => m.revenue));

  return (
    <div className="reports-page animate-in">
      <div className="page-header">
        <h1 className="page-title">📊 Reports</h1>
        <p className="page-sub">Sales analytics and performance overview</p>
      </div>

      {/* KPI row */}
      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Total Revenue</p>
          <p className="stat-value" style={{ color: '#4ade80' }}>${totalRevenue.toLocaleString()}</p>
          <p className="stat-sub">Last 6 months</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total Orders</p>
          <p className="stat-value">{totalOrders}</p>
          <p className="stat-sub">Last 6 months</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Avg. Order Value</p>
          <p className="stat-value" style={{ color: '#fb923c' }}>${avgOrder}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Pending Orders</p>
          <p className="stat-value" style={{ color: '#f59e0b' }}>{ORDERS.filter((o) => o.status === 'pending').length}</p>
        </div>
      </div>

      <div className="reports-grid">
        {/* Revenue chart */}
        <div className="card chart-card">
          <h3 className="chart-title">Monthly Revenue</h3>
          <div className="bar-chart">
            {SALES_DATA.map((m) => {
              const pct = (m.revenue / maxRevenue) * 100;
              return (
                <div key={m.month} className="bar-group">
                  <div className="bar-tooltip">${m.revenue.toLocaleString()}</div>
                  <div className="bar" style={{ height: `${pct}%` }} />
                  <span className="bar-label">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top products */}
        <div className="card">
          <h3 className="chart-title">Top Products by Revenue</h3>
          <div className="top-products">
            {TOP_PRODUCTS.map((p, i) => {
              const pct = (p.revenue / TOP_PRODUCTS[0].revenue) * 100;
              return (
                <div key={p.name} className="top-product-row">
                  <span className="top-rank">#{i + 1}</span>
                  <div className="top-info">
                    <div className="top-name-row">
                      <span className="top-name">{p.name}</span>
                      <span className="top-rev">${p.revenue.toLocaleString()}</span>
                    </div>
                    <div className="top-bar-bg">
                      <div className="top-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <span className="top-units">{p.units} sold</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Orders by status */}
        <div className="card">
          <h3 className="chart-title">Orders by Status</h3>
          <div className="status-breakdown">
            {(['delivered','shipped','processing','pending','cancelled'] as const).map((s) => {
              const count = ORDERS.filter((o) => o.status === s).length;
              const pct = Math.round((count / ORDERS.length) * 100);
              const colors: Record<string, string> = {
                delivered:'#4ade80', shipped:'#60a5fa', processing:'#fbbf24', pending:'#f97316', cancelled:'#f87171'
              };
              return (
                <div key={s} className="status-row">
                  <span className="status-name" style={{ color: colors[s] }}>● {s}</span>
                  <div className="status-bar-bg">
                    <div className="status-bar-fill" style={{ width: `${pct}%`, background: colors[s] }} />
                  </div>
                  <span className="status-pct">{count} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly orders */}
        <div className="card">
          <h3 className="chart-title">Monthly Orders</h3>
          <div className="orders-chart">
            {SALES_DATA.map((m) => (
              <div key={m.month} className="orders-row">
                <span className="orders-month">{m.month}</span>
                <div className="orders-bar-bg">
                  <div className="orders-bar-fill" style={{ width: `${(m.orders / 75) * 100}%` }} />
                </div>
                <span className="orders-count">{m.orders}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
