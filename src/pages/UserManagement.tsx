import React, { useState } from 'react';
import { useRole } from '../context/RoleContext';
import { MOCK_USERS } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import type { AppRole, MockUser } from '../types';
import { ROLE_LABELS } from '../types';
import './UserManagement.css';

const UserManagement: React.FC = () => {
  const { can } = useRole();
  if (!can('users')) return <AccessDenied path="/users" />;

  const [users, setUsers] = useState<MockUser[]>(MOCK_USERS);
  const [search, setSearch] = useState('');

  const filtered = users.filter(
    (u) =>
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const changeRole = (uid: string, newRole: AppRole) =>
    setUsers((prev) => prev.map((u) => (u.uid === uid ? { ...u, role: newRole } : u)));

  const roleCounts = (['guest', 'customer', 'manager', 'admin'] as AppRole[]).map((r) => ({
    role: r,
    count: users.filter((u) => u.role === r).length,
  }));

  return (
    <div className="users-page animate-in">
      <div className="page-header">
        <h1 className="page-title">👥 User Management</h1>
        <p className="page-sub">View and edit user roles across the platform</p>
      </div>

      <div className="stats-grid">
        {roleCounts.map(({ role, count }) => (
          <div key={role} className="stat-card">
            <p className="stat-label">{ROLE_LABELS[role]}s</p>
            <p className={`stat-value role-color-${role}`}>{count}</p>
          </div>
        ))}
      </div>

      <div className="users-toolbar">
        <input
          className="input"
          placeholder="🔍 Search users…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 280 }}
        />
        <span className="users-count" style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          {filtered.length} users
        </span>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Orders</th>
              <th>Total Spent</th>
              <th>Joined</th>
              <th>Change Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.uid}>
                <td>
                  <div className="user-cell">
                    <div className={`user-av av-${u.role}`}>{u.displayName[0]}</div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{u.displayName}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{u.email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge badge-${u.role}`}>{u.role}</span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{u.orders}</td>
                <td style={{ fontWeight: 700, color: '#fb923c' }}>${u.spent.toLocaleString()}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{u.createdAt}</td>
                <td>
                  <select
                    className="select role-select"
                    value={u.role}
                    onChange={(e) => changeRole(u.uid, e.target.value as AppRole)}
                  >
                    {(['guest', 'customer', 'manager', 'admin'] as AppRole[]).map((r) => (
                      <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
