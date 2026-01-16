import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const navStyle = {
  position: "fixed",
  left: 0,
  right: 0,
  bottom: 0,
  background: "#fff",
  borderTop: "1px solid #ddd",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  padding: "10px 8px",
};

const linkStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#111" : "#666",
  fontWeight: isActive ? 700 : 500,
  textAlign: "center",
  fontSize: 12,
});

export default function AppLayout() {
  return (
    <>
      <Outlet />
      <nav style={navStyle}>
        <NavLink to="/" end style={linkStyle}>Accueil</NavLink>
        <NavLink to="/orientation" style={linkStyle}>Orientation</NavLink>
        <NavLink to="/revision" style={linkStyle}>Révision</NavLink>
        <NavLink to="/profile" style={linkStyle}>Profil</NavLink>
      </nav>
    </>
  );
}

