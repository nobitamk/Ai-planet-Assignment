import React, { useState, useEffect } from "react";

export default function ComponentConfigPanel({ selectedNode, workflow, setWorkflow }) {
  const [config, setConfig] = useState({});

  useEffect(() => {
    if (selectedNode) setConfig(selectedNode.data || {});
  }, [selectedNode]);

  if (!selectedNode)
    return (
      <div className="config-panel">Select a component to configure
        <style>{`
          .config-panel {
            width: 250px;
            border-left: 1px solid #ccc;
            padding: 10px;
          }
        `}</style>
      </div>
    );

  const handleChange = (e) => setConfig({ ...config, [e.target.name]: e.target.value });

  const saveConfig = () => {
    setWorkflow((wf) => ({
      ...wf,
      nodes: wf.nodes.map((n) => (n.id === selectedNode.id ? { ...n, data: config } : n)),
    }));
  };

  return (
    <div className="config-panel">
      <h3>{selectedNode.type} Configuration</h3>
      {Object.keys(config).map((key) => (
        <div key={key}>
          <label>{key}</label>
          <input name={key} value={config[key]} onChange={handleChange} />
        </div>
      ))}
      <button onClick={saveConfig}>Save</button>
      <style>{`
        .config-panel input {
          width: 100%;
          margin-bottom: 5px;
        }
        .config-panel button {
          margin-top: 5px;
          padding: 5px 10px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
