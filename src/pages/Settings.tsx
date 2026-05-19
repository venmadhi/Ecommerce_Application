import React, { useState } from 'react';
import { useRole } from '../context/RoleContext';
import AccessDenied from '../components/shared/AccessDenied';
import './Settings.css';

const Settings: React.FC = () => {
  const { can } = useRole();
  if (!can('settings')) return <AccessDenied path="/settings" />;

  const [storeName, setStoreName]     = useState('LUXEMART');
  const [currency, setCurrency]       = useState('USD');
  const [taxRate, setTaxRate]         = useState('8.5');
  const [freeShipping, setFreeShipping] = useState('500');
  const [notifications, setNotifications] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [saved, setSaved]             = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="settings-page animate-in">
      <div className="page-header">
        <h1 className="page-title">⚙️ Settings</h1>
        <p className="page-sub">Configure store preferences and system options</p>
      </div>

      <div className="settings-grid">
        {/* Store */}
        <div className="card settings-section">
          <h3 className="settings-section-title">🏪 Store Configuration</h3>
          <div className="settings-field">
            <label>Store Name</label>
            <input className="input" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
          </div>
          <div className="settings-field">
            <label>Currency</label>
            <select className="select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="INR">INR — Indian Rupee</option>
            </select>
          </div>
          <div className="settings-field">
            <label>Tax Rate (%)</label>
            <input className="input" type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
          </div>
          <div className="settings-field">
            <label>Free Shipping Threshold ($)</label>
            <input className="input" type="number" value={freeShipping} onChange={(e) => setFreeShipping(e.target.value)} />
          </div>
        </div>

        {/* System */}
        <div className="card settings-section">
          <h3 className="settings-section-title">🔧 System Options</h3>
          <div className="settings-toggle-row">
            <div>
              <p className="toggle-label">Email Notifications</p>
              <p className="toggle-sub">Receive alerts for new orders and low stock</p>
            </div>
            <button
              className={`toggle-switch ${notifications ? 'toggle-switch-on' : ''}`}
              onClick={() => setNotifications((v) => !v)}
            >
              <span className="toggle-knob" />
            </button>
          </div>
          <div className="settings-toggle-row">
            <div>
              <p className="toggle-label">Maintenance Mode</p>
              <p className="toggle-sub">Take the store offline for guests</p>
            </div>
            <button
              className={`toggle-switch ${maintenance ? 'toggle-switch-on' : ''}`}
              onClick={() => setMaintenance((v) => !v)}
            >
              <span className="toggle-knob" />
            </button>
          </div>

          <div className="settings-danger-zone">
            <h4>⚠️ Danger Zone</h4>
            <button className="btn btn-danger">Reset All Orders</button>
            <button className="btn btn-danger">Clear Inventory</button>
          </div>
        </div>

        {/* API */}
        <div className="card settings-section settings-full">
          <h3 className="settings-section-title">🔑 API & Integrations</h3>
          <div className="settings-field">
            <label>Firebase Project ID</label>
            <input className="input" defaultValue="your-project-id" />
          </div>
          <div className="settings-field">
            <label>AI Assistant Key (Anthropic)</label>
            <input className="input" type="password" placeholder="sk-ant-…" />
            <p className="field-hint">Used by the AI Assistant to answer store questions.</p>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn btn-primary" onClick={save}>
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>
        <button className="btn btn-ghost">Discard Changes</button>
      </div>
    </div>
  );
};

export default Settings;
