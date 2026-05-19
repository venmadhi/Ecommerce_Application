import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useRole } from '../../context/RoleContext';
import type { Permissions } from '../../types';
import './Sidebar.css';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  permission: keyof Permissions | null;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/browse',    label: 'Browse Products',  icon: '🏪', permission: null },
  { path: '/cart',      label: 'Shopping Cart',    icon: '🛒', permission: 'cart' },
  { path: '/orders',    label: 'Orders',           icon: '📋', permission: 'orders' },
  { path: '/inventory', label: 'Inventory',        icon: '📦', permission: 'inventory' },
  { path: '/users',     label: 'User Management',  icon: '👥', permission: 'users' },
  { path: '/reports',   label: 'Reports',          icon: '📊', permission: 'reports' },
  { path: '/settings',  label: 'Settings',         icon: '⚙️', permission: 'settings' },
  { path: '/ai',        label: 'AI Assistant',     icon: '🤖', permission: 'ai' },
];

const Sidebar: React.FC = () => {
  const { can } = useRole();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Navigation</p>
        {NAV_ITEMS.map((item) => {
          const allowed = item.permission === null || can(item.permission);
          return allowed ? (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ) : (
            <button
              key={item.path}
              className="nav-item nav-item-locked"
              onClick={() => navigate(item.path)}
              title={`${item.label} — requires higher role`}
            >
              <span className="nav-icon nav-icon-dim">{item.icon}</span>
              <span className="nav-label nav-label-dim">{item.label}</span>
              <span className="lock-icon">🔒</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-divider" />
        <NavLink
          to="/permissions"
          className={({ isActive }) =>
            `nav-item permissions-link ${isActive ? 'nav-item-active' : ''}`
          }
        >
          <span className="nav-icon">🔑</span>
          <span className="nav-label">Permissions</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
