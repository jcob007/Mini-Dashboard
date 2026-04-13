import React from 'react';

const navItems = [
  { icon: '⬛', label: 'Overview',   active: true  },
  { icon: '📈', label: 'Analytics',  active: false },
  { icon: '📒', label: 'Ledger',     active: false },
  { icon: '📄', label: 'Reports',    active: false },
  { icon: '☁️',  label: 'Upload',    active: false },
];

const SideNavBar = ({ onNewAnalysis }) => {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">💹</div>
        <div className="sidebar-logo-text">
          <h1>Sovereign Ledger</h1>
          <p>Institutional Authority</p>
        </div>
      </div>

      {/* Nav */}
      <span className="nav-label">Menu</span>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
        {navItems.map(({ icon, label, active }) => (
          <a
            key={label}
            className={`nav-item ${active ? 'active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            <span>{label}</span>
          </a>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="btn-primary" onClick={onNewAnalysis}>
          ✨ New Analysis
        </button>
        <a className="nav-item" style={{ marginTop: '0.25rem' }}>
          <span className="nav-icon">🎧</span>
          <span>Support</span>
        </a>
        <button className="btn-ghost">
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default SideNavBar;
