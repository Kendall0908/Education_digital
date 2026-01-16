import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

export default function ProfilePage() {
  const navigate = useNavigate();

  // mock values (plus tard: viendra de me())
  const [name, setName] = useState("Utilisateur");
  const [email, setEmail] = useState("user@example.com");
  const [niveau, setNiveau] = useState("Terminale");
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout(); // quand l’API sera OK
    } catch (e) {
      // en mock, on ignore
    } finally {
      setLoading(false);
      navigate("/login");
    }
  };

  return (
    <div style={{ padding: 16, paddingBottom: 90, maxWidth: 800 }}>
      <h2>Profil</h2>

      <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14, background: "#fff" }}>
        <div style={{ display: "grid", gap: 10 }}>
          <label>
            Nom
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: 10 }}
            />
          </label>

          <label>
            Email
            <input value={email} disabled 
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: 10, opacity: 0.8 }} />
          </label>

          <label>
            Niveau
            <select value={niveau} onChange={(e) => setNiveau(e.target.value)} style={{ width: "100%", padding: 10 }}>
              <option>3ème</option>
              <option>Seconde</option>
              <option>Première</option>
              <option>Terminale</option>
              <option>Licence</option>
              <option>Master</option>
            </select>
          </label>

          <button
            onClick={() => alert("Mock: profil sauvegardé")}
            style={{ padding: 12 }}
          >
            Enregistrer (mock)
          </button>

          <button
            onClick={handleLogout}
            disabled={loading}
            style={{ padding: 12, background: "#111", color: "#fff" }}
          >
            {loading ? "Déconnexion..." : "Se déconnecter"}
          </button>
        </div>
      </div>
    </div>
  );
}
