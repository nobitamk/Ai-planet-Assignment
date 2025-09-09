// src/components/ComponentLibrary.jsx
import React from "react";

const components = [
  { type: "userQuery", label: "User Query" },
  { type: "knowledgeBase", label: "Knowledge Base" },
  { type: "llmEngine", label: "LLM Engine" },
  { type: "output", label: "Output" },
];

export default function ComponentLibrary() {
  const onDragStart = (event, type) => {
    event.dataTransfer.setData("application/reactflow", type);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="w-56 border-r p-4 bg-white">
      <h2 className="font-bold mb-3">Component Library</h2>
      {components.map((c) => (
        <div
          key={c.type}
          draggable
          onDragStart={(e) => onDragStart(e, c.type)}
          className="p-2 mb-2 bg-gray-100 rounded cursor-grab hover:bg-gray-200"
        >
          {c.label}
        </div>
      ))}
    </div>
  );
}
