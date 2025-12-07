import React from "react";
import { Link } from "react-router-dom";
import usePrototypeState from "./usePrototypeState";
import "../styles.css";

export default function PrototypeView() {
  const {
    state,
    sessionRemaining,
    sessionExpired,
    qrValidIn,
    qrLink,
    startSession,
    handleSend
  } = usePrototypeState();

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot">AI</div>
          <div>
            <p className="eyebrow">Prototype</p>
            <h1 className="title">Демо банковского voice‑терминала</h1>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/">Питч‑страница</Link>
          <Link to="/demo">Видео‑демо</Link>
          <Link to="/chat">Текстовый чат</Link>
        </div>
      </header>

      <section className="panel" style={{ marginBottom: 16 }}>
        <p className="mini-label">Сценарий прототипа</p>
        <p className="muted">
          Клиент в отделении сканирует QR‑код на терминале, у него на телефоне открывается чат.
          Сессия живёт 10 минут, после чего автоматически закрывается.
        </p>
        <p className="muted tiny">
          Если агент рекомендует обратиться к оператору, терминал выдаёт талон в очередь — он
          появляется справа от чата.
        </p>
      </section>

      <section className="layout">
        <div className="panel">
          <div className="space" style={{ marginBottom: 8 }}>
            <p className="mini-label">Чат с терминалом</p>
            <p className="muted tiny">
              {state.sessionId
                ? `Сессия ID: ${state.sessionId} · осталось: ${sessionRemaining}`
                : "Сессия ещё не запущена. Нажмите кнопку справа, чтобы начать."}
            </p>
            {sessionExpired && (
              <p className="muted tiny">
                Время сессии истекло. Запустите новую, чтобы продолжить диалог.
              </p>
            )}
          </div>

          <ChatPane
            messages={state.messages}
            onSend={handleSend}
            disabled={sessionExpired}
            isSending={state.isSending}
            sessionExpired={sessionExpired}
          />
        </div>

        <Sidebar
          qrCode={state.qrCode}
          qrValidIn={qrValidIn}
          qrLink={qrLink}
          sessionId={state.sessionId}
          sessionStart={state.sessionStart}
          sessionRemaining={sessionRemaining}
          startSession={startSession}
          ticket={state.ticket}
        />
      </section>
    </div>
  );
}

function ChatPane({ messages, onSend, disabled, isSending, sessionExpired }) {
  const [value, setValue] = React.useState("");
  const chatRef = React.useRef(null);

  React.useEffect(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    onSend(v);
    setValue("");
  };

  return (
    <div className="chat">
      <div className="chat-window" ref={chatRef}>
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-row ${m.from === "user" ? "end" : "start"}`}>
            <div className={`bubble ${m.from === "user" ? "bubble-user" : "bubble-ai"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="chat-form">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder={
            sessionExpired
              ? "Сессия завершена. Запустите новую справа."
              : "Напишите вопрос, как если бы вы стояли у терминала в отделении..."
          }
        />
        <button type="submit" disabled={disabled || isSending}>
          {isSending ? "..." : "Отправить"}
        </button>
      </form>
    </div>
  );
}

function Sidebar({
  qrCode,
  qrValidIn,
  qrLink,
  sessionId,
  sessionStart,
  sessionRemaining,
  startSession,
  ticket
}) {
  const handleCopy = () => {
    if (!qrLink || !navigator.clipboard) return;
    navigator.clipboard.writeText(qrLink).catch(() => {});
  };

  return (
    <aside className="panel sidebar">
      <div className="space">
        <p className="mini-label">QR‑код</p>
        <p className="qr-value">{qrCode}</p>
        <p className="muted tiny">Обновится через: {qrValidIn}</p>
        <p className="muted tiny break">{qrLink}</p>
        <button type="button" className="btn primary" onClick={handleCopy}>
          Скопировать ссылку для QR
        </button>
      </div>

      <div className="space">
        <p className="mini-label">Сессия</p>
        <p className="muted tiny">
          {sessionStart
            ? `Активна, осталось: ${sessionRemaining}`
            : "Нажмите, чтобы открыть чат по текущему QR‑коду."}
        </p>
        <p className="muted tiny">ID: {sessionId || "—"}</p>
        <button type="button" className="btn ghost" onClick={startSession}>
          {sessionStart ? "Перезапустить сессию" : "Запустить сессию"}
        </button>
      </div>

      <div className="space">
        <p className="mini-label">Талон в очередь</p>
        {ticket ? (
          <div className="ticket">
            <p className="ticket-num">{ticket.number}</p>
            <p className="muted tiny">{ticket.status}</p>
            <p className="muted tiny">{ticket.hint}</p>
          </div>
        ) : (
          <div className="info-card">
            <p className="muted tiny">
              Когда агент порекомендует обратиться к оператору, здесь появится талон с номером.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
