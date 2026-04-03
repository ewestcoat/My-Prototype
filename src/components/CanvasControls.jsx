import React from 'react';
import { useReactFlow } from 'reactflow';
import './CanvasControls.css';

export default function CanvasControls() {
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  return (
    <div className="canvas-controls-container">
      <div className="controls-preview">
        <div className="preview-label">Preview</div>
        <div className="preview-placeholder">
          <svg viewBox="0 0 200 100" className="preview-svg">
            <rect x="10" y="10" width="50" height="30" fill="#667eea" rx="4" />
            <rect x="70" y="10" width="50" height="30" fill="#f093fb" rx="4" />
            <rect x="130" y="10" width="50" height="30" fill="#4facfe" rx="4" />
            <line x1="35" y1="40" x2="95" y2="60" stroke="#999" strokeWidth="2" />
            <line x1="95" y1="40" x2="155" y2="60" stroke="#999" strokeWidth="2" />
          </svg>
        </div>
      </div>
      
      <div className="controls-buttons">
        <button 
          className="control-btn" 
          onClick={() => zoomIn()}
          title="Zoom In"
        >
          🔍+
        </button>
        <button 
          className="control-btn" 
          onClick={() => zoomOut()}
          title="Zoom Out"
        >
          🔍−
        </button>
        <button 
          className="control-btn" 
          onClick={() => fitView()}
          title="Fit View"
        >
          ◻️
        </button>
      </div>
    </div>
  );
}
