import React, { useState, useEffect } from 'react';
import { useRole } from '../../context/RoleContext';
import type { AppRole } from '../../types';
import { ROLE_LABELS } from '../../types';
import AuthModal from '../shared/AuthModal';
import './TopBar.css';

const ROLE_ICONS: Record<AppRole, string> = {
  guest: '👤', customer: '🛒', manager: '📦', admin: '🛡️',
};

const TopBar: React.FC = () => {
  const { role, setRole } = useRole();
  const [selectedRoleForAuth, setSelectedRoleForAuth] = useState<AppRole | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // Custom signed-in user info state
  const [currentUser, setCurrentUser] = useState<{ displayName: string; roleSpecific?: any }>({
    displayName: 'Guest User'
  });

  useEffect(() => {
    // Initial load from localStorage or role state
    const savedName = localStorage.getItem('luxemart_user_display');
    if (savedName) {
      setCurrentUser({ displayName: savedName });
    } else {
      updateDefaultUser(role);
    }
  }, [role]);

  const updateDefaultUser = (r: AppRole) => {
    const defaults: Record<AppRole, string> = {
      guest: 'Guest User',
      customer: 'Alex Carter',
      manager: 'Sam Rivera',
      admin: 'Admin User',
    };
    setCurrentUser({ displayName: defaults[r] });
  };

  const handleRoleClick = (r: AppRole) => {
    if (r === role) return;
    if (r === 'guest') {
      setRole('guest');
      localStorage.removeItem('luxemart_user_display');
      setCurrentUser({ displayName: 'Guest User' });
    } else {
      setSelectedRoleForAuth(r);
      setIsAuthOpen(true);
    }
  };

  const handleAuthSuccess = (authenticatedRole: AppRole, userDetails: any) => {
    setRole(authenticatedRole);
    setCurrentUser({
      displayName: userDetails.displayName,
      roleSpecific: userDetails.roleSpecific
    });
    localStorage.setItem('luxemart_user_display', userDetails.displayName);
  };

  const roles: AppRole[] = ['guest', 'customer', 'manager', 'admin'];

  return (
    <header className="topbar">
      {/* Brand */}
      <div className="topbar-brand">LUXEMART</div>

      {/* Role switcher */}
      <div className="role-switcher">
        <span className="role-switcher-label">Switch role</span>
        {roles.map((r) => (
          <button
            key={r}
            className={`role-pill role-pill-${r} ${role === r ? 'active' : ''}`}
            onClick={() => handleRoleClick(r)}
            title={`Switch to ${ROLE_LABELS[r]}`}
          >
            <span className="role-pill-icon">{ROLE_ICONS[r]}</span>
            {ROLE_LABELS[r]}
          </button>
        ))}
      </div>

      {/* User avatar */}
      <div className="topbar-user">
        <div className={`user-avatar avatar-${role}`}>
          {ROLE_ICONS[role]}
        </div>
        <div className="user-info">
          <span className="user-name">
            {currentUser.displayName}
          </span>
          <span className={`user-role-tag role-tag-${role}`}>
            {role === 'guest' ? 'guest' : `${role} signed-in`}
          </span>
        </div>
      </div>

      {/* Role Specific Sign In / Sign Up Modal */}
      {selectedRoleForAuth && (
        <AuthModal
          role={selectedRoleForAuth}
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </header>
  );
};

export default TopBar;
