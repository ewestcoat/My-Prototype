import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">Production Flow</h1>
        </div>
        <div className="header-right">
          <button className="header-icon-btn" title="Settings">
            ⚙️
          </button>
          <button className="header-icon-btn" title="Help">
            ❓
          </button>
          <button className="header-profile-btn">
            <span>👤</span>
          </button>
        </div>
      </div>
    </header>
  );
}
