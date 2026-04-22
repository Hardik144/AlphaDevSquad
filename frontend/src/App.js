import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

import HomePage from './pages/HomePage';
import AddMemberPage from './pages/AddMemberPage';
import ViewMembersPage from './pages/ViewMembersPage';
import MemberDetailsPage from './pages/MemberDetailsPage';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-dot"></span>
          Team Manager
        </NavLink>
        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
          >
            Home
          </NavLink>
          <NavLink
            to="/add"
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
          >
            Add Member
          </NavLink>
          <NavLink
            to="/members"
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
          >
            View Members
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddMemberPage />} />
            <Route path="/members" element={<ViewMembersPage />} />
            <Route path="/members/:id" element={<MemberDetailsPage />} />
          </Routes>
        </main>
        <footer style={{
          borderTop: '1px solid var(--border-light)',
          padding: '20px 0',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.82rem'
        }}>
          <div className="container">
            Student Team Members Management App — SRMIST 2025-26
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
