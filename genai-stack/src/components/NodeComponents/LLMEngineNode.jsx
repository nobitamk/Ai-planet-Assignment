// src/components/NodeComponents/LLMEngineNode.jsx
import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

function LLMEngineNode({ id, data, selected }) {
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
        🤖 LLM (OpenAI)
      </div>
      <div style={{ padding: '12px' }}>
        <p style={{ fontSize: '12px', color: '#4B5563', marginBottom: '8px' }}>
          Run a Query with OpenAI LLM
        </p>
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', marginBottom: '4px' }}>
          Model
        </label>
        <select
          value={data.model || 'GPT-4o Mini'}
          onChange={(e) => updateData('model', e.target.value)}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        >
          <option value="GPT-3.5">GPT-3.5</option>
          <option value="GPT-4o Mini">GPT-4o Mini</option>
        </select>
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', margin: '8px 0 4px' }}>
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
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', margin: '8px 0 4px' }}>
          Prompt
        </label>
        <textarea
          value={data.prompt || 'You are a helpful PDF assistant. Use web search if the PDF lacks context. CONTEXT: [context] User Query: [query]'}
          onChange={(e) => updateData('prompt', e.target.value)}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
            minHeight: '60px',
          }}
        />
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', margin: '8px 0 4px' }}>
          Temperature
        </label>
        <input
          type="number"
          step="0.05"
          value={data.temperature || 0.75}
          onChange={(e) => updateData('temperature', parseFloat(e.target.value))}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #D1D5DB',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        />
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'flex', alignItems: 'center', marginTop: '8px' }}>
          WebSearch Tool
          <input
            type="checkbox"
            checked={data.useContext || false} // Repurposing useContext as websearch toggle for image match
            onChange={(e) => updateData('useContext', e.target.checked)}
            style={{ marginLeft: '8px' }}
          />
        </label>
        <label style={{ fontSize: '12px', color: '#4B5563', display: 'block', margin: '8px 0 4px' }}>
          SERP API
        </label>
        <input
          type="password"
          value={data.serpApi || ''} // Added for image match, you may need to add to default data
          onChange={(e) => updateData('serpApi', e.target.value)}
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
        type="target"
        position={Position.Left}
        id="query"
        style={{ background: '#3B82F6', borderRadius: '50%', top: '30%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="context"
        style={{ background: '#3B82F6', borderRadius: '50%', top: '50%' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{ background: '#3B82F6', borderRadius: '50%' }}
      />
    </div>
  );
}

export default LLMEngineNode;