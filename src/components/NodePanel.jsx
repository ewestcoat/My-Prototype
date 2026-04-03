import React from 'react';
import './NodePanel.css';

const NodePanel = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('application/reactflow', nodeType);
  };

  return (
    <div className="node-panel">
      <h3>Nodes</h3>
      <p className="panel-hint">Drag nodes to the canvas</p>
      
      <div
        className="node-item input-node"
        draggable
        onDragStart={(e) => onDragStart(e, 'input')}
      >
        📥 Input Node
      </div>

      <div
        className="node-item default-node"
        draggable
        onDragStart={(e) => onDragStart(e, 'default')}
      >
        ⚙️ Default Node
      </div>

      <div
        className="node-item output-node"
        draggable
        onDragStart={(e) => onDragStart(e, 'output')}
      >
        📤 Output Node
      </div>

      <div
        className="node-item"
        draggable
        onDragStart={(e) => onDragStart(e, 'default')}
        style={{ backgroundColor: '#ff6b6b' }}
      >
        📊 Data Node
      </div>

      <div
        className="node-item"
        draggable
        onDragStart={(e) => onDragStart(e, 'default')}
        style={{ backgroundColor: '#4ecdc4' }}
      >
        🔄 Process Node
      </div>

      <div
        className="node-item"
        draggable
        onDragStart={(e) => onDragStart(e, 'default')}
        style={{ backgroundColor: '#95e1d3' }}
      >
        ✅ Decision Node
      </div>
    </div>
  );
};

export default NodePanel;
