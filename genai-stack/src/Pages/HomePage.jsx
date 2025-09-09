// src/Pages/HomePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [stacks, setStacks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStackName, setNewStackName] = useState("");
  const [newStackDescription, setNewStackDescription] = useState("");
  const navigate = useNavigate();

  // Load stacks from localStorage
  useEffect(() => {
    const savedStacks = JSON.parse(localStorage.getItem("stacks")) || [];
    setStacks(savedStacks);
  }, []);

  // Save stacks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("stacks", JSON.stringify(stacks));
  }, [stacks]);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setNewStackName("");
    setNewStackDescription("");
  };

  const createStack = () => {
    if (newStackName.trim() === "") return;
    setStacks([...stacks, { name: newStackName, description: newStackDescription }]);
    closeModal();
  };

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        padding: "30px",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
        color: "#111",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ color: "black", margin: 0, fontSize: "28px" }}>My Stacks</h1>
        <button
          onClick={openModal}
          style={{
            background: "none",
            border: "none",
            color: "#2563eb", // blue
            fontSize: "40px",
            fontWeight: "bold",
            cursor: "pointer",
            lineHeight: "1",
          }}
        >
          +
        </button>
      </div>

      {/* Empty state */}
      {stacks.length === 0 ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "60vh",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "40px",
              borderRadius: "16px",
              textAlign: "center",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              width: "380px",
            }}
          >
            <h2 style={{ color: "black", marginBottom: "12px", fontSize: "22px" }}>
              Create Your First Stack
            </h2>
            <p
              style={{
                color: "#444",
                fontSize: "15px",
                marginBottom: "25px",
              }}
            >
              Start building your generative AI apps with essential tools and frameworks.
            </p>
            <button
              onClick={openModal}
              style={{
                background: "none",
                border: "none",
                color: "#2563eb",
                fontSize: "40px",
                fontWeight: "bold",
                cursor: "pointer",
                lineHeight: "1",
              }}
            >
              +
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "24px",
          }}
        >
          {stacks.map((stack, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                padding: "28px",
                borderRadius: "16px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                textAlign: "left",
                minHeight: "180px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div>
                <h3
                  style={{
                    margin: "0 0 12px 0",
                    color: "#111",
                    fontSize: "20px",
                  }}
                >
                  {stack.name}
                </h3>
                <p style={{ margin: "0 0 18px 0", color: "#555", fontSize: "15px" }}>
                  {stack.description}
                </p>
              </div>
              <button
                onClick={() => navigate(`/builder/${index}`)}
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
              >
                Edit Stack →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "16px",
              width: "420px",
              position: "relative",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            }}
          >
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "24px",
                color: "#444",
              }}
            >
              ×
            </button>
            <h2 style={{ color: "black", marginBottom: "18px", fontSize: "22px" }}>
              Create New Stack
            </h2>
            <label style={{ display: "block", marginBottom: "6px", color: "#111" }}>
              Name
            </label>
            <input
              type="text"
              value={newStackName}
              onChange={(e) => setNewStackName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "16px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "15px",
              }}
            />
            <label style={{ display: "block", marginBottom: "6px", color: "#111" }}>
              Description
            </label>
            <textarea
              value={newStackDescription}
              onChange={(e) => setNewStackDescription(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "18px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                height: "90px",
                fontSize: "15px",
              }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={closeModal}
                style={{
                  backgroundColor: "#f0f0f0",
                  color: "#111",
                  border: "none",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  marginRight: "10px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={createStack}
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
