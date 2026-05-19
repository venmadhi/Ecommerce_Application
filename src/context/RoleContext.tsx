import React, { createContext, useContext, useState, useCallback } from 'react';
import type { AppRole, Permissions } from '../types';
import { ROLE_PERMISSIONS } from '../types';

interface RoleContextType {
  role: AppRole;
  setRole: (r: AppRole) => void;
  can: (key: keyof Permissions) => boolean;
  permissions: Permissions;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

const STORAGE_KEY = 'luxemart_role';

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<AppRole>(
    () => (localStorage.getItem(STORAGE_KEY) as AppRole) || 'guest'
  );

  const setRole = useCallback((r: AppRole) => {
    localStorage.setItem(STORAGE_KEY, r);
    setRoleState(r);
  }, []);

  const permissions = ROLE_PERMISSIONS[role];
  const can = useCallback((key: keyof Permissions) => permissions[key], [permissions]);

  return (
    <RoleContext.Provider value={{ role, setRole, can, permissions }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
};
