import React, { useState, useEffect } from "react";
import UserQueryNode from "./NodeComponents/UserQueryNode";
import KnowledgeBaseNode from "./NodeComponents/KnowledgeBaseNode";
import LLMEgnineNode from "./NodeComponents/LLMEngineNode";
import OutputNode from "./NodeComponents/OutputNode";

export default function ComponentConfigPanel({ selectedNode, workflow, setWorkflow }) {
  const [config, setConfig] = useState({});

  useEffect(() => {
    if (selectedNode) setConfig(selectedNode.data || {});
  }, [selectedNode]);

  if (!selectedNode)
    return (
      <div className="config-panel">
        Select a component to configure
        <style>{`
          .config-panel {
            width: 250px;
            border-left: 1px solid #ccc;
            padding: 10px;
          }
        `}</style>
      </div>
    );

  const saveConfig = () => {
    setWorkflow((wf) => ({
      ...wf,
      nodes: wf.nodes.map((n) =>
        n.id === selectedNode.id ? { ...n, data: config } : n
      ),
    }));
  };

  const renderNodeComponent = () => {
    switch (selectedNode.type) {
      case "UserQueryNode":
        return <UserQueryNode data={config} onChange={setConfig} />;
      case "KnowledgeBaseNode":
        return <KnowledgeBaseNode data={config} onChange={setConfig} />;
      case "LLMEngineNode":
        return <LLMEgnineNode data={config} onChange={setConfig} />;
      case "OutputNode":
        return <OutputNode data={config} onChange={setConfig} />;
      default:
        return <div>No UI available</div>;
    }
  };

  return (
    <div className="config-panel">
      <h3>{selectedNode.type} Configuration</h3>
      {renderNodeComponent()}
      <button onClick={saveConfig}>Save</button>
      <style>{`
        .config-panel {
          width: 250px;
          border-left: 1px solid #ccc;
          padding: 10px;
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
