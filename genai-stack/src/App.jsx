// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./Pages/HomePage";
import BuilderPage from "./Pages/BuilderPage";
import ChatPage from "./Pages/Chatpage";

function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder/:stackId" element={<BuilderPage />} />
          <Route path="/chat/:stackId" element={<ChatPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
