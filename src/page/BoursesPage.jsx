import React, { useMemo, useState } from "react";

const data = [
  { id: 1, title: "Bourse Excellence", country: "France", level: "Master", deadline: "2026-03-15" },
  { id: 2, title: "Bourse Africa Tech", country: "Canada", level: "Licence", deadline: "2026-02-10" },
  { id: 3, title: "Bourse Médecine", country: "Maroc", level: "Licence", deadline: "2026-04-01" },
];

export default function BoursesPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("Tous");

  const filtered = useMemo(() => {
    return data.filter((b) => {
      const okQ = (b.title + " " + b.country).toLowerCase().includes(q.toLowerCase());
      const okLevel = level === "Tous" ? true : b.level === level;
      return okQ && okLevel;
    });
  }, [q, level]);

  return (
    <div style={{ padding: 16, paddingBottom: 90 }}>
      <h2>Bourses</h2>

      <div style={{ display: "grid", gap: 10, maxWidth: 900 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher (pays, titre)…"
          style={{ width: "100%", padding: 10 }}
        />

        <select value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: "100%", padding: 10 }}>
          <option>Tous</option>
          <option>Licence</option>
          <option>Master</option>
        </select>

        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map((b) => (
            <div key={b.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, background: "#fff" }}>
              <div style={{ fontWeight: 800 }}>{b.title}</div>
              <div style={{ color: "#555" }}>
                {b.country} • {b.level} • Deadline: {b.deadline}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
