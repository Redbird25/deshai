import { useEffect, useMemo, useState } from "react";

const QR_REFRESH_MS = 5 * 60 * 1000; // 5 минут
const SESSION_TTL_MS = 10 * 60 * 1000; // 10 минут
const ENDPOINT = "/api/chat/";

function randomCode(prefix = "QR") {
  return `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
}

function getSidFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("sid") || "";
}

export default function usePrototypeState() {
  const initialSid = getSidFromUrl();

  const [qrCode, setQrCode] = useState(initialSid || randomCode("QR"));
  const [qrValidUntil, setQrValidUntil] = useState(Date.now() + QR_REFRESH_MS);
  const [sessionId, setSessionId] = useState(initialSid || "");
  const [sessionStart, setSessionStart] = useState(initialSid ? Date.now() : null);
  const [now, setNow] = useState(Date.now());
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text:
        "Привет! Это демо голосового терминала банка. QR‑код для клиента обновляется каждые 5 минут," +
        " а чат‑сессия живёт 10 минут. Задайте вопрос о продукте или услуге — в конце мы сможем" +
        " выдать талон в очередь к оператору."
    }
  ]);
  const [ticket, setTicket] = useState(null);
  const [isSending, setIsSending] = useState(false);

  // Таймер «текущего времени» для счётчиков
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Авто‑обновление QR‑кода
  useEffect(() => {
    const timer = setInterval(() => {
      const code = randomCode("QR");
      setQrCode(code);
      setQrValidUntil(Date.now() + QR_REFRESH_MS);
    }, QR_REFRESH_MS);

    return () => clearInterval(timer);
  }, []);

  // Если в URL есть sid — используем его как QR и сессию
  useEffect(() => {
    if (!initialSid) return;

    setQrCode(initialSid);
    setQrValidUntil(Date.now() + QR_REFRESH_MS);

    if (!sessionStart) {
      setSessionId(initialSid);
      setSessionStart(Date.now());
    }
  }, [initialSid, sessionStart]);

  const sessionExpiresAt = sessionStart ? sessionStart + SESSION_TTL_MS : null;
  const sessionRemainingMs = sessionExpiresAt ? sessionExpiresAt - now : 0;
  const sessionExpired = Boolean(sessionExpiresAt && sessionRemainingMs <= 0);

  const qrValidIn = useMemo(() => {
    const ms = qrValidUntil - now;
    return formatMs(ms);
  }, [qrValidUntil, now]);

  const sessionRemaining = useMemo(() => formatMs(sessionRemainingMs), [sessionRemainingMs]);

  const qrLink = useMemo(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("sid", qrCode);
    return url.toString();
  }, [qrCode]);

  const startSession = () => {
    const sid = qrCode;

    setSessionId(sid);
    setSessionStart(Date.now());
    setMessages([
      {
        from: "ai",
        text:
          "Сессия создана. Представьте, что клиент только что сканировал этот QR‑код у терминала." +
          " Спросите про услугу или продукт — сессия будет активна 10 минут."
      }
    ]);
    setTicket(null);

    const url = new URL(window.location.href);
    url.searchParams.set("sid", sid);
    window.history.replaceState({}, "", url.toString());
  };

  const handleSend = async (value) => {
    if (!value.trim() || sessionExpired) return;

    const text = value.trim();
    const user = sessionId || qrCode;

    setMessages((prev) => [...prev, { from: "user", text }]);
    setIsSending(true);

    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, message: text })
      });

      const data = await resp.json();

      if (!resp.ok) {
        let detail = "Ошибка запроса к бэкенду";
        if (data && data.detail && data.detail[0] && data.detail[0].msg) {
          detail = data.detail[0].msg;
        }
        throw new Error(detail);
      }

      const reply = data && data.message ? data.message : "Ответ без текста";
      setMessages((prev) => [...prev, { from: "ai", text: reply }]);

      // Примитивная эвристика: если ответ говорит об операторе/очереди — выдаём талон
      const regex = /(оператор|очередь|талон|operator|queue|ticket)/i;
      if (!ticket && regex.test(reply)) {
        const newTicket = `A-${Math.floor(100 + Math.random() * 900)}`;
        setTicket({
          number: newTicket,
          status: "Ожидание",
          hint: "Подойдите к стойке оператора, когда на табло загорится ваш номер."
        });
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: "ai", text: `Ошибка при обращении к сервису: ${err.message}` }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return {
    state: { qrCode, sessionId, sessionStart, messages, ticket, isSending },
    sessionRemaining,
    sessionExpired,
    qrValidIn,
    qrLink,
    startSession,
    handleSend
  };
}

function formatMs(ms) {
  if (!ms || ms <= 0) return "00:00";
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const ss = String(s % 60).padStart(2, "0");
  return `${String(m).padStart(2, "0")}:${ss}`;
}
