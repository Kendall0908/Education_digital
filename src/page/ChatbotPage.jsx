import React, { useRef, useState } from "react";

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Salut, je suis OrientAI. Pose ta question." },
  ]);
  const [text, setText] = useState("");
  const endRef = useRef(null);

  const send = () => {
    if (!text.trim()) return;
    const userMsg = { role: "user", text: text.trim() };
    const botMsg = { role: "bot", text: "Réponse mock: je vais t’aider avec ça." };
    setMessages((m) => [...m, userMsg, botMsg]);
    setText("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  return (
    <div style={{ padding: 16, paddingBottom: 90, height: "calc(100vh - 90px)", display: "flex", flexDirection: "column" }}>
      <h2>Chatbot IA</h2>

      <div style={{ flex: 1, overflow: "auto", border: "1px solid #ddd", borderRadius: 12, padding: 12, background: "#fff" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 8 }}>
            <div
              style={{
                maxWidth: "75%",
                padding: "10px 12px",
                borderRadius: 12,
                background: m.role === "user" ? "#111" : "#eee",
                color: m.role === "user" ? "#fff" : "#111",
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Écris un message…"
          style={{ flex: 1, padding: 10 }}
          onKeyDown={(e) => (e.key === "Enter" ? send() : null)}
        />
        <button onClick={send} style={{ padding: "10px 14px" }}>Envoyer</button>
      </div>
    </div>
  );
}
