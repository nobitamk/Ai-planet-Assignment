export default function ConfigPanel() {
  return (
    <div className="config-panel">
      <h2>Configuration</h2>
      <div className="placeholder">
        <p>Select a node to edit its settings.</p>
      </div>

      <style>{`
        .config-panel {
          width: 20%;
          background: #f9fafc;
          padding: 20px;
          border-left: 1px solid #ddd;
          box-shadow: inset 1px 0 3px rgba(0,0,0,0.05);
        }
        .config-panel h2 {
          margin-bottom: 15px;
          font-size: 18px;
          color: #333;
        }
        .config-panel .placeholder {
          background: #fff;
          border: 1px dashed #bbb;
          border-radius: 8px;
          padding: 15px;
          text-align: center;
          color: #666;
        }
      `}</style>
    </div>
  );
}
