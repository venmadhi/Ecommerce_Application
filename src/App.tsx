import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { RoleProvider } from './context/RoleContext';
import Layout from './components/layout/Layout';

// Pages
import Browse from './pages/Browse';
import CartPage from './pages/CartPage';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import UserManagement from './pages/UserManagement';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import AIAssistant from './pages/AIAssistant';
import PermissionsPage from './pages/Permissions';

import './index.css';

function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <CartProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Navigate to="/browse" replace />} />
                <Route path="/browse" element={<Browse />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/users" element={<UserManagement />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/ai" element={<AIAssistant />} />
                <Route path="/permissions" element={<PermissionsPage />} />
                {/* Fallback redirect */}
                <Route path="*" element={<Navigate to="/browse" replace />} />
              </Routes>
            </Layout>
          </Router>
        </CartProvider>
      </RoleProvider>
    </AuthProvider>
  );
}

export default App;
