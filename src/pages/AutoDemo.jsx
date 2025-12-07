import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";

const CLIENT_ID = "client-demo";

const TEXTS = {
  ru: {
    title: "QR‑ассистент на телефоне + живая очередь",
    navPitch: "Питч‑страница",
    navPrototype: "Прототип очереди",
    navChat: "Чат с backend",
    intro:
      "Здесь показано, что происходит на телефоне клиента после сканирования QR на терминале. Сам терминал остаётся максимально простым: только код и короткая инструкция.",
    hintInitial:
      "Терминал показывает только динамический QR‑код. Всё, что вы видите дальше, — уже на телефоне клиента.",
    qrText:
      "На экране терминала — динамический QR‑код. Клиент сканирует его камерой и попадает в чат на телефоне.",
    queueTitle: "Живая очередь (демо)",
    queueClientLabel: "Наш клиент (демо)",
    statusServing: "Обслуживается",
    statusDone: "Обслужен",
    statusWaiting: "Ожидает",
    ticketTitle: "Талон в демо‑режиме",
    ticketHint:
      "Когда ассистент оформит талон, он появится здесь и добавится в живую очередь слева.",
    stepsTitle: "Сценарий по шагам",
    step1: "1. Клиент сканирует QR на терминале и попадает в чат на телефоне.",
    step2: "2. Ассистент приветствует клиента и создаёт чат‑сессию на 10 минут.",
    step3:
      "3. Клиент формулирует запрос, ассистент уточняет параметры и готовит контекст для оператора.",
    step4:
      "4. Ассистент оформляет талон и добавляет клиента в живую очередь отделения.",
    step5:
      "5. Очередь доходит до клиента, он обслуживается и знает, к какому оператору идти.",
    operatorWindow: "окно 3",
    servingHint: (ticket) =>
      `Ваш номер ${ticket} подошёл. Пожалуйста, пройдите к окну 3.`,
    doneHint: (ticket) =>
      `Обслуживание по номеру ${ticket} завершено. Клиент может покинуть отделение.`,
    chatFooter:
      "В реальном сценарии клиент говорит голосом, а ассистент на телефоне отвечает текстом и голосом. Здесь показан только текстовый поток.",
    replay: "Повторить сценарий"
  },
  uz: {
    title: "QR‑assistent telefonida va jonli navbat",
    navPitch: "Pitch-sahifa",
    navPrototype: "Navbat prototipi",
    navChat: "Backend chat",
    intro:
      "Bu yerda mijoz terminaldagi QR‑kodni skanerlagandan keyin telefonida nimalar bo‘lishi ko‘rsatilgan. Terminal o‘zi juda oddiy: faqat kod va qisqa ko‘rsatma.",
    hintInitial:
      "Terminal faqat dinamik QR‑kodni ko‘rsatadi. Qolgan hammasi mijoz telefonidagi chatda sodir bo‘ladi.",
    qrText:
      "Terminal ekrani — dinamik QR‑kod. Mijoz uni kamerasi bilan skanerlab, telefonidagi chatga o‘tadi.",
    queueTitle: "Jonli navbat (demo)",
    queueClientLabel: "Bizning mijoz (demo)",
    statusServing: "Xizmat ko‘rsatilmoqda",
    statusDone: "Xizmat tugadi",
    statusWaiting: "Kutyapti",
    ticketTitle: "Demo talon",
    ticketHint:
      "Assistent talon berganda, u shu yerda paydo bo‘ladi va chap tomondagi jonli navbatga qo‘shiladi.",
    stepsTitle: "Ssenariy bosqichlari",
    step1: "1. Mijoz terminaldagi QR‑kodni skanerlaydi va telefonidagi chatga o‘tadi.",
    step2:
      "2. Assistent mijozni kutib oladi va 10 daqiqalik chat‑sessiyani yaratadi.",
    step3:
      "3. Mijoz so‘rovini aytadi, assistent parametrlarni aniqlashtirib, operator uchun kontekst tayyorlaydi.",
    step4:
      "4. Assistent talon beradi va mijozni bo‘limdagi jonli navbatga qo‘shadi.",
    step5:
      "5. Navbat mijozga yetadi, u xizmatni oladi va qaysi oynaga borishni biladi.",
    operatorWindow: "3‑oyna",
    servingHint: (ticket) =>
      `Sizning ${ticket} raqamingiz chaqirildi. Iltimos, 3‑oynaga boring.`,
    doneHint: (ticket) =>
      `Sizning ${ticket} raqamingiz bo‘yicha xizmat tugadi. Mijoz bo‘limni tark etishi mumkin.`,
    chatFooter:
      "Real ssenariyda mijoz ovoz bilan so‘raydi, telefon esa matn va ovoz bilan javob beradi. Bu yerda faqat matnli oqim ko‘rsatilgan.",
    replay: "Ssenariyni qayta ko‘rish"
  },
  en: {
    title: "QR Assistant on the Phone + Live Queue",
    navPitch: "Pitch page",
    navPrototype: "Queue prototype",
    navChat: "Chat with backend",
    intro:
      "This page shows what happens on the customer’s phone after scanning the QR code on the terminal. The terminal itself stays simple: only the code and a short instruction.",
    hintInitial:
      "The in‑branch terminal only shows a dynamic QR code. Everything else happens on the customer’s phone.",
    qrText:
      "On the terminal screen there is a dynamic QR code. The customer scans it and lands in a chat on their phone.",
    queueTitle: "Live queue (demo)",
    queueClientLabel: "Our customer (demo)",
    statusServing: "In service",
    statusDone: "Completed",
    statusWaiting: "Waiting",
    ticketTitle: "Demo ticket",
    ticketHint:
      "When the assistant issues a ticket, it appears here and is added to the live queue on the left.",
    stepsTitle: "Scenario steps",
    step1: "1. Customer scans the QR on the terminal and opens chat on the phone.",
    step2:
      "2. Assistant greets the customer and starts a 10‑minute chat session.",
    step3:
      "3. Customer explains the request, assistant clarifies parameters and prepares context for the operator.",
    step4:
      "4. Assistant creates a ticket and adds the customer into the branch live queue.",
    step5:
      "5. Queue reaches the customer, they get served and see which operator window to go to.",
    operatorWindow: "window 3",
    servingHint: (ticket) =>
      `Your number ${ticket} is called. Please proceed to window 3.`,
    doneHint: (ticket) =>
      `Service for ticket ${ticket} is completed. The customer may leave the branch.`,
    chatFooter:
      "In the real system the client speaks and the phone assistant responds with text and voice. Here we show only the text flow.",
    replay: "Replay scenario"
  }
};

