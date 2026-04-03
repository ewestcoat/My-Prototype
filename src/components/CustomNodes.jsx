import React from 'react';
import { Handle, Position } from 'reactflow';
import './CustomNodes.css';

export const InputNode = ({ data }) => (
  <div className="custom-node input-node">
    <Handle type="source" position={Position.Right} />
    <div className="node-content">
      <span>{data.label}</span>
    </div>
  </div>
);

export const OutputNode = ({ data }) => (
  <div className="custom-node output-node">
    <Handle type="target" position={Position.Left} />
    <div className="node-content">
      <span>{data.label}</span>
    </div>
  </div>
);

export const DefaultNode = ({ data }) => (
  <div className="custom-node default-node">
    <Handle type="target" position={Position.Left} />
    <div className="node-content">
      <span>{data.label}</span>
    </div>
    <Handle type="source" position={Position.Right} />
  </div>
);
