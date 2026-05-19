import React from 'react';
import { ROLE_PERMISSIONS, ROLE_LABELS, ROLE_DESCRIPTIONS } from '../types';
import type { AppRole, Permissions as PermsType } from '../types';
import './Permissions.css';

const PERMISSION_ROWS: { key: keyof PermsType; label: string; desc: string }[] = [
  { key: 'browse',    label: 'Browse Products',  desc: 'View products list and search.' },
  { key: 'cart',      label: 'Add to Cart',      desc: 'Add, update and remove cart items.' },
  { key: 'orders',    label: 'Order Management', desc: 'View own orders (Customer) or all orders (Manager/Admin).' },
  { key: 'inventory', label: 'Edit Inventory',   desc: 'Change stock levels, toggle active/inactive status.' },
  { key: 'users',     label: 'Manage Users',     desc: 'Edit other users roles and details.' },
  { key: 'reports',   label: 'View Reports',     desc: 'Inspect sales growth, revenue numbers, analytics.' },
  { key: 'settings',  label: 'Edit Settings',    desc: 'Update API integrations, maintenance mode, reset data.' },
  { key: 'ai',        label: 'AI Chatbot',       desc: 'Interact with AI Assistant pre-loaded with store context.' },
];

const ROLE_ORDER: AppRole[] = ['guest', 'customer', 'manager', 'admin'];

const PermissionsPage: React.FC = () => {
  return (
    <div className="permissions-page animate-in">
      <div className="page-header">
        <h1 className="page-title">🔑 Permission Matrix</h1>
        <p className="page-sub">Understand the access control levels across the LUXEMART platform</p>
      </div>

      {/* Role Summary Grid */}
      <div className="permissions-summary-grid">
        {ROLE_ORDER.map((role) => (
          <div key={role} className={`card role-desc-card role-border-${role}`}>
            <span className={`badge badge-${role}`} style={{ alignSelf: 'flex-start' }}>
              {ROLE_LABELS[role]}
            </span>
            <p className="role-card-desc">{ROLE_DESCRIPTIONS[role]}</p>
          </div>
        ))}
      </div>

      {/* Matrix Table */}
      <div className="card" style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
        <table className="table matrix-table">
          <thead>
            <tr>
              <th style={{ width: '280px' }}>Permission / Feature</th>
              {ROLE_ORDER.map((role) => (
                <th key={role} style={{ textAlign: 'center', width: '120px' }}>
                  <span className={`badge badge-${role}`}>{ROLE_LABELS[role]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSION_ROWS.map((row) => (
              <tr key={row.key}>
                <td>
                  <div className="perm-info">
                    <span className="perm-label">{row.label}</span>
                    <span className="perm-desc">{row.desc}</span>
                  </div>
                </td>
                {ROLE_ORDER.map((role) => {
                  const allowed = ROLE_PERMISSIONS[role][row.key];
                  return (
                    <td key={role} style={{ textAlign: 'center' }}>
                      <span className={`matrix-indicator ${allowed ? 'indicator-allowed' : 'indicator-denied'}`}>
                        {allowed ? '✓' : '✕'}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PermissionsPage;
