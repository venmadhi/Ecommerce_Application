import React from 'react';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="app-shell">
    <TopBar />
    <Sidebar />
    <main className="main-content">{children}</main>
  </div>
);

export default Layout;
