// src/Pages/ChatPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:8000'; // adjust if needed

function ChatPage() {
  const { stackId } = useParams();
  const navigate = useNavigate();
  const [workflow, setWorkflow] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Load workflow & chat history
  useEffect(() => {
    const savedWorkflow = localStorage.getItem('currentFlow');
    if (savedWorkflow) {
      setWorkflow(JSON.parse(savedWorkflow));
      const savedMessages = localStorage.getItem(`chat_${stackId}`);
      if (savedMessages) setMessages(JSON.parse(savedMessages));
    } else {
      navigate('/');
    }
  }, [navigate, stackId]);

  // Save chat history
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`chat_${stackId}`, JSON.stringify(messages));
    }
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, stackId]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setLoading(true);
    const userInput = input;
    setInput('');

    try {
      const response = await fetch(`${API_BASE}/chat/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userInput, workflow_id: null }),
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠️ Error processing query. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
    localStorage.removeItem(`chat_${stackId}`);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE}/chat/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: `📂 ${data.message}` },
      ]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠️ Error uploading PDF.' },
      ]);
    }
  };

  if (!workflow) return <div>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <header style={styles.header}>
          <h2 style={styles.headerTitle}>💬 Chat for Stack {stackId}</h2>
          <div>
            <label style={styles.uploadLabel}>
              📄 Upload PDF
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
            <button onClick={handleClear} style={styles.clearBtn}>🗑 Clear</button>
          </div>
        </header>

        {/* Chat Messages */}
        <div style={styles.chatWindow}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                ...styles.message,
                ...(msg.role === 'user' ? styles.userMessage : styles.aiMessage),
              }}
            >
              <span style={styles.sender}>{msg.role === 'user' ? 'You' : 'AI'}</span>
              <div
                style={{
                  ...styles.bubble,
                  background: msg.role === 'user' ? '#4A90E2' : '#f2f2f2',
                  color: msg.role === 'user' ? '#fff' : '#000',
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && <div style={styles.loading}>💭 AI is thinking...</div>}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div style={styles.inputBar}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            style={styles.input}
            placeholder="Type your query..."
          />
          <button onClick={handleSend} style={styles.sendBtn}>➤</button>
        </div>

        {/* Back Button */}
        <button onClick={() => navigate('/')} style={styles.backBtn}>
          ⬅ Back to Home
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: '#fff',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: '600px',
    height: '80vh',
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '10px 20px',
    background: '#4A90E2',
    color: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { margin: 0, fontSize: '18px' },
  uploadLabel: {
    background: '#fff',
    color: '#4A90E2',
    padding: '5px 10px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '10px',
    fontSize: '12px',
  },
  clearBtn: {
    background: '#e74c3c',
    color: '#fff',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  chatWindow: {
    flex: 1,
    padding: '15px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    background: '#fafafa',
  },
  message: { display: 'flex', flexDirection: 'column', maxWidth: '70%' },
  userMessage: { alignSelf: 'flex-end', textAlign: 'right' },
  aiMessage: { alignSelf: 'flex-start', textAlign: 'left' },
  sender: { fontSize: '12px', marginBottom: '3px', color: '#555' },
  bubble: {
    padding: '10px 14px',
    borderRadius: '15px',
    wordWrap: 'break-word',
    fontSize: '14px',
  },
  loading: { textAlign: 'center', fontStyle: 'italic', color: '#666' },
  inputBar: {
    display: 'flex',
    padding: '10px',
    borderTop: '1px solid #ddd',
    background: '#fff',
  },
  input: {
    flex: 1,
    padding: '10px',
    borderRadius: '20px',
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: '14px',
  },
  sendBtn: {
    marginLeft: '10px',
    padding: '10px 16px',
    borderRadius: '50%',
    border: 'none',
    background: '#4A90E2',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '16px',
  },
  backBtn: {
    margin: '10px auto',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '8px',
    background: '#eee',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default ChatPage;
