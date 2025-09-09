import React, { useState } from "react";

export default function ChatWidget() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await fetch("http://localhost:8000/chat/upload", {
      method: "POST",
      body: formData,
    });

    alert("PDF uploaded & indexed successfully!");
  };

  const handleSend = async () => {
    if (!input) return;

    const res = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: input }),
    });

    const data = await res.json();
    setMessages((prev) => [...prev, { user: input, bot: data.answer }]);
    setInput("");
  };

  return (
    <div className="w-96 h-full border-l bg-white flex flex-col">
      <div className="p-3 border-b font-semibold">Chat Assistant</div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className="space-y-1">
            <div className="font-medium text-blue-600">You: {m.user}</div>
            <div className="bg-gray-100 p-2 rounded-md">{m.bot}</div>
          </div>
        ))}
      </div>

      {/* File Upload */}
      <div className="p-3 border-t flex items-center gap-2">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button
          onClick={handleUpload}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Upload PDF
        </button>
      </div>

      {/* Chat input */}
      <div className="p-3 border-t flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 border rounded px-2"
        />
        <button
          onClick={handleSend}
          className="px-4 py-1 bg-blue-600 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
