import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
console.log('Root element:', root);

if (!root) {
  console.error('Root element not found!');
  document.body.innerHTML = '<div style="color: red; font-size: 20px; padding: 20px;">ERROR: Could not find #root element</div>';
} else {
  try {
    console.log('Starting React render...');
    ReactDOM.createRoot(root).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log('React render complete');
  } catch (error) {
    console.error('Failed to render App:', error);
    console.error('Stack:', error.stack);
    root.innerHTML = `<div style="color: red; padding: 20px; font-size: 20px;">Error: ${error.message}\n\n${error.stack}</div>`;
  }
}
