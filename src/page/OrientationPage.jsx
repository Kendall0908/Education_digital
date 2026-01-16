import React, { useState } from "react";

export default function OrientationPage() {
  const [niveau, setNiveau] = useState("Terminale");
  const [serie, setSerie] = useState("D");
  const [interets, setInterets] = useState("");
  const [result, setResult] = useState(null);

  return (
    <div style={{ padding: 16, paddingBottom: 90 }}>
      <h2>Orientation</h2>

      <div style={{ display: "grid", gap: 10, maxWidth: 700 }}>
        <label>
          Niveau
          <select value={niveau} onChange={(e) => setNiveau(e.target.value)} style={{ width: "100%", padding: 10 }}>
            <option>3ème</option>
            <option>Seconde</option>
            <option>Première</option>
            <option>Terminale</option>
            <option>Licence</option>
          </select>
        </label>

        <label>
          Série / Filière
          <select value={serie} onChange={(e) => setSerie(e.target.value)} style={{ width: "100%", padding: 10 }}>
            <option>A</option>
            <option>C</option>
            <option>D</option>
            <option>G</option>
            <option>Technique</option>
          </select>
        </label>

        <label>
          Tes intérêts (ex: informatique, médecine, business…)
          <input
            value={interets}
            onChange={(e) => setInterets(e.target.value)}
            style={{ width: "100%", padding: 10 }}
            placeholder="Écris quelques mots…"
          />
        </label>

        <button
          onClick={() =>
            setResult([
              { titre: "Informatique (Dév/IA)", raison: "Intérêt pour la technologie + bonnes perspectives." },
              { titre: "Réseaux & Télécoms", raison: "Adapté si tu aimes les systèmes et la technique." },
              { titre: "Data / Statistiques", raison: "Si tu aimes analyser et comprendre les chiffres." },
            ])
          }
          style={{ padding: 12 }}
        >
          Obtenir une recommandation (mock)
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 16, maxWidth: 800 }}>
          <h3>Suggestions</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {result.map((r, i) => (
              <div key={i} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, background: "#fff" }}>
                <div style={{ fontWeight: 800 }}>{r.titre}</div>
                <div style={{ color: "#555" }}>{r.raison}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
