// src/components/NodeComponents/KnowledgeBaseNode.jsx
import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

const API_BASE = 'http://localhost:8000'; // Adjust if backend runs on another host/port

function KnowledgeBaseNode({ id, data, selected }) {
  const { setNodes } = useReactFlow();

  const updateData = (key, value) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, [key]: value } } : n
      )
    );
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch(`${API_BASE}/documents/upload`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(`HTTP ${response.status} - ${errText}`);
        }

        const result = await response.json();
        console.log(result.message);
        updateData('fileName', file.name);
        alert(`✅ ${result.message}`);
      } catch (error) {
        console.error('Error uploading PDF:', error);
        alert('❌ Failed to upload PDF. Check backend logs.');
      }
    }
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
        📚 Knowledge Base
      </div>
      <div style={{ padding: '12px' }}>
        <p style={{ fontSize: '12px', color: '#4B5563', marginBottom: '8px' }}>
          Let LLM search info in your file
        </p>
        <label
          style={{
            fontSize: '12px',
            color: '#4B5563',
            display: 'block',
            marginBottom: '4px',
          }}
        >
          File for Knowledge Base
        </label>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        />
        {data.fileName && (
          <p
            style={{
              fontSize: '10px',
              color: '#6B7280',
              marginTop: '4px',
            }}
          >
            Uploaded: {data.fileName}
          </p>
        )}
        <label
          style={{
            fontSize: '12px',
            color: '#4B5563',
            display: 'block',
            margin: '8px 0 4px',
          }}
        >
          Embedding Model
        </label>
        <select
          value={data.embeddingModel || 'text-embedding-3-large'}
          onChange={(e) => updateData('embeddingModel', e.target.value)}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        >
          <option value="text-embedding-3-large">text-embedding-3-large</option>
          <option value="other-model">Other Model</option>
        </select>
        <label
          style={{
            fontSize: '12px',
            color: '#4B5563',
            display: 'block',
            margin: '8px 0 4px',
          }}
        >
          API Key
        </label>
        <input
          type="password"
          value={data.apiKey || ''}
          onChange={(e) => updateData('apiKey', e.target.value)}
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
        id="context"
        style={{ background: '#3B82F6', borderRadius: '50%' }}
      />
    </div>
  );
}

export default KnowledgeBaseNode;
