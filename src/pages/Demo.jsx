import React from "react";
import { Link } from "react-router-dom";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";

export default function Demo() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot">AI</div>
          <div>
            <p className="eyebrow">Demo</p>
            <h1 className="title">Демо‑видео и прототип</h1>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/prototype">Прототип</Link>
        </div>
      </header>

      <section className="panel" style={{ marginBottom: 12 }}>
        <div className="badges">
          <span className="badge">Демо‑видео 1–5 минут</span>
        </div>
        <h2 style={{ margin: "8px 0", color: "#f8fafc" }}>AI Assistant — сценарий работы</h2>
        <p className="muted">
          Короткий ролик о том, как клиент сканирует QR‑код на терминале, открывает чат с ассистентом на телефоне и
          получает талон в очередь. Видео хранится локально (без YouTube).
        </p>
        <div className="info-card" style={{ padding: 0, overflow: "hidden" }}>
          <div className="video-frame">
            <Plyr
              source={{
                type: "video",
                sources: [
                  {
                    src: "/demo.mp4",
                    type: "video/mp4"
                  }
                ]
              }}
              options={{
                controls: [
                  "play-large",
                  "play",
                  "progress",
                  "current-time",
                  "mute",
                  "volume",
                  "fullscreen"
                ]
              }}
            />
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="badges">
          <span className="badge">Живой прототип</span>
        </div>
        <p className="muted" style={{ marginTop: 8 }}>
          Ниже — переход в прототип с QR‑сценарием, авто‑чатом и очередью. Это отдельная страница внутри этого же
          приложения.
        </p>
        <Link
          className="btn primary"
          to="/prototype"
          style={{ display: "inline-flex", width: "auto", gap: 8, alignItems: "center" }}
        >
          Открыть прототип <span aria-hidden="true">→</span>
        </Link>
        <p className="muted tiny">
          Если что‑то пойдёт не так, к прототипу всегда можно вернуться из главного меню.
        </p>
      </section>
    </div>
  );
}
