import React, { useCallback } from "react";
import ReactFlow, { addEdge, Background, ReactFlowProvider } from "reactflow";
import "reactflow/dist/style.css";

export default function WorkspaceCanvas({ workflow, setWorkflow, setSelectedNode }) {
  const onNodesChange = (changes) => setWorkflow((wf) => ({ ...wf, nodes: changes }));
  const onEdgesChange = (changes) => setWorkflow((wf) => ({ ...wf, edges: changes }));
  const onConnect = (params) => setWorkflow((wf) => ({ ...wf, edges: addEdge(params, wf.edges) }));

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData("nodeType");
      const id = `${nodeType}_${workflow.nodes.length + 1}`;
      const position = { x: event.clientX - 200, y: event.clientY - 50 };
      const newNode = { id, type: nodeType, position, data: { label: nodeType } };
      setWorkflow((wf) => ({ ...wf, nodes: [...wf.nodes, newNode] }));
    },
    [workflow.nodes, setWorkflow]
  );

  const onDragOver = (event) => event.preventDefault();

  return (
    <div className="workspace-canvas" onDrop={onDrop} onDragOver={onDragOver}>
      <ReactFlowProvider>
        <ReactFlow
          nodes={workflow.nodes}
          edges={workflow.edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(e, node) => setSelectedNode(node)}
        >
          <Background />
        </ReactFlow>
      </ReactFlowProvider>
      <style>{`
        .workspace-canvas {
          flex: 1;
          border: 1px solid #ccc;
        }
      `}</style>
    </div>
  );
}
