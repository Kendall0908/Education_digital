import React, { useState } from "react";

const subjects = [
  { id: 1, name: "Mathématiques" },
  { id: 2, name: "Physique-Chimie" },
  { id: 3, name: "SVT" },
  { id: 4, name: "Français" },
];

export default function RevisionPage() {
  const [selected, setSelected] = useState(subjects[0]);
  const [mode, setMode] = useState("Cours");

  return (
    <div style={{ padding: 16, paddingBottom: 90 }}>
      <h2>Révision</h2>

      <div style={{ display: "grid", gap: 10, maxWidth: 900 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {subjects.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s)}
              style={{
                padding: "10px 12px",
                borderRadius: 999,
                border: "1px solid #ddd",
                background: selected.id === s.id ? "#111" : "#fff",
                color: selected.id === s.id ? "#fff" : "#111",
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setMode("Cours")} style={{ padding: 10 }}>Cours</button>
          <button onClick={() => setMode("Quiz")} style={{ padding: 10 }}>Quiz</button>
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14, background: "#fff" }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>
            {mode} — {selected.name}
          </div>

          {mode === "Cours" ? (
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              <li>Résumé rapide (mock).</li>
              <li>Exemple + explication (mock).</li>
              <li>Conseils de révision (mock).</li>
            </ul>
          ) : (
            <div>
              <div style={{ marginBottom: 8 }}>Question (mock) : 2 + 2 = ?</div>
              <div style={{ display: "flex", gap: 10 }}>
                <button style={{ padding: 10 }}>3</button>
                <button style={{ padding: 10 }}>4</button>
                <button style={{ padding: 10 }}>5</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
