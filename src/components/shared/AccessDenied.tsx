import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../../context/RoleContext';
import type { AppRole } from '../../types';
import { ROLE_LABELS } from '../../types';
import './AccessDenied.css';

const REQUIRED: Record<string, AppRole> = {
  '/cart': 'customer', '/orders': 'customer',
  '/inventory': 'manager', '/reports': 'manager', '/ai': 'manager',
  '/users': 'admin', '/settings': 'admin',
};

interface Props { path: string; }

const AccessDenied: React.FC<Props> = ({ path }) => {
  const { role, setRole } = useRole();
  const navigate = useNavigate();
  const required = REQUIRED[path] ?? 'customer';

  const upgrade: Record<AppRole, AppRole | null> = {
    guest: 'customer', customer: 'manager', manager: 'admin', admin: null,
  };
  const next = upgrade[role];

  return (
    <div className="access-denied animate-in">
      <div className="denied-icon">🔒</div>
      <h2 className="denied-title">Access Restricted</h2>
      <p className="denied-desc">
        This section requires the <strong>{ROLE_LABELS[required]}</strong> role or above.
        <br />You are currently signed in as <strong>{ROLE_LABELS[role]}</strong>.
      </p>
      <div className="denied-actions">
        {next && (
          <button className="btn btn-primary" onClick={() => setRole(next)}>
            Switch to {ROLE_LABELS[next]}
          </button>
        )}
        <button className="btn btn-ghost" onClick={() => navigate('/browse')}>
          ← Back to Browse
        </button>
      </div>
    </div>
  );
};

export default AccessDenied;
