// src/Pages/BuilderPage.jsx
import React, { useCallback, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";

// Node components
import UserQueryNode from "../components/NodeComponents/UserQueryNode";
import LLMEngineNode from "../components/NodeComponents/LLMEngineNode";
import KnowledgeBaseNode from "../components/NodeComponents/KnowledgeBaseNode";
import OutputNode from "../components/NodeComponents/OutputNode";

const nodeTypes = {
  userQuery: UserQueryNode,
  llmEngine: LLMEngineNode,
  knowledgeBase: KnowledgeBaseNode,
  outputNode: OutputNode,
};

const initialNodes = [
  {
    id: "1",
    type: "userQuery",
    position: { x: 50, y: 100 },
    data: { query: "" },
  },
  {
    id: "2",
    type: "knowledgeBase",
    position: { x: 50, y: 300 },
    data: {
      file: null,
      embeddingModel: "text-embedding-3-large",
      apiKey: "",
    },
  },
  {
    id: "3",
    type: "llmEngine",
    position: { x: 350, y: 200 },
    data: {
      model: "GPT-4o Mini",
      apiKey: "",
      prompt:
        "You are a helpful PDF assistant. Use web search if the PDF lacks context. CONTEXT: [context] User Query: [query]",
      temperature: 0.75,
      useContext: false,
      serpApi: "",
    },
  },
  {
    id: "4",
    type: "outputNode",
    position: { x: 650, y: 200 },
    data: { outputText: "" },
  },
];

const initialEdges = [
  {
    id: "e1-3",
    source: "1",
    sourceHandle: "query",
    target: "3",
    targetHandle: "query",
    label: "Query",
    animated: true,
  },
  {
    id: "e2-3",
    source: "2",
    sourceHandle: "context",
    target: "3",
    targetHandle: "context",
    label: "Context",
    animated: true,
  },
  {
    id: "e3-4",
    source: "3",
    sourceHandle: "output",
    target: "4",
    targetHandle: "output",
    label: "Output",
    animated: true,
  },
];

function BuilderPageInner({ stack, navigate }) {
  const { screenToFlowPosition } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);

  // -------- Connections --------
  const onConnect = useCallback(
    (params) => {
      const sourceType = nodes.find((n) => n.id === params.source)?.type;
      const targetType = nodes.find((n) => n.id === params.target)?.type;
      if (
        (sourceType === "userQuery" &&
          targetType === "llmEngine" &&
          params.targetHandle === "query") ||
        (sourceType === "knowledgeBase" &&
          targetType === "llmEngine" &&
          params.targetHandle === "context") ||
        (sourceType === "llmEngine" &&
          targetType === "outputNode" &&
          params.targetHandle === "output")
      ) {
        setEdges((eds) =>
          addEdge(
            {
              ...params,
              animated: true,
              label:
                params.targetHandle.charAt(0).toUpperCase() +
                params.targetHandle.slice(1),
            },
            eds
          )
        );
      } else {
        console.warn("Invalid connection attempted");
      }
    },
    [setEdges, nodes]
  );

  // -------- Drag & Drop --------
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${+new Date()}`,
        type,
        position,
        data: { label: "", ...getDefaultData(type) },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // -------- Node Defaults --------
  const getDefaultData = (type) => {
    switch (type) {
      case "userQuery":
        return { query: "" };
      case "knowledgeBase":
        return {
          file: null,
          embeddingModel: "text-embedding-3-large",
          apiKey: "",
        };
      case "llmEngine":
        return {
          model: "GPT-4o Mini",
          apiKey: "",
          prompt:
            "You are a helpful PDF assistant. Use web search if the PDF lacks context. CONTEXT: [context] User Query: [query]",
          temperature: 0.75,
          useContext: false,
          serpApi: "",
        };
      case "outputNode":
        return { outputText: "" };
      default:
        return {};
    }
  };

  // -------- Config Panel --------
  const renderConfigPanel = () => {
    if (!selectedNode) return <p>Select a node to configure</p>;

    const updateNodeData = (key, value) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === selectedNode.id
            ? { ...n, data: { ...n.data, [key]: value } }
            : n
        )
      );
      setSelectedNode((prev) =>
        prev ? { ...prev, data: { ...prev.data, [key]: value } } : null
      );
    };

    const data = selectedNode.data;

    switch (selectedNode.type) {
      case "userQuery":
        return (
          <div>
            <label>
              Query:
              <input
                type="text"
                value={data.query || ""}
                onChange={(e) => updateNodeData("query", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
          </div>
        );
      case "knowledgeBase":
        return (
          <div>
            <label>
              File (PDF):
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) =>
                  updateNodeData("file", e.target.files[0] || null)
                }
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
            <label>
              Embedding Model:
              <select
                value={data.embeddingModel}
                onChange={(e) =>
                  updateNodeData("embeddingModel", e.target.value)
                }
                style={{ width: "100%", marginTop: 4 }}
              >
                <option value="text-embedding-3-large">
                  text-embedding-3-large
                </option>
                <option value="other-model">Other Model</option>
              </select>
            </label>
            <label>
              API Key:
              <input
                type="password"
                value={data.apiKey || ""}
                onChange={(e) => updateNodeData("apiKey", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
          </div>
        );
      case "llmEngine":
        return (
          <div>
            <label>
              Model:
              <select
                value={data.model}
                onChange={(e) => updateNodeData("model", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              >
                <option value="GPT-3.5">GPT-3.5</option>
                <option value="GPT-4o Mini">GPT-4o Mini</option>
              </select>
            </label>
            <label>
              API Key:
              <input
                type="password"
                value={data.apiKey || ""}
                onChange={(e) => updateNodeData("apiKey", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
            <label>
              Prompt:
              <textarea
                value={data.prompt || ""}
                onChange={(e) => updateNodeData("prompt", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
            <label>
              Temperature:
              <input
                type="number"
                step="0.05"
                value={data.temperature || 0.75}
                onChange={(e) =>
                  updateNodeData("temperature", parseFloat(e.target.value))
                }
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
            <label>
              WebSearch Tool:
              <input
                type="checkbox"
                checked={data.useContext || false}
                onChange={(e) =>
                  updateNodeData("useContext", e.target.checked)
                }
                style={{ marginLeft: 8 }}
              />
            </label>
            <label>
              SERP API:
              <input
                type="password"
                value={data.serpApi || ""}
                onChange={(e) => updateNodeData("serpApi", e.target.value)}
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
          </div>
        );
      case "outputNode":
        return (
          <div>
            <label>
              Output Text:
              <textarea
                value={data.outputText || ""}
                readOnly
                style={{ width: "100%", marginTop: 4 }}
              />
            </label>
          </div>
        );
      default:
        return <p>No configuration available</p>;
    }
  };

  // -------- Launch Chat --------
  const handleLaunchChat = () => {
    const workflow = { nodes, edges };
    localStorage.setItem("currentFlow", JSON.stringify(workflow));
    navigate(`/chat/${stack.id}`);
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        gridTemplateColumns: "250px 1fr 300px",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          background: "#090909",
          padding: 15,
          borderRight: "1px solid #E5E7EB",
          overflowY: "auto",
          color: "white",
        }}
      >
        <h3>📚 Components</h3>
        {[
          { type: "userQuery", label: "🧑 User Query Node", bg: "#000000" },
          { type: "llmEngine", label: "🤖 LLM Engine Node", bg: "#1a8a42" },
          { type: "knowledgeBase", label: "📚 Knowledge Base Node", bg: "#645209" },
          { type: "outputNode", label: "📤 Output Node", bg: "#810404" },
        ].map((c) => (
          <div
            key={c.type}
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("application/reactflow", c.type)
            }
            style={{
              padding: 10,
              margin: "10px 0",
              background: c.bg,
              cursor: "grab",
              borderRadius: 6,
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            {c.label}
          </div>
        ))}
      </div>

      {/* Flow Canvas */}
      <div style={{ background: "#fff" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          onNodeClick={(_, node) => setSelectedNode({ ...node })}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      {/* Config Panel */}
      <div
        style={{
          background: "#F9FAFB",
          padding: 15,
          borderLeft: "1px solid #E5E7EB",
          overflowY: "auto",
        }}
      >
        <h3>⚙ Config Panel</h3>
        {renderConfigPanel()}

        {/* 🚀 Always show Build Stack button */}
        <div style={{ marginTop: 20 }}>
          <button
            onClick={handleLaunchChat}
            style={{
              padding: "10px 15px",
              background: "#1a8a42",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              width: "100%",
            }}
          >
            🚀 Build Stack
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const { stackId } = useParams();
  const navigate = useNavigate();

  const stacks = JSON.parse(localStorage.getItem("stacks")) || [];
  const stack = stacks[stackId];

  if (!stack) {
    return (
      <div style={{ padding: "20px", color: "black" }}>
        <h2>Stack not found ❌</h2>
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <ReactFlowProvider>
      <BuilderPageInner stack={stack} navigate={navigate} />
    </ReactFlowProvider>
  );
}
