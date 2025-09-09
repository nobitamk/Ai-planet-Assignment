export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Components</h2>
      <ul>
        <li>User Query</li>
        <li>Knowledge Base</li>
        <li>LLM Engine</li>
        <li>Output</li>
      </ul>

      <style>{`
        .sidebar {
          width: 20%;
          background: #f9fafc;
          padding: 20px;
          border-right: 1px solid #ddd;
          box-shadow: inset -1px 0 3px rgba(0,0,0,0.05);
        }
        .sidebar h2 {
          margin-bottom: 15px;
          font-size: 18px;
          color: #333;
        }
        .sidebar ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .sidebar li {
          margin: 12px 0;
          padding: 10px 12px;
          background: #fff;
          border: 1px solid #ddd;
          border-radius: 8px;
          cursor: grab;
          transition: all 0.2s ease;
          font-weight: 500;
          color: #444;
        }
        .sidebar li:hover {
          background: #f0f0ff;
          border-color: #8f94fb;
          transform: translateX(3px);
        }
      `}</style>
    </div>
  );
}