const SCRIPT_BY_LANG = {
  ru: [
    {
      delay: 2000,
      messages: [],
      hint:
        "Шаг 1. Клиент подходит к терминалу и видит только динамический QR‑код на экране."
    },
    {
      delay: 3500,
      hint:
        "Клиент сканирует QR‑код. На его телефоне открывается чат‑страница с ассистентом (сессия на 10 минут).",
      messages: [
        {
          from: "ai",
          text:
            "Здравствуйте! Я мобильный ассистент банка. Помогу выбрать услугу и при необходимости выдам талон в очередь к оператору."
        }
      ]
    },
    {
      delay: 4000,
      hint:
        "Клиент формулирует запрос голосом. В демо мы показываем текстовую расшифровку, как будто телефон понял речь.",
      messages: [
        {
          from: "user",
          text: "Мне нужна консультация по ипотеке на покупку квартиры."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Ассистент уточняет параметры, чтобы оператор сразу видел подготовленный запрос.",
      messages: [
        {
          from: "ai",
          text:
            "Подскажите, пожалуйста, примерную сумму и срок кредита, а также в какой валюте вы рассматриваете ипотеку?"
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Клиент отвечает на уточняющие вопросы. В реальности он говорит в микрофон телефона, здесь мы показываем текст.",
      messages: [
        {
          from: "user",
          text:
            "В сумме около 600 миллионов сумов, срок до 15 лет, в национальной валюте."
        }
      ]
    },
    {
      delay: 5000,
      hint:
        "Ассистент даёт предварительный ответ по условиям и предлагает перейти к оператору.",
      messages: [
        {
          from: "ai",
          text:
            "Предварительно вы можете рассчитывать на ставку от 18% годовых при подтверждённом доходе. " +
            "Рекомендую обсудить детали с ипотечным менеджером. Оформить талон в очередь к оператору?"
        }
      ]
    },
    {
      delay: 4000,
      hint:
        "Клиент подтверждает, что хочет попасть к живому оператору. Остальное ассистент сделает сам.",
      messages: [
        {
          from: "user",
          text: "Да, оформите, пожалуйста, талон."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Ассистент оформляет талон: он появляется на телефоне клиента и добавляется в общую очередь отделения.",
      messages: [
        {
          from: "ai",
          text:
            "Я оформил для вас талон в очередь к ипотечному менеджеру. Пожалуйста, ожидайте приглашения."
        }
      ],
      ticket: {
        number: "A-103"
      }
    },
    {
      delay: 5000,
      hint:
        "Дальше очередь двигается: когда ваш номер подойдёт, на экране телефона появится подсказка с номером окна.",
      messages: [
        {
          from: "ai",
          text:
            "Как только подойдёт ваша очередь, я подскажу, к какому оператору пройти. Сейчас можно спокойно ждать."
        }
      ]
    }
  ],
  uz: [
    {
      delay: 2000,
      messages: [],
      hint:
        "1-qadam. Mijoz terminalga keladi va ekranda faqat dinamik QR‑kodni ko‘radi."
    },
    {
      delay: 3500,
      hint:
        "Mijoz QR‑kodni skanerlaydi. Uning telefonida assistent bilan chat sahifasi ochiladi (10 daqiqalik sessiya).",
      messages: [
        {
          from: "ai",
          text:
            "Assalomu alaykum! Men bankning mobil assistentiman. Sizga kerakli xizmatni tanlashga va navbat talonini olishga yordam beraman."
        }
      ]
    },
    {
      delay: 4000,
      hint:
        "Mijoz ovoz bilan so‘raydi, biz demoda matnli transkripsiyani ko‘rsatamiz.",
      messages: [
        {
          from: "user",
          text: "Ipoteka olish shartlari bo‘yicha maslahat kerak."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Assistent parametrlarni aniqlashtiradi, shunda operator tayyor so‘rovni oladi.",
      messages: [
        {
          from: "ai",
          text:
            "Iltimos, taxminiy summa va muddatni, shuningdek, ipotekani qaysi valutada ko‘rib chiqqaningizni ayting."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Mijoz javob beradi, assistent asosiy maʼlumotlarni to‘playdi va xizmatni aniqlaydi.",
      messages: [
        {
          from: "user",
          text:
            "Taxminan 600 million so‘m, 15 yilgacha, milliy valutada."
        }
      ]
    },
    {
      delay: 5000,
      hint:
        "Assistent dastlabki shartlarni aytadi va operatorga o‘tishni taklif qiladi.",
      messages: [
        {
          from: "ai",
          text:
            "Oldindan bahoga ko‘ra, tasdiqlangan daromad bilan siz 18% atrofidagi stavkaga umid qilishingiz mumkin. " +
            "Tafsilotlarni ipoteka menejeri bilan muhokama qilishni tavsiya qilaman. Navbat talonini olasizmi?"
        }
      ]
    },
    {
      delay: 4000,
      hint:
        "Mijoz operatorga o‘tishni tasdiqlaydi, navbat taloni telefonida olinadi.",
      messages: [
        {
          from: "user",
          text: "Ha, iltimos, talon bering."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "Assistent talon beradi va mijozni navbatga qo‘shadi.",
      messages: [
        {
          from: "ai",
          text:
            "Siz uchun ipoteka menejeriga navbat taloni rasmiylashtirildi. Iltimos, chaqirilguningizcha kuting."
        }
      ],
      ticket: {
        number: "A-103"
      }
    },
    {
      delay: 5000,
      hint:
        "Keyin navbat harakat qiladi va mijoz navbat yetganida qaysi oynaga borishni ko‘radi.",
      messages: [
        {
          from: "ai",
          text:
            "Navbat sizga yetganda, qaysi oynaga borish kerakligini aytaman. Hozircha bemalol kutishingiz mumkin."
        }
      ]
    }
  ],
  en: [
    {
      delay: 2000,
      messages: [],
      hint:
        "Step 1. The customer sees only a dynamic QR code on the terminal screen."
    },
    {
      delay: 3500,
      hint:
        "The customer scans the QR code. A chat page with the assistant opens on their phone (10‑minute session).",
      messages: [
        {
          from: "ai",
          text:
            "Hello! I am the bank’s mobile assistant. I will help you choose a service and, if needed, issue a ticket in the queue."
        }
      ]
    },
    {
      delay: 4000,
      hint:
        "The customer speaks, and for the demo we show the recognized text instead of audio.",
      messages: [
        {
          from: "user",
          text: "I’d like a consultation about a mortgage for an apartment."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "The assistant clarifies key parameters so the operator sees a prepared request.",
      messages: [
        {
          from: "ai",
          text:
            "Could you please tell me the approximate amount and term, and which currency you prefer for the mortgage?"
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "The customer answers; the assistant collects the basic details and maps them to a product.",
      messages: [
        {
          from: "user",
          text: "Around 600 million in local currency, up to 15 years."
        }
      ]
    },
    {
      delay: 5000,
      hint:
        "The assistant gives a rough answer and suggests moving to a human operator.",
      messages: [
        {
          from: "ai",
          text:
            "Roughly, you may expect a rate from 18% per year with confirmed income. " +
            "I recommend discussing details with a mortgage manager. Shall I issue a queue ticket?"
        }
      ]
    },
    {
      delay: 4000,
      hint: "The customer confirms that they want to talk to an operator.",
      messages: [
        {
          from: "user",
          text: "Yes, please issue a ticket."
        }
      ]
    },
    {
      delay: 4500,
      hint:
        "The assistant issues a ticket that appears both on the phone and in the branch queue.",
      messages: [
        {
          from: "ai",
          text:
            "I’ve created a ticket for you to see a mortgage specialist. Please wait for your number to be called."
        }
      ],
      ticket: {
        number: "A-103"
      }
    },
    {
      delay: 5000,
      hint:
        "The queue moves; when the number is called, the phone shows which operator window to go to.",
      messages: [
        {
          from: "ai",
          text:
            "Once it’s your turn, I’ll show you which window to go to. For now you can simply wait."
        }
      ]
    }
  ]
};

const INITIAL_QUEUE_BY_LANG = {
  ru: [
    { id: "q1", number: "A-097", label: "Клиент 1", status: "Обслуживается" },
    { id: "q2", number: "A-098", label: "Клиент 2", status: "Ожидает" },
    { id: "q3", number: "A-099", label: "Клиент 3", status: "Ожидает" },
    { id: "q4", number: "A-100", label: "Клиент 4", status: "Ожидает" },
    { id: "q5", number: "A-101", label: "Клиент 5", status: "Ожидает" }
  ],
  uz: [
    { id: "q1", number: "A-097", label: "Mijoz 1", status: "Xizmat ko‘rsatilmoqda" },
    { id: "q2", number: "A-098", label: "Mijoz 2", status: "Kutyapti" },
    { id: "q3", number: "A-099", label: "Mijoz 3", status: "Kutyapti" },
    { id: "q4", number: "A-100", label: "Mijoz 4", status: "Kutyapti" },
    { id: "q5", number: "A-101", label: "Mijoz 5", status: "Kutyapti" }
  ],
  en: [
    { id: "q1", number: "A-097", label: "Customer 1", status: "In service" },
    { id: "q2", number: "A-098", label: "Customer 2", status: "Waiting" },
    { id: "q3", number: "A-099", label: "Customer 3", status: "Waiting" },
    { id: "q4", number: "A-100", label: "Customer 4", status: "Waiting" },
    { id: "q5", number: "A-101", label: "Customer 5", status: "Waiting" }
  ]
};

function getTexts(lang) {
  return TEXTS[lang] || TEXTS.ru;
}

function getScript(lang) {
  return SCRIPT_BY_LANG[lang] || SCRIPT_BY_LANG.ru;
}

function getInitialQueue(lang) {
  return INITIAL_QUEUE_BY_LANG[lang] || INITIAL_QUEUE_BY_LANG.ru;
}

export default function AutoDemo({ lang = "ru" }) {
  const t = getTexts(lang);
  const script = getScript(lang);

  const [messages, setMessages] = useState([]);
  const [hint, setHint] = useState(t.hintInitial);
  const [ticket, setTicket] = useState(null);
  const [stepIndex, setStepIndex] = useState(-1);
  const [runId, setRunId] = useState(0);

  const [queue, setQueue] = useState(getInitialQueue(lang));
  const [queuePhase, setQueuePhase] = useState("idle");
  const [currentOperator, setCurrentOperator] = useState(null);

  const audioCtxRef = useRef(null);
  const chatRef = useRef(null);

  useEffect(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const playBeep = (kind = "step") => {
    if (typeof window === "undefined") return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    if (!audioCtxRef.current) {
      try {
        audioCtxRef.current = new AC();
      } catch {
        return;
      }
    }

    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const now = ctx.currentTime;
    const duration = kind === "queue" || kind === "done" ? 0.25 : 0.16;
    const frequency =
      kind === "queue"
        ? 720
        : kind === "done"
        ? 640
        : kind === "message"
        ? 580
        : 520;

    osc.frequency.value = frequency;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  };

  // Проигрывание сценария
  useEffect(() => {
    let cancelled = false;
    let timeoutId;

    setMessages([]);
    setTicket(null);
    setStepIndex(-1);
    setHint(t.hintInitial);
    setQueue(getInitialQueue(lang));
    setQueuePhase("idle");
    setCurrentOperator(null);

    const runStep = (index) => {
      if (cancelled || index >= script.length) return;
      const step = script[index];

      timeoutId = setTimeout(() => {
        if (cancelled) return;

        if (step.hint) setHint(step.hint);
        if (step.messages && step.messages.length) {
          setMessages((prev) => [...prev, ...step.messages]);
          playBeep("message");
        }
        if (step.ticket) {
          const ticketNumber = step.ticket.number || "A-103";
          setTicket({
            number: ticketNumber,
            status: t.statusWaiting,
            hint: t.ticketHint,
            phase: "waiting"
          });
          setQueue([
            ...getInitialQueue(lang),
            {
              id: CLIENT_ID,
              number: ticketNumber,
              label: t.queueClientLabel,
              status: t.statusWaiting,
              isClient: true
            }
          ]);
          setQueuePhase("running");
        }
        setStepIndex(index);
        playBeep("step");

        runStep(index + 1);
      }, step.delay);
    };

    runStep(0);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [runId, lang, script, t]);

  // Движение живой очереди
  useEffect(() => {
    if (queuePhase !== "running") return;
    if (!queue.length) return;

    const head = queue[0];

    if (head.id === CLIENT_ID) {
      const operator = t.operatorWindow;
      setCurrentOperator(operator);
      const num = ticket?.number || "A-103";
      setHint(t.servingHint(num));
      setQueue((prev) =>
        prev.map((item) =>
          item.id === CLIENT_ID ? { ...item, status: t.statusServing } : item
        )
      );
      // меняем статус талона на "обслуживается"
      setTicket((prev) =>
        prev
          ? {
              ...prev,
              status: t.statusServing,
              hint: t.servingHint(num),
              phase: "serving"
            }
          : prev
      );
      setQueuePhase("serving");
      playBeep("queue");
      return;
    }

    // обычный клиент уходит из очереди с анимацией и звуком
    playBeep("queue");

    const timer = setTimeout(() => {
      setQueue((prev) => {
        if (!prev.length) return prev;
        const currentHead = prev[0];
        if (currentHead.id === CLIENT_ID) {
          return prev;
        }
        return prev.filter((_, index) => index !== 0);
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, [queuePhase, queue, ticket, t]);

  // Завершение обслуживания демо‑клиента
  useEffect(() => {
    if (queuePhase !== "serving") return;

    const timer = setTimeout(() => {
      const num = ticket?.number || "A-103";
      setQueue((prev) =>
        prev.map((item) =>
          item.id === CLIENT_ID ? { ...item, status: t.statusDone } : item
        )
      );
      // финальный статус талона "обслужен"
      setTicket((prev) =>
        prev
          ? {
              ...prev,
              status: t.statusDone,
              hint: t.doneHint(num),
              phase: "done"
            }
          : prev
      );
      setHint(t.doneHint(num));
      playBeep("done");
      setQueuePhase("done");
    }, 5000);

    return () => clearTimeout(timer);
  }, [queuePhase, ticket, t]);

  const handleRestart = () => {
    setRunId((id) => id + 1);
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot">AI</div>
          <div>
            <p className="eyebrow">Auto demo</p>
            <h1 className="title">{t.title}</h1>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/">{t.navPitch}</Link>
          <Link to="/prototype">{t.navPrototype}</Link>
        </div>
      </header>

      <section className="layout">
        <div className="panel auto-demo-main">
          <p className="mini-label">Авто‑чат демо</p>
          <p className="muted tiny">{t.intro}</p>

          <div className="demo-hint fade-in">
            <p className="muted tiny">{hint}</p>
          </div>

          <div className="chat" style={{ marginTop: 16 }}>
            {messages.length === 0 ? (
              <div className="chat-window" ref={chatRef}>
                <div className="qr-card">
                  <div className="qr-box" />
                  <p className="muted tiny">{t.qrText}</p>
                </div>
              </div>
            ) : (
              <div className="chat-window" ref={chatRef}>
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`chat-row ${m.from === "user" ? "end" : "start"}`}
                  >
                    <div
                      className={`bubble bubble-animated ${
                        m.from === "user" ? "bubble-user" : "bubble-ai"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="muted tiny">{t.chatFooter}</div>
            <button type="button" className="btn ghost" onClick={handleRestart}>
              {t.replay}
            </button>
          </div>
        </div>

        <aside className="panel sidebar">
          <div className="space">
            <p className="mini-label">{t.queueTitle}</p>
            <div className="queue-list">
              {queue.map((item, idx) => (
                <div
                  key={item.id}
                  className={`queue-item ${idx === 0 ? "active" : ""} ${
                    item.isClient ? "client" : ""
                  } ${item.leaving ? "leaving" : ""}`}
                >
                  <div>
                    <span className="queue-number">{item.number}</span>
                    <span className="queue-label"> · {item.label}</span>
                  </div>
                  <span className="queue-status tiny">{item.status}</span>
                </div>
              ))}
            </div>
            {currentOperator && (
              <p className="muted tiny">
                {lang === "ru" &&
                  `Сейчас вызывается наш демо‑клиент. На телефоне он видит подсказку: «Пройдите к ${currentOperator}».`}
                {lang === "uz" &&
                  `Hozir demo mijoz chaqirilmoqda. Telefonida: «${currentOperator} oynasiga boring» deb chiqadi.`}
                {lang === "en" &&
                  `Our demo customer is being called. On the phone they see: “Proceed to ${currentOperator}”.`}
              </p>
            )}
          </div>

          <div className="space">
            <p className="mini-label">{t.ticketTitle}</p>
            {ticket ? (
              <div
                className={`ticket ticket-animated ${
                  ticket.phase === "waiting"
                    ? "ticket-waiting"
                    : ticket.phase === "done"
                    ? "ticket-done"
                    : ""
                }`}
              >
                <p className="ticket-num">{ticket.number}</p>
                <p className="muted tiny">{ticket.status}</p>
                <p className="muted tiny">{ticket.hint}</p>
              </div>
            ) : (
              <div className="info-card">
                <p className="muted tiny">{t.ticketHint}</p>
              </div>
            )}
          </div>

          <div className="space">
            <p className="mini-label">{t.stepsTitle}</p>
            <div className="demo-steps">
              <div className={`demo-step ${stepIndex >= 0 ? "active" : ""}`}>
                {t.step1}
              </div>
              <div className={`demo-step ${stepIndex >= 1 ? "active" : ""}`}>
                {t.step2}
              </div>
              <div className={`demo-step ${stepIndex >= 2 ? "active" : ""}`}>
                {t.step3}
              </div>
              <div className={`demo-step ${stepIndex >= 5 ? "active" : ""}`}>
                {t.step4}
              </div>
              <div className={`demo-step ${queuePhase === "done" ? "active" : ""}`}>
                {t.step5}
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
