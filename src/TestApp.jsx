import React from 'react';
import './TestApp.css';

export default function TestApp() {
  return (
    <div className="test-container">
      <div className="test-sidebar">
        <h3>Test Sidebar</h3>
        <p>If you see this, React is working!</p>
      </div>
      <div className="test-main">
        <h2>Test Main Area</h2>
        <p>React Flow should render here</p>
      </div>
    </div>
  );
}
