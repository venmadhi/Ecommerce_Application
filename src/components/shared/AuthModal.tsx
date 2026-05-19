import React, { useState, useEffect } from 'react';
import type { AppRole } from '../../types';
import { ROLE_LABELS } from '../../types';
import './AuthModal.css';

interface AuthModalProps {
  role: AppRole;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (role: AppRole, userDetails: any) => void;
}

const DEMO_CREDENTIALS: Record<Exclude<AppRole, 'guest'>, { email: string; pass: string }> = {
  customer: { email: 'customer@luxemart.com', pass: 'customer123' },
  manager: { email: 'manager@luxemart.com', pass: 'manager123' },
  admin: { email: 'admin@luxemart.com', pass: 'admin123' },
};

const AuthModal: React.FC<AuthModalProps> = ({ role, isOpen, onClose, onSuccess }) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  
  // Basic fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Role-specific fields
  const [prefCat, setPrefCat] = useState('Electronics'); // Customer
  const [dept, setDept] = useState('Inventory'); // Manager
  const [mgrKey, setMgrKey] = useState(''); // Manager code
  const [clearance, setClearance] = useState('Tier 1'); // Admin
  const [adminKey, setAdminKey] = useState(''); // Admin code

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Reset fields when role or tab changes
  useEffect(() => {
    setError('');
    setSuccessMsg('');
    if (tab === 'signin' && role !== 'guest') {
      const creds = DEMO_CREDENTIALS[role as Exclude<AppRole, 'guest'>];
      setEmail(creds.email);
      setPassword(creds.pass);
    } else {
      setEmail('');
      setPassword('');
    }
  }, [role, tab]);

  if (!isOpen || role === 'guest') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (tab === 'signin') {
      // Validate Sign In
      const creds = DEMO_CREDENTIALS[role as Exclude<AppRole, 'guest'>];
      if (email === creds.email && password === creds.pass) {
        setSuccessMsg(`Successfully signed in as ${ROLE_LABELS[role]}!`);
        setTimeout(() => {
          onSuccess(role, { displayName: name || ROLE_LABELS[role], email });
          onClose();
        }, 800);
      } else {
        setError('Invalid credentials for this role. Try the pre-filled demo account.');
      }
    } else {
      // Validate Sign Up Specifications
      if (!name || !email || !password) {
        setError('Please fill in all basic fields.');
        return;
      }

      if (role === 'manager') {
        if (mgrKey !== 'MGR-2026') {
          setError('Invalid Manager Passcode. Use "MGR-2026" for testing.');
          return;
        }
      }

      if (role === 'admin') {
        if (adminKey !== 'ADMIN-SUPER') {
          setError('Invalid Admin Master Secret. Use "ADMIN-SUPER" for testing.');
          return;
        }
      }

      setSuccessMsg(`Account created with ${ROLE_LABELS[role]} specifications!`);
      setTimeout(() => {
        onSuccess(role, {
          displayName: name,
          email,
          roleSpecific: role === 'customer' ? { prefCat } : role === 'manager' ? { dept } : { clearance }
        });
        onClose();
      }, 800);
    }
  };

  const loadDemoCreds = () => {
    const creds = DEMO_CREDENTIALS[role as Exclude<AppRole, 'guest'>];
    setEmail(creds.email);
    setPassword(creds.pass);
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-card card animate-in" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose}>✕</button>
        
        <h2 className="auth-modal-title">
          {tab === 'signin' ? 'Sign In' : 'Sign Up'} as {ROLE_LABELS[role]}
        </h2>
        <p className="auth-modal-subtitle">
          Configure session role details and specifications
        </p>

        {/* Tab Selection */}
        <div className="auth-modal-tabs">
          <button 
            className={`auth-modal-tab ${tab === 'signin' ? 'active' : ''}`}
            onClick={() => setTab('signin')}
          >
            Sign In
          </button>
          <button 
            className={`auth-modal-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => setTab('signup')}
          >
            Sign Up (Specify details)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-modal-form">
          {tab === 'signup' && (
            <div className="settings-field">
              <label>Full Name</label>
              <input 
                className="input" 
                placeholder="John Doe" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>
          )}

          <div className="settings-field">
            <label>Email Address</label>
            <input 
              className="input" 
              type="email" 
              placeholder={tab === 'signin' ? DEMO_CREDENTIALS[role as Exclude<AppRole, 'guest'>].email : 'you@example.com'} 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="settings-field">
            <label>Password</label>
            <input 
              className="input" 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          {/* Role specific specifications (Sign Up only) */}
          {tab === 'signup' && role === 'customer' && (
            <div className="settings-field role-spec-field">
              <label>Specification: Preferred Category</label>
              <select className="select" value={prefCat} onChange={(e) => setPrefCat(e.target.value)}>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Footwear">Footwear</option>
                <option value="Outdoors">Outdoors</option>
              </select>
              <p className="field-hint">Personalizes your Customer browsing priorities.</p>
            </div>
          )}

          {tab === 'signup' && role === 'manager' && (
            <>
              <div className="settings-field role-spec-field">
                <label>Specification: Management Department</label>
                <select className="select" value={dept} onChange={(e) => setDept(e.target.value)}>
                  <option value="Inventory">Inventory Controls</option>
                  <option value="Sales">Sales & Orders</option>
                  <option value="Support">Customer Support</option>
                </select>
              </div>
              <div className="settings-field role-spec-field">
                <label>Manager Authorization Code</label>
                <input 
                  className="input" 
                  placeholder="Enter MGR-2026 to verify" 
                  value={mgrKey} 
                  onChange={(e) => setMgrKey(e.target.value)} 
                  required 
                />
              </div>
            </>
          )}

          {tab === 'signup' && role === 'admin' && (
            <>
              <div className="settings-field role-spec-field">
                <label>Specification: Security Clearance Level</label>
                <select className="select" value={clearance} onChange={(e) => setClearance(e.target.value)}>
                  <option value="Tier 1">Tier 1 — Read/Write</option>
                  <option value="Tier 2">Tier 2 — Security Operations</option>
                  <option value="Tier 3">Tier 3 — Full Root Control</option>
                </select>
              </div>
              <div className="settings-field role-spec-field">
                <label>Admin Master Secret Key</label>
                <input 
                  className="input" 
                  placeholder="Enter ADMIN-SUPER to verify" 
                  value={adminKey} 
                  onChange={(e) => setAdminKey(e.target.value)} 
                  required 
                />
              </div>
            </>
          )}

          {error && <div className="auth-modal-error">{error}</div>}
          {successMsg && <div className="auth-modal-success">{successMsg}</div>}

          <div className="auth-modal-actions">
            <button type="submit" className="btn btn-primary auth-submit-btn">
              {tab === 'signin' ? 'Sign In' : 'Create & Sign In'}
            </button>
            {tab === 'signin' && (
              <button type="button" className="btn btn-ghost" onClick={loadDemoCreds}>
                Auto-fill Demo Credentials
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
