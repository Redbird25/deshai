import React, { useEffect, useRef, useState } from "react";

const ENDPOINT = "/api/chat/";

function randomUser() {
  return `user-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function Chat() {
  const [user, setUser] = useState(randomUser());
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text:
        "Привет! Это простой чат с ассистентом банка. Напишите вопрос — я попробую ответить через backend‑endpoint."
    }
  ]);
  const [value, setValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    document.title = "Chat | Bank AI Assistant";
  }, []);

  useEffect(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { from: "user", text }]);
    setValue("");
    setIsSending(true);
    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, message: text })
      });
      const data = await resp.json();
      if (!resp.ok) {
        let detail = "Ошибка запроса к чату";
        if (data && data.detail && data.detail[0] && data.detail[0].msg) {
          detail = data.detail[0].msg;
        }
        throw new Error(detail);
      }
      const reply = data && data.message ? data.message : "Ответ без текста";
      setMessages((prev) => [...prev, { from: "ai", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: "ai", text: `Ошибка при обращении к сервису: ${err.message}` }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot">AI</div>
          <div>
            <p className="eyebrow">Chat</p>
            <h1 className="title">Текстовый чат с ассистентом</h1>
          </div>
        </div>
        <div className="nav-links">
          <a href="/">Питч‑страница</a>
          <a href="/prototype">Прототип очереди</a>
        </div>
      </header>

      <section className="panel chat">
        <div className="muted tiny">User ID: {user}</div>
        <div className="chat-window" ref={chatRef}>
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-row ${m.from === "user" ? "end" : "start"}`}>
              <div className={`bubble ${m.from === "user" ? "bubble-user" : "bubble-ai"}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSend} className="chat-form">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Напишите вопрос ассистенту..."
          />
          <button type="submit" disabled={isSending}>
            {isSending ? "..." : "Отправить"}
          </button>
        </form>
      </section>
    </div>
  );
}
