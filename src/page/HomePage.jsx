import React from "react";
import { Link } from "react-router-dom";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: 18,
  padding: 18,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  background: "#fff",
  fontSize: 18,
  fontWeight: 700,
};

export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        padding: 16,
        paddingBottom: 90,
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img src="/logo.jpg" alt="OrientAI" style={{ height: 44, width: "auto" }} />
        <Link to="/profile" style={{ textDecoration: "none", fontSize: 22 }}>👤</Link>
      </div>

      <h2 style={{ margin: 0 }}>Que veux-tu faire aujourd&apos;hui ?</h2>

      <div
        style={{
          flex: 1,
          width: "100%",
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        }}
      >
        <Link to="/orientation" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={cardStyle}>
            <div style={{ fontSize: 46 }}>🧭</div>
            <div>Orientation</div>
          </div>
        </Link>

        <Link to="/revision" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={cardStyle}>
            <div style={{ fontSize: 46 }}>📖</div>
            <div>Révision</div>
          </div>
        </Link>

        <Link to="/bourses" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={cardStyle}>
            <div style={{ fontSize: 46 }}>💰</div>
            <div>Bourses</div>
          </div>
        </Link>

        <Link to="/chatbot" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={cardStyle}>
            <div style={{ fontSize: 46 }}>🤖</div>
            <div>Chatbot IA</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
