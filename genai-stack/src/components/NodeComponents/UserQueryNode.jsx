// src/components/NodeComponents/UserQueryNode.jsx
import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

function UserQueryNode({ id, data, selected }) {
  const { setNodes } = useReactFlow();

  const updateData = (key, value) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, [key]: value } } : n
      )
    );
  };

  return (
    <div
      style={{
        background: '#EFF6FF',
        border: `1px solid ${selected ? '#3B82F6' : '#BFDBFE'}`,
        borderRadius: '8px',
        width: '250px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: '#BFDBFE',
          padding: '8px 12px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          color: '#1E40AF',
        }}
      >
        🧑 User Query
      </div>
      <div style={{ padding: '12px' }}>
        <p style={{ fontSize: '12px', color: '#4B5563', marginBottom: '8px' }}>
          Enter prompt for querys
        </p>
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', marginBottom: '4px' }}>
          User Query
        </label>
        <input
          type="text"
          value={data.query || ''}
          onChange={(e) => updateData('query', e.target.value)}
          placeholder="Write your query"
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        />
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="query"
        style={{ background: '#3B82F6', borderRadius: '50%' }}
      />
    </div>
  );
}

export default UserQueryNode;