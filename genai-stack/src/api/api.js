// src/api/api.js
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

// Upload a document to the backend
export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/documents/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Document upload failed");
  }
  return res.json();
}

// Chat with a stack
export async function runChat(query, stackId) {
  const res = await fetch(`${API_BASE}/workflow/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, stackId }),
  });

  if (!res.ok) {
    throw new Error("Chat API failed");
  }
  return res.json();
}

// Optional: Fetch all uploaded documents
export async function getDocuments() {
  const res = await fetch(`${API_BASE}/documents`);
  if (!res.ok) throw new Error("Failed to fetch documents");
  return res.json();
}
