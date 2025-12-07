const content = {
  ru: {
    navProblem: "Проблема и решение",
    navTeam: "Команда",
    navRoadmap: "Дорожная карта",
    navImplementation: "Реализация",
    navDemo: "Демо",
    navPrototype: "Прототип",
    navChat: "Чат-бот",

    parallax1Kpi: "AI / Очереди / On-prem",
    parallax1Title: "Голос вместо кнопок. Аналитика вместо «черного ящика».",
    parallax1Sub: "Один AI-ассистент помогает быстрее получать услугу и дает банку данные о реальных запросах в отделении.",

    parallax2Kpi: "Опыт в отделении",
    parallax2Title: "AI-ассистент, который понимает речь и контекст.",
    parallax2Sub: "Вместо статичного меню — диалог. Клиент говорит на своем языке, система выбирает услугу и формирует очередь.",

    parallax3Kpi: "Данные / Инсайты / AI",
    parallax3Title: "Каждый голосовой запрос — новый инсайт.",
    parallax3Sub: "Система не только выдает талон, но и собирает анонимную аналитику: какие услуги спрашивают, когда и где меняется спрос.",

    heroTag: "AI500 / Hackathon concept",
    heroTitle: "AI-ассистент для банковских отделений",
    heroDesc:
      "Заменяем сложный киоск помощником, который понимает клиентов на русском и узбекском, выдает правильный талон и показывает проверенную информацию - полностью on-prem.",
    ctaMain: "Проблема и решение",
    ctaSecondary: "Как реализуем",
    heroBadge1Title: "Фокус на локальный рынок",
    heroBadge1Text: "Для Узбекистана: RU/UZ и типовые сценарии в отделении.",
    heroBadge2Title: "Готов к хакатону",
    heroBadge2Text: "Рабочий прототип за 48-72 часа с реальным кодом и демо.",
    termScreen: "Экран AI-ассистента (демо)",
    listen: "Скажите, что вам нужно?",
    phrases:
      'Примеры: "Талон к оператору", "Курс валют", "Открыть депозит", "Информация о кредите".',
    metric1Title: "Влияние на очередь (моделирование)",
    metric1Value: "-15-25% среднего времени ожидания (по сценарным расчетам).",
    metric2Title: "Точность определения услуги",
    metric2Value: "Цель: > 90% на тестовых фразах RU/UZ.",

    problemSection: "1. Проблема и решение",
    problemIntro:
      "Опираемся на desk-research, публичные данные и опыт команды. Все гипотезы реалистично проверить в условиях хакатона, без выхода в поля.",
    problemTitle: "Проблема: сложные терминалы и нулевая видимость реальных намерений",
    problemList: [
      "Традиционные киоски перегружены экранами, кнопками и непонятными формулировками.",
      "Пожилые и неопытные пользователи часто выбирают не ту услугу и зовут сотрудника.",
      "Неправильный талон замедляет отделение и создает трение для сотрудников и клиентов.",
      "Очередные системы видят только коды талонов, а не реальные запросы в свободной форме.",
      "Информация о продуктах и FAQ размазана по сайтам, PDF и внутренним документам - в момент запроса ее нет под рукой."
    ],
    solutionTitle: "Наш IT-ответ: on-prem AI-ассистент",
    solutionList: [
      "Голосовой помощник, понимающий естественную речь на RU и UZ и сопоставляющий ее с услугой.",
      "Интеграция (для демо - через mock API) с очередью, чтобы сразу выдавать правильный талон.",
      "Локальный RAG-слой: ответы только из утвержденных банком документов, без внешнего интернета.",
      "Логирование анонимных запросов для аналитики и улучшений.",
      "Полностью on-prem архитектура: ASR, NLU и RAG работают внутри инфраструктуры банка."
    ],

    teamSection: "2. Команда",
    teamIntro:
      "Мы собрали компактную команду с опытом продакшн-систем в финтехе: бэкенд, AI-ядро и фронтенд.",
    team: [
      {
        title: "Backend Engineer - Xushnudbek Ravshanov",
        text: "Бэкенд-инженер с опытом в маркетплейсах и биллинге. Собирает ядро на Spring Boot, хранит данные взаимодействий и аналитики в PostgreSQL, проектирует простые, но расширяемые REST API без сложной авторизации для MVP.",
        stack: "Java, Spring Boot, PostgreSQL, REST API, Docker, Redis, Billing Systems."
      },
      {
        title: "AI Engineer & Agent Architect - Mikhail Bukharov",
        text: "Отвечает за on-prem AI ядро: выбирает и разворачивает Llama 2, строит RAG на MiniLM/LaBSE, настраивает предсказуемое и безопасное поведение LLM под банковские сценарии. Проектирует полный голосовой пайплайн ASR -> Orchestrator -> RAG -> LLM -> TTS и следит за соответствием требованиям банка.",
        stack: "Llama 2, llama.cpp, vLLM, RAG (MiniLM, LaBSE, Qdrant/pgvector), Vosk, Silero TTS, Python, FastAPI, Docker, Kubernetes."
      },
      {
        title: "Frontend Engineer - Yusuf Abrorov",
        text: "Фронтенд-разработчик: UI ассистента и демо-дашборд аналитики на React и Tailwind. Ранее делал фронтенд маркетплейсов и операционных панелей для биллинговых и транзакционных систем.",
        stack: "React, Next.js, TypeScript, Tailwind CSS, Axios, Zustand, Figma."
      }
    ],

    whySection: "3. Почему мы",
    whyIntro: "Почему именно мы сможем довести AI-ассистент до продакшна в регионе.",
    why: [
      {
        title: "Финтех и биллинг-опыт",
        text: "Есть опыт с маркетплейсами и биллинговыми платформами, где важны надежность и критичные бизнес-потоки. Это помогает спроектировать AI-киоск, который реально интегрируется в ИТ-ландшафт банка."
      },
      {
        title: "Фокус на рынок Узбекистана",
        text: "Работаем под RU/UZ речь, локальные сценарии и процессы отделений. Не абстрактная глобальная идея, а решение под регион AI500."
      },
      {
        title: "Продакшен-направленная архитектура",
        text: "Даже делая хакатонное MVP, разделяем сервисы (AI, backend, фронт), сохраняем данные для аналитики и держим архитектуру дружелюбной к on-prem внедрению."
      }
    ],

    roadmapSection: "4. Дорожная карта: от идеи до запуска",
    roadmapIntro:
      "Как пройдем путь от идеи до запуска - что успеем на хакатоне и что доделаем после.",
    roadmap: [
      {
        stage: "Idea",
        text: [
          "Desk-research типовых банковских услуг и потоков в отделении Узбекистана.",
          "UX-обзор существующих self-service терминалов и публичных скриншотов.",
          "Определение минимального набора интентов и услуг для сильного демо."
        ]
      },
      {
        stage: "Prototype",
        text: [
          "Быстрый голосовой прототип: ASR -> NLU -> текстовый ответ.",
          "Тестовый RAG-индекс на публичном/подготовленном контенте (FAQ, описания продуктов).",
          "Прототип UI ассистента на React + Tailwind."
        ]
      },
      {
        stage: "MVP (hackathon)",
        text: [
          "End-to-end демо с mock API очереди: от голосового запроса до талона.",
          "ASR для RU/UZ локально, без интернета.",
          "Простой аналитический дашборд на mock-данных: интенты, паттерны, метрики."
        ]
      },
      {
        stage: "Launch-ready",
        text: [
          "Адаптация прототипа под реальные API очереди и требования банка.",
          "Расширение RAG-индекса реальными документами, тарифами и регламентами.",
          "Оптимизация моделей и UX по логам и обратной связи."
        ]
      }
    ],

    implSection: "5. Как будем реализовывать",
    implIntro: "Технический план: какие сервисы поднимаем и как соединяем их в демо.",
    implStagesTitle: "Этапы на хакатоне",
    implStages: [
      "Прописать пользовательские сценарии и набор интентов/услуг для демо.",
      "Настроить голосовой пайплайн: ASR (Whisper/Vosk) -> NLU (классификатор интентов) -> выбор ответа.",
      "Поднять AI-сервис (Python + FastAPI) как локальный REST API для текста/голоса.",
      "Собрать backend на Spring Boot и PostgreSQL: mock API очереди и хранилище данных.",
      "Сделать UI ассистента на React + Tailwind и подключить к AI и backend.",
      "Подготовить легкий web-дашборд для аналитики жюри."
    ],
    implTechTitle: "Технологии и AI-инструменты",
    implTech: [
      "ASR: Whisper / Vosk для RU/UZ, локально.",
      "NLU: легкий классификатор интентов или локальная LLM.",
      "RAG: PostgreSQL + pgvector, FAQ и описания продуктов.",
      "Backend: Spring Boot, PostgreSQL, REST API.",
      "AI-сервис: Python, FastAPI, Docker.",
      "Frontend: React, Tailwind CSS, киоск-ориентированный UI."
    ],

    footer: "AI Assistant / AI500 Demo / Полностью готовая к on-prem архитектура."
  },

  uz: {
    navProblem: "Muammo va yechim",
    navTeam: "Jamoa",
    navRoadmap: "Yo'l xaritasi",
    navImplementation: "Amalga oshirish",
    navDemo: "Demo",
    navPrototype: "Prototip",
    navChat: "Chat-bot",

    parallax1Kpi: "AI / Navbatlar / On-prem",
    parallax1Title: "Tugmalar o'rniga AI yordamchi. \"Qora quti\" o'rniga analitika.",
    parallax1Sub: "Bitta AI assistant tezroq xizmat va real so'rovlar bo'yicha ma'lumot beradi.",

    parallax2Kpi: "Filial tajribasi",
    parallax2Title: "Nutq va kontekstni tushunadigan AI assistant.",
    parallax2Sub: "Statik menyu o'rniga dialog. Mijoz o'z tilida gapiradi, tizim xizmatni tanlaydi va navbatni shakllantiradi.",

    parallax3Kpi: "Ma'lumotlar / Insaytlar / AI",
    parallax3Title: "Har bir ovozli murojaat — yangi insayt.",
    parallax3Sub: "Tizim talon berish bilan cheklanmaydi, balki anonim analitika ham yig'adi: nima so'raladi, qachon va qayerda talab o'zgaradi.",

    heroTag: "AI500 / Demo",
    heroTitle: "Bank bo'limlari uchun AI assistant",
    heroDesc:
      "Klassik tugmali terminal o'rniga ruscha va o'zbekcha nutqni tushunadigan, to'g'ri navbat talonini beradigan va aniq ma'lumot ko'rsata oladigan ovozli AI yordamchini taklif qilamiz - barchasi on-prem.",
    ctaMain: "Muammo va yechim",
    ctaSecondary: "Qanday amalga oshiramiz",
    heroBadge1Title: "Lokal kontekst",
    heroBadge1Text: "O'zbekiston bo'limlaridagi odatiy ssenariylar va tillar (RU/UZ).",
    heroBadge2Title: "Hackathon formati",
    heroBadge2Text: "48-72 soat ichida ishchi demo va real kod.",
    termScreen: "AI assistant ekrani (demo)",
    listen: "Ayting, sizga nima kerak?",
    phrases:
      'Misollar: "Navbat olish", "Valyuta kursi", "Omonat ochish", "Kredit haqida ma\'lumot".',
    metric1Title: "Navbatga ta'siri (model asosida)",
    metric1Value: "-15-25% kutish vaqti (ssenariylar bo'yicha baholash).",
    metric2Title: "Xizmatni aniqlash aniqligi",
    metric2Value: "Maqsad: > 90% test so'rovlarida RU/UZ.",

    problemSection: "1. Muammo va yechim",
    problemIntro:
      "Desk-research, ochiq ma'lumotlar va jamoa tajribasiga tayandik. Hammasini hakaton doirasida, oflayn rejimda tekshirish mumkin.",
    problemTitle: "Muammo: murakkab terminal va analitikaning yetishmasligi",
    problemList: [
      "Self-service terminal menyusi murakkab, ko'p ekranlar va notanish atamalar bor.",
      "Katta yoshdagilar va kam tajribali foydalanuvchilar tez-tez adashadi va xodimlardan yordam so'rashadi.",
      "Noto'g'ri tanlangan xizmat bo'lim ishini sekinlashtiradi va navbat cho'ziladi.",
      "Navbat tizimi faqat talon va xizmat kodini ko'radi, mijozning haqiqiy savoli va nutqini ko'rmaydi.",
      "Ma'lumot sayt, PDF va ichki hujjatlar o'rtasida bo'lib ketgan, kerakli javob bir joyda jamlanmagan."
    ],
    solutionTitle: "Bizning yechim: lokal AI assistant",
    solutionList: [
      "Rus va o'zbek tillarida tabiiy nutqni tushunadigan ovozli yordamchi.",
      "Navbat tizimiga (demo uchun mock API) ulanish va to'g'ri talonni avtomatik berish.",
      "Bank tasdiqlagan hujjatlar asosidagi lokal RAG-baza, internetga chiqmasdan.",
      "Anonim so'rovlar loglari orqali keyingi analitika va takomillashtirish.",
      "Barcha AI komponentlar on-prem: ASR, NLU, RAG bank infratuzilmasida ishlaydi."
    ],

    teamSection: "2. Jamoa",
    teamIntro: "Jamoada fintex tajribasiga ega backend, AI va frontend mutaxassislari bor.",
    team: [
      {
        title: "Backend Engineer - Xushnudbek Ravshanov",
        text: "Marketpleyslar va billing tizimlarida ishlagan tajribali backend dasturchi. Spring Boot asosida yadro, PostgreSQL orqali ma'lumotlar bazasi va soddalashtirilgan REST API yaratadi.",
        stack: "Java, Spring Boot, PostgreSQL, REST API, Docker, Redis, Billing Systems."
      },
      {
        title: "AI muhandisi va agent arxitektori - Mixail Buxarov",
        text: "On-prem AI yadrosining arxitekturasiga javob beradi: Llama 2, MiniLM/LaBSE asosida RAG-kontur, xavfsiz va deterministik LLM. ASR -> Orchestrator -> RAG -> LLM -> TTS ovozli pipeline-ni loyihalaydi.",
        stack: "Llama 2, llama.cpp, vLLM, RAG (MiniLM, LaBSE, Qdrant/pgvector), Vosk, Silero TTS, Python, FastAPI, Docker, Kubernetes."
      },
      {
        title: "Frontend Engineer - Yusuf Abrorov",
        text: "React + Tailwind frontend dasturchi. Terminal interfeysi va oddiy analitika dashboardini yaratadi. Avval marketpleys va monitoring panellari bilan ishlagan.",
        stack: "React, Next.js, TypeScript, Tailwind CSS, Axios, Figma."
      }
    ],

    whySection: "3. Nega aynan biz",
    whyIntro: "Nega aynan biz AI assistantni ishlaydigan holatga yetkaza olamiz.",
    why: [
      {
        title: "Fintex va billing tajribasi",
        text: "Jamoamiz real to'lov tizimlari va marketpleyslar bilan ishlagan, bu bank tizimlari uchun ishonchli arxitektura qurishga yordam beradi."
      },
      {
        title: "Mahalliy bozorni tushunish",
        text: "O'zbekiston sharoiti, ikki til (RU/UZ), navbat madaniyati va odatiy savollar bizga tanиш. Yechim shu kontekstga moslangan."
      },
      {
        title: "Productionga tayyor yondashuv",
        text: "Hackathon davomida MVP yaratilsa ham, arxitektura keyinchalik real bankka joriy etish uchun mos va kengaytiriladigan tarzda loyihalanadi."
      }
    ],

    roadmapSection: "4. Yo'l xaritasi",
    roadmapIntro: "G'oyadan ishga tushirishgacha - hakatonda va undan keyingi qadamlar.",
    roadmap: [
      {
        stage: "G'oya",
        text: [
          "Bank xizmatlari va mijозlar oqimi bo'yicha desk-research.",
          "Mavjud self-service terminallar UXini tahlil qilish.",
          "Minimal intentlar va xizmatlar ro'yxatini belgilash."
        ]
      },
      {
        stage: "Prototip",
        text: [
          "Tezkor ovoзli demo: ASR -> NLU -> matnli javob.",
          "Ochiq ma'lumotlar asosida test RAG bazasini yaratish.",
          "React + Tailwind yordamida terminal UI prototipi."
        ]
      },
      {
        stage: "MVP (hackathon)",
        text: [
          "Mock navbat API orqali to'liq oqimni ko'rsatish.",
          "RU/UZ nutqni tanish va aniqlashtiruvchi savоллар.",
          "Mock ma'lumotлар asosida oddiy analitika paneli."
        ]
      },
      {
        stage: "Launch-ready",
        text: [
          "Real bank APIlariga moslashtirish.",
          "RAG indeksini haqiqiy hujjatlar bilan boyitish.",
          "Modellar va UXni optimallashtirish."
        ]
      }
    ],

    implSection: "5. Qanday amalga oshiramiz",
    implIntro: "Texnik reja: qanday servislar va ulanishlar demo uchun kerak.",
    implStagesTitle: "Hackathon bosqichlari",
    implStages: [
      "Mijоз ssenariylarini yozish va minimal intentlarni belgilash.",
      "ASR (Whisper/Vosk) -> NLU -> javob pipeline-ni sozlash.",
      "AI servisini Python + FastAPI orqali REST API ko'rinishida ishga tushirish.",
      "Spring Boot backend bilan mock navbat API va ma'lumotlar bazasini bog'lash.",
      "React + Tailwind terminal interfeysini yaratish va AI backendga ulash.",
      "Analitika uchun yengil web dashboard tayyorlash."
    ],
    implTechTitle: "Texnologiyalar",
    implTech: [
      "ASR: Whisper / Vosk (RU/UZ, lokal).",
      "NLU: yengil intent klassifikatori yoki lokal LLM.",
      "RAG: PostgreSQL + pgvector, FAQ va mahsulot tavsiflari.",
      "Backend: Spring Boot, PostgreSQL, REST API.",
      "AI servisi: Python, FastAPI, Docker.",
      "Frontend: React, Tailwind CSS."
    ],

    footer: "AI Assistant / AI500 Demo / Barcha AI komponentlar bank infratuzilmasi ichida ishlashi mumkin."
  },

  en: {
    navProblem: "Problem / Solution",
    navTeam: "Team",
    navRoadmap: "Roadmap",
    navImplementation: "Implementation",
    navDemo: "Demo",
    navPrototype: "Prototype",
    navChat: "Chat",

    parallax1Kpi: "AI / Queues / On-prem",
    parallax1Title: "Voice instead of buttons. Analytics instead of a black box.",
    parallax1Sub: "A single AI assistant speeds up service and gives the bank data about real in-branch requests.",

    parallax2Kpi: "Branch experience",
    parallax2Title: "An assistant that understands speech and context.",
    parallax2Sub: "Instead of a static menu — a dialogue. The customer speaks their language, the system picks the right service and builds the queue.",

    parallax3Kpi: "Data / Insights / AI",
    parallax3Title: "Every voice request is a new insight.",
    parallax3Sub: "The system issues tickets and collects anonymous analytics: which services, when, and how demand changes by branch.",

    heroTag: "AI500 / Demo",
    heroTitle: "AI Assistant for Bank Branches",
    heroDesc:
      "We turn a complex self-service kiosk into a voice-first assistant that understands customers in Russian and Uzbek, issues the right ticket and provides verified information fully on-prem.",
    ctaMain: "Problem / Solution",
    ctaSecondary: "How we implement it",
    heroBadge1Title: "Local market focus",
    heroBadge1Text: "Designed for Uzbekistan: RU/UZ support and typical in-branch scenarios.",
    heroBadge2Title: "Hackathon-friendly",
    heroBadge2Text: "Realistic prototype in 48-72 hours with working code and demo.",
    termScreen: "AI assistant screen (demo)",
    listen: "Say what you need?",
    phrases:
      'Examples: "Get a ticket to operator", "Exchange rates", "Open a deposit", "Info about loan".',
    metric1Title: "Queue impact (simulation)",
    metric1Value: "-15-25% average waiting time (scenario modelling).",
    metric2Title: "Intent detection accuracy",
    metric2Value: "Target: > 90% on RU/UZ test utterances.",

    problemSection: "1. Problem / Solution",
    problemIntro:
      "We rely on desk research, public information and our fintech experience. All assumptions are realistic to validate within a hackathon, without field visits.",
    problemTitle: "Problem: complex terminals and zero visibility into real intent",
    problemList: [
      "Traditional self-service kiosks are overloaded with screens, buttons and confusing wording.",
      "Elderly and non-tech customers often pick the wrong service and have to ask staff for help.",
      "Wrong ticket types slow down the branch and create friction for both staff and customers.",
      "Queue systems only see ticket codes, not the actual natural language requests from customers.",
      "Product and FAQ information is scattered across websites, PDFs and internal docs, not available at the moment of the voice request."
    ],
    solutionTitle: "Our IT solution: an on-prem AI Assistant",
    solutionList: [
      "Voice assistant that understands natural speech in RU and UZ and maps it to a service intent.",
      "Integration (for demo: mock API) with queue systems to issue the correct ticket automatically.",
      "Local RAG layer: all answers come from bank-approved documents, without any internet calls.",
      "Logging of all anonymized requests for further analytics and improvement.",
      "Fully on-prem architecture: ASR, NLU and RAG can run within the bank's infrastructure."
    ],

    teamSection: "2. Team",
    teamIntro: "A compact team with production fintech experience across backend, AI core and frontend.",
    team: [
      {
        title: "Backend Engineer - Xushnudbek Ravshanov",
        text: "Backend engineer with strong experience in marketplaces and automated billing systems. Builds the Spring Boot core, stores interaction and analytics data in PostgreSQL, and designs simple but extensible REST APIs without complex auth for the MVP stage.",
        stack: "Java, Spring Boot, PostgreSQL, REST API, Docker, Redis, Billing Systems."
      },
      {
        title: "AI Engineer & Agent Architect - Mikhail Bukharov",
        text: "Responsible for the on-prem AI core: selecting and deploying Llama 2, designing RAG pipelines on top of MiniLM/LaBSE, and configuring deterministic, guardrailed LLM behaviour for banking use cases. Designs the full voice pipeline ASR -> Orchestrator -> RAG -> LLM -> TTS and ensures the assistant stays predictable and compliant.",
        stack: "Llama 2, llama.cpp, vLLM, RAG (MiniLM, LaBSE, Qdrant/pgvector), Vosk, Silero TTS, Python, FastAPI, Docker, Kubernetes."
      },
      {
        title: "Frontend Engineer - Yusuf Abrorov",
        text: "Frontend developer responsible for the assistant UI and demo analytics dashboard, using React and Tailwind. Previously worked on marketplace frontends and operational dashboards for billing and transactional systems.",
        stack: "React, Next.js, TypeScript, Tailwind CSS, Axios, Zustand, Figma."
      }
    ],

    whySection: "3. Why our team can deliver",
    whyIntro: "Why we can turn the AI assistant into a production-ready solution for Uzbekistan.",
    why: [
      {
        title: "Real fintech and billing background",
        text: "We have practical experience with marketplaces and billing platforms, where reliability and business-critical flows matter. This helps us design an AI kiosk that can realistically be integrated into a bank's IT landscape after the hackathon."
      },
      {
        title: "Strong focus on the Uzbekistan market",
        text: "We explicitly design for RU/UZ speech, local customer journeys and branch operations in Uzbekistan. This is not a generic global idea: it is tailored to the region AI500 is about."
      },
      {
        title: "Production-oriented architecture, even in MVP",
        text: "Although we build a hackathon MVP, we structure it into clear services (AI, backend, frontend), store data for future analytics and keep the architecture friendly for on-prem deployment in a real bank."
      }
    ],

    roadmapSection: "4. Roadmap: from idea to launch",
    roadmapIntro: "Path from idea to launch - what we deliver at the hackathon and afterwards.",
    roadmap: [
      {
        stage: "Idea",
        text: [
          "Desk research of typical banking services and in-branch flows in Uzbekistan.",
          "UX review of existing self-service terminals and public screenshots.",
          "Defining a minimal set of intents and services sufficient for a strong demo."
        ]
      },
      {
        stage: "Prototype",
        text: [
          "Quick voice prototype: ASR -> NLU -> text response.",
          "Small test RAG index based on public and pre-curated content (FAQ, product descriptions).",
          "Assistant UI prototype using React + Tailwind."
        ]
      },
      {
        stage: "MVP (hackathon)",
        text: [
          "End-to-end demo with a mock queue API showing the full flow from voice request to ticket.",
          "RU/UZ ASR support using local models, no internet required.",
          "Simple analytics dashboard on mock data: intents, usage patterns, basic metrics."
        ]
      },
      {
        stage: "Launch-ready (post AI500)",
        text: [
          "Adapting the prototype to real queue APIs and internal bank requirements.",
          "Extending the RAG index with real documents, tariffs and procedures.",
          "Optimizing models and UX based on real logs and feedback."
        ]
      }
    ],

    implSection: "5. How we plan to implement it",
    implIntro: "Technical plan: which services we spin up and how we connect them for the demo.",
    implStagesTitle: "Implementation stages during the hackathon",
    implStages: [
      "Specify user scenarios and define the core set of intents and services for the demo.",
      "Configure the voice pipeline: ASR (Whisper/Vosk) -> NLU (intent classifier) -> response selection.",
      "Deploy the AI service (Python + FastAPI) as a local REST API for text/voice processing.",
      "Build the backend service with Spring Boot and PostgreSQL: mock queue API and data storage.",
      "Create the assistant UI in React + Tailwind, connect it to AI and backend services.",
      "Prepare a lightweight analytics dashboard for judges to see intents and flows."
    ],
    implTechTitle: "Tech stack and AI tools",
    implTech: [
      "ASR: Whisper / Vosk for RU/UZ speech, running locally.",
      "NLU: small transformer-based intent classifier or local LLM.",
      "RAG: PostgreSQL + pgvector indexing FAQ and product descriptions.",
      "Backend: Spring Boot, PostgreSQL, REST API.",
      "AI service: Python, FastAPI, Docker container.",
      "Frontend: React, Tailwind CSS, suitable for kiosk-style screens."
    ],

    footer: "AI Assistant / AI500 Demo / Fully on-premise-friendly architecture."
  }
};

export default content;
