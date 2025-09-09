// src/components/FlowCanvas.jsx
import React, { useState, useCallback } from "react";
import ReactFlow, {
  addEdge,
  Controls,
  Background,
} from "reactflow";
import "reactflow/dist/style.css";

import UserQueryNode from "./NodeComponents/UserQueryNode";
import KnowledgeBaseNode from "./NodeComponents/KnowledgeBaseNode";
import LLMEngineNode from "./NodeComponents/LLMEngineNode";
import OutputNode from "./NodeComponents/OutputNode";

const nodeTypes = {
  userQuery: UserQueryNode,
  knowledgeBase: KnowledgeBaseNode,
  llmEngine: LLMEngineNode,
  output: OutputNode,
};

export default function FlowCanvas({ onNodeSelect }) {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    []
  );

  return (
    <div className="flex-1 h-full bg-gray-50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={setNodes}
        onEdgesChange={setEdges}
        onConnect={onConnect}
        onNodeClick={(e, node) => onNodeSelect(node)}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
