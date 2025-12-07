import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import content from "../content";
import "../styles.css";

export default function Landing({ lang, setLang }) {
  const t = content[lang] || content.ru;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="landing">
      <header className="nav-bar">
        <div className="nav-inner">
          <div className="brand">
            <div className="brand-dot">AI</div>
            <span className="brand-name">AI Assistant</span>
          </div>
          <div className="nav-links-bar">
            <a className="nav-link" href="#problem">{t.navProblem}</a>
            <a className="nav-link" href="#team">{t.navTeam}</a>
            <a className="nav-link" href="#roadmap">{t.navRoadmap}</a>
            <a className="nav-link" href="#implementation">{t.navImplementation}</a>
            <Link className="nav-link" to="/demo">{t.navDemo}</Link>
            <Link className="nav-link" to="/prototype">{t.navPrototype}</Link>
            <Link className="nav-link" to="/auto-demo">Авто‑демо</Link>
            <div className="lang-group">
              {["ru", "uz", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`lang-btn ${lang === l ? "active" : ""}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="hero hero-simple">
        <div className="container hero-simple-inner">
          <div className="hero-left">
            <div className="chip">
              <span className="pill">{t.heroTag}</span>
              <span className="dot"></span>
              <span className="muted tiny">AI assistant / on-prem</span>
            </div>
            <h1 className="hero-title hero-title-apple">{t.heroTitle}</h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="cta-row">
              <Link className="btn main" to="/prototype">Запустить демо терминал</Link>
              <button className="btn ghost" onClick={() => scrollTo("problem")}>{t.ctaMain}</button>
            </div>
            <div className="hero-inline-stats">
              <div>
                <p className="mini-label">{t.metric1Title}</p>
                <p className="metric-value">{t.metric1Value}</p>
              </div>
              <div>
                <p className="mini-label">{t.metric2Title}</p>
                <p className="metric-value green">{t.metric2Value}</p>
              </div>
            </div>
          </div>
          <div className="hero-terminal-card">
            <div className="terminal-header">
              <div>
                <p className="mini-label">{t.termScreen}</p>
                <p className="muted tiny">Филиал / офлайн</p>
              </div>
              <span className="pill-success">
                <span className="dot dot-green"></span> Live
              </span>
            </div>
            <div className="terminal-body">
              <div className="terminal-avatar">AI</div>
              <div className="terminal-text">
                <p className="text-sm">{t.listen}</p>
                <p className="muted tiny">{t.phrases}</p>
              </div>
            </div>
            <div className="terminal-queue">
              <p className="muted tiny">Очередь</p>
              <div className="ticket">
                <p className="ticket-num">A-103</p>
                <p className="muted tiny">Статус: ожидание</p>
              </div>
            </div>
            {/* кнопка чата скрыта по запросу */}
          </div>
        </div>
      </section>

      <ParallaxBreak
        bg="https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=1600"
        kpi={t.parallax1Kpi}
        title={t.parallax1Title}
        sub={t.parallax1Sub}
      />

      <section id="problem" className="section">
        <div className="container section-grid">
          <div className="section-head">
            <h2>{t.problemSection}</h2>
            <p className="muted">{t.problemIntro}</p>
          </div>
          <div className="cards-2">
            <div className="card">
              <h3 className="pink">{t.problemTitle}</h3>
              <ul>
                {t.problemList.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
            <div className="card">
              <h3 className="green">{t.solutionTitle}</h3>
              <ul>
                {t.solutionList.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="section">
        <div className="container section-grid">
          <div className="section-head">
            <h2>{t.teamSection}</h2>
            <p className="muted">{t.teamIntro}</p>
          </div>
          <div className="cards-3">
            {t.team.map((m, i) => (
              <div key={i} className="card">
                <h3>{m.title}</h3>
                <p className="muted tiny">{m.text}</p>
                <p className="muted tiny"><strong>Stack:</strong> {m.stack}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxBreak
        bg="https://images.pexels.com/photos/936722/pexels-photo-936722.jpeg?auto=compress&cs=tinysrgb&w=1600"
        kpi={t.parallax2Kpi}
        title={t.parallax2Title}
        sub={t.parallax2Sub}
      />

      <section id="why-us" className="section">
        <div className="container section-grid">
          <div className="section-head">
            <h2>{t.whySection}</h2>
            <p className="muted">{t.whyIntro}</p>
          </div>
          <div className="cards-3">
            {t.why.map((w, i) => (
              <div key={i} className="card">
                <h3>{w.title}</h3>
                <p className="muted tiny">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="section">
        <div className="container section-grid">
          <div className="section-head">
            <h2>{t.roadmapSection}</h2>
            <p className="muted">{t.roadmapIntro}</p>
          </div>
          <div className="cards-4">
            {t.roadmap.map((r, i) => (
              <div key={i} className="card">
                <p className="mini-label">{r.stage}</p>
                <ul>
                  {r.text.map((x, idx) => <li key={idx}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxBreak
        bg="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1600"
        kpi={t.parallax3Kpi}
        title={t.parallax3Title}
        sub={t.parallax3Sub}
      />

      <section id="implementation" className="section">
        <div className="container section-grid">
          <div className="section-head">
            <h2>{t.implSection}</h2>
            <p className="muted">{t.implIntro}</p>
          </div>
          <div className="cards-2">
            <div className="card">
              <h3>{t.implStagesTitle}</h3>
              <ul>
                {t.implStages.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
            <div className="card">
              <h3>{t.implTechTitle}</h3>
              <ul>
                {t.implTech.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-row">
          <span className="muted tiny">{t.footer}</span>
          <span className="muted tiny">Team: Yusuf Abrorov &amp; Xushnudbek Ravshanov</span>
        </div>
      </footer>

      <LangSwitch lang={lang} setLang={setLang} />
    </div>
  );
}

function LangSwitch({ lang, setLang }) {
  return (
    <div className="lang-switch">
      {["ru", "uz", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`lang-btn ${lang === l ? "active" : ""}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function ParallaxBreak({ bg, kpi, title, sub }) {
  return (
    <section className="parallax-break" style={{ backgroundImage: `linear-gradient(135deg, rgba(15,23,42,0.88), rgba(15,23,42,0.55)), url(${bg})` }}>
      <div className="parallax-overlay">
        <p className="mini-label">{kpi}</p>
        <h3 className="parallax-title">{title}</h3>
        <p className="parallax-sub">{sub}</p>
      </div>
    </section>
  );
}
