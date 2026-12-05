import React, { useMemo, useState } from "react";
import "./App.css";

const initialWorlds = [
  { id: 1, name: "Bosque de las palabras", subtitle: "Descubre el poder de las palabras", icon: "🌳", color: "forest", skill: "Vocabulario y comprensión literal", levels: ["La mochila perdida", "El colibrí viajero", "Palabras escondidas", "El gran desafío"] },
  { id: 2, name: "Océano de historias", subtitle: "Sumérgete en nuevas aventuras", icon: "🐳", color: "ocean", skill: "Personajes, hechos e ideas", levels: ["La perla azul", "El mensaje del mar", "Una isla misteriosa", "Reto del océano"] },
  { id: 3, name: "Montañas del misterio", subtitle: "Aprende a leer entre líneas", icon: "🏔️", color: "mountain", skill: "Inferencias y deducción", levels: ["La huella extraña", "El mapa secreto", "Una pista inesperada", "Cumbre lectora"] },
  { id: 4, name: "Galaxia del conocimiento", subtitle: "Explora, interpreta y analiza", icon: "🪐", color: "galaxy", skill: "Interpretación y análisis", levels: ["Señales del espacio", "El planeta olvidado", "Código estelar", "Misión galáctica"] },
  { id: 5, name: "Reino de los lectores", subtitle: "Demuestra todo lo que aprendiste", icon: "🏰", color: "kingdom", skill: "Comprensión crítica", levels: ["La decisión del rey", "Dos puntos de vista", "El juicio de las ideas", "Maestro lector"] }
];

const challenges = [
  {
    title: "El colibrí y la lluvia",
    category: "Cuento · Comprensión literal",
    text: "En un bosque vivía un pequeño colibrí. Durante una larga sequía, las flores comenzaron a marchitarse. El colibrí buscó agua y llevó pequeñas gotas hasta las plantas. Otros animales se burlaron, pero al verlo trabajar decidieron ayudar. Juntos consiguieron que el bosque recuperara su vida.",
    questions: [
      { q: "¿Qué problema afectaba al bosque?", a: ["Una tormenta", "Una sequía", "Un incendio"], correct: 1, why: "El texto señala que la falta de lluvia estaba marchitando las flores." },
      { q: "¿Qué hizo el colibrí?", a: ["Buscó agua para las plantas", "Abandonó el bosque", "Se escondió de los animales"], correct: 0, why: "El colibrí llevó gotas de agua hasta las plantas." },
      { q: "¿Qué enseñanza deja el relato?", a: ["No escuchar a nadie", "Trabajar siempre solo", "Una pequeña acción puede motivar a otros"], correct: 2, why: "El ejemplo del colibrí animó a los demás animales a colaborar." }
    ]
  },
  {
    title: "La semilla impaciente",
    category: "Relato · Inferencias",
    text: "Una semilla quería convertirse rápidamente en un árbol. Cada día preguntaba cuándo crecería. El sol le explicó que necesitaba agua, luz y tiempo. Pasaron los días: primero apareció una raíz, luego un tallo y finalmente unas hojas. La semilla comprendió que los cambios importantes requieren paciencia y cuidado.",
    questions: [
      { q: "¿Qué necesitaba la semilla para crecer?", a: ["Agua, luz y tiempo", "Viento y piedras", "Juguetes"], correct: 0, why: "El sol le explicó que necesitaba agua, luz y tiempo." },
      { q: "¿Por qué la semilla debía tener paciencia?", a: ["Porque no quería crecer", "Porque crecer es un proceso gradual", "Porque no había tierra"], correct: 1, why: "El crecimiento ocurrió por etapas, no de manera inmediata." },
      { q: "¿Qué idea se puede inferir del relato?", a: ["El esfuerzo constante permite avanzar", "Todo sucede sin cuidado", "Es mejor abandonar las metas"], correct: 0, why: "La semilla avanzó poco a poco gracias a las condiciones adecuadas." }
    ]
  }
];

const defaultProgress = { xp: 120, gems: 35, hearts: 5, streak: 4, completed: [], unlocked: 1 };

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("readhero_game_progress"));
    return saved ? { ...defaultProgress, ...saved } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

function App() {
  const [progress, setProgress] = useState(readProgress);
  const [activeTab, setActiveTab] = useState("aventura");
  const [activeWorld, setActiveWorld] = useState(1);
  const [challenge, setChallenge] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [answersCorrect, setAnswersCorrect] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [studentName, setStudentName] = useState(() => localStorage.getItem("readhero_name") || "Alex");
  const [nameDraft, setNameDraft] = useState(studentName);

  const currentQuestion = challenge?.questions[questionIndex];
  const completedCount = progress.completed.length;

  function updateProgress(next) {
    setProgress(next);
    localStorage.setItem("readhero_game_progress", JSON.stringify(next));
  }

  function startChallenge(item) {
    setChallenge(item);
    setQuestionIndex(0);
    setSelected(null);
    setFeedback(null);
    setAnswersCorrect(0);
  }

  function checkAnswer() {
    if (selected === null || !currentQuestion) return;
    const correct = selected === currentQuestion.correct;
    setFeedback({ correct, explanation: currentQuestion.why });
    if (correct) setAnswersCorrect(value => value + 1);
    else updateProgress({ ...progress, hearts: Math.max(0, progress.hearts - 1) });
  }

  function nextQuestion() {
    if (questionIndex < challenge.questions.length - 1) {
      setQuestionIndex(value => value + 1);
      setSelected(null);
      setFeedback(null);
      return;
    }
    const earned = answersCorrect * 10 + (feedback?.correct ? 10 : 0);
    const isNew = !progress.completed.includes(challenge.title);
    updateProgress({
      ...progress,
      xp: progress.xp + (isNew ? earned + 15 : 0),
      gems: progress.gems + (isNew ? Math.max(1, answersCorrect) : 0),
      completed: isNew ? [...progress.completed, challenge.title] : progress.completed,
      unlocked: Math.min(5, Math.max(progress.unlocked, activeWorld + 1))
    });
    setChallenge(null);
    setActiveTab("aventura");
  }

  function saveName() {
    const clean = nameDraft.trim() || "Lector";
    setStudentName(clean);
    localStorage.setItem("readhero_name", clean);
    setShowProfile(false);
  }

  const pathNodes = useMemo(() => [0, 1, 2, 3, 4, 5, 6], []);

  if (challenge) {
    const percent = ((questionIndex + (feedback ? 1 : 0)) / challenge.questions.length) * 100;
    return (
      <div className="quiz-screen">
        <div className="quiz-top">
          <button className="icon-button" onClick={() => setChallenge(null)} aria-label="Salir">✕</button>
          <div className="quiz-progress"><div style={{ width: `${percent}%` }} /></div>
          <span className="heart-count">❤️ {progress.hearts}</span>
        </div>
        <main className="quiz-content">
          <div className="quiz-kicker">DESAFÍO DE LECTURA</div>
          <h1>{challenge.title}</h1>
          <p className="quiz-category">{challenge.category}</p>
          <div className="reading-card"><span className="book-icon">📖</span><p>{challenge.text}</p></div>
          <div className="question-count">PREGUNTA {questionIndex + 1} DE {challenge.questions.length}</div>
          <h2>{currentQuestion.q}</h2>
          <div className="answer-list">
            {currentQuestion.a.map((answer, index) => (
              <button key={answer} disabled={!!feedback} className={`answer-option ${selected === index ? "selected" : ""} ${feedback && index === currentQuestion.correct ? "right" : ""} ${feedback && selected === index && !feedback.correct ? "wrong" : ""}`} onClick={() => setSelected(index)}>
                <span className="answer-letter">{String.fromCharCode(65 + index)}</span>{answer}
              </button>
            ))}
          </div>
          {feedback && <div className={`feedback-box ${feedback.correct ? "success" : "error"}`}><strong>{feedback.correct ? "¡Muy bien! +10 XP" : "¡Sigue intentando!"}</strong><p>{feedback.explanation}</p></div>}
          <button className="primary-button quiz-action" disabled={selected === null && !feedback} onClick={feedback ? nextQuestion : checkAnswer}>{feedback ? (questionIndex === challenge.questions.length - 1 ? "Terminar desafío" : "Continuar") : "Comprobar respuesta"}</button>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">R</div><span>Read<span>Hero</span></span></div>
        <div className="side-label">MENÚ</div>
        <button className={`nav-item ${activeTab === "aventura" ? "active" : ""}`} onClick={() => setActiveTab("aventura")}><span>🗺️</span> Mi aventura</button>
        <button className={`nav-item ${activeTab === "misiones" ? "active" : ""}`} onClick={() => setActiveTab("misiones")}><span>🎯</span> Mis misiones</button>
        <button className={`nav-item ${activeTab === "clasificacion" ? "active" : ""}`} onClick={() => setActiveTab("clasificacion")}><span>🏆</span> Clasificación</button>
        <button className={`nav-item ${activeTab === "coleccion" ? "active" : ""}`} onClick={() => setActiveTab("coleccion")}><span>🎒</span> Mi colección</button>
        <div className="sidebar-bottom">
          <div className="help-card"><span>🦉</span><strong>¡Tú puedes!</strong><p>Un capítulo más cada día te acerca a tu meta.</p></div>
          <button className="profile-mini" onClick={() => setShowProfile(true)}><div className="avatar">🧑🏻‍🚀</div><div><strong>{studentName}</strong><small>Explorador lector</small></div><span>⚙️</span></button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="mobile-brand">📚 ReadHero</div>
          <div className="topbar-right">
            <div className="stat-pill streak">🔥 <strong>{progress.streak}</strong><small>racha</small></div>
            <div className="stat-pill gems">💎 <strong>{progress.gems}</strong></div>
            <div className="stat-pill hearts">❤️ <strong>{progress.hearts}</strong></div>
            <button className="top-avatar" onClick={() => setShowProfile(true)}>🧑🏻‍🚀</button>
          </div>
        </header>

        <main className="content">
          {activeTab === "aventura" && <>
            <section className="welcome-row">
              <div><div className="eyebrow">TU CAMINO LECTOR COMIENZA AQUÍ</div><h1>¡Hola, {studentName}! <span className="wave">👋</span></h1><p>Hoy es un buen día para descubrir una nueva historia.</p></div>
              <div className="hero-mascot"><div className="mascot-glow" /><span>🦉</span><i>✦</i></div>
            </section>
            <section className="progress-strip">
              <div><span className="strip-icon">⚡</span><div><small>EXPERIENCIA</small><strong>{progress.xp} XP</strong></div></div>
              <div className="xp-track"><div style={{ width: `${progress.xp % 200 / 2}%` }} /></div>
              <span className="level-label">Nivel {Math.floor(progress.xp / 200) + 1}</span>
            </section>
            <section className="section-heading"><div><span className="eyebrow">EXPLORA Y APRENDE</span><h2>Tu mapa de aventuras</h2><p>Completa los desafíos para desbloquear nuevos mundos.</p></div><span className="map-sticker">🧭</span></section>
            <div className="world-tabs">
              {initialWorlds.map(world => <button key={world.id} className={`world-tab ${activeWorld === world.id ? "chosen" : ""}`} onClick={() => setActiveWorld(world.id)}>{world.icon} <span>Mundo {world.id}</span></button>)}
            </div>
            {initialWorlds.filter(world => world.id === activeWorld).map(world => (
              <section key={world.id} className={`world-panel ${world.color}`}>
                <div className="world-intro"><div><span className="world-tag">MUNDO {world.id}</span><h3>{world.name}</h3><p>{world.subtitle}</p><small>Habilidad: {world.skill}</small></div><div className="world-art">{world.icon}</div></div>
                <div className="adventure-path">
                  {pathNodes.map((node, index) => {
                    const unlocked = node === 0 || node <= progress.unlocked || activeWorld < progress.unlocked;
                    const done = progress.completed.length > index;
                    const challengeItem = challenges[index % challenges.length];
                    return <React.Fragment key={node}>
                      <button className={`path-node ${index % 2 ? "offset" : ""} ${done ? "done" : ""} ${!unlocked ? "locked" : ""}`} disabled={!unlocked} onClick={() => startChallenge(challengeItem)}>
                        <span className="node-symbol">{!unlocked ? "🔒" : done ? "✓" : index === 6 ? "🏆" : index % 3 === 0 ? "📖" : index % 3 === 1 ? "⭐" : "🎯"}</span>
                        <small>{index === 6 ? "Gran reto" : `Nivel ${index + 1}`}</small>
                      </button>
                      {index < pathNodes.length - 1 && <div className={`path-connector ${index % 2 ? "connector-up" : ""}`} />}
                    </React.Fragment>;
                  })}
                </div>
                <div className="world-footer"><span>✨ Cada desafío te da experiencia y gemas.</span><span>{completedCount} desafíos completados</span></div>
              </section>
            ))}
            <section className="daily-card"><div className="daily-icon">🎯</div><div className="daily-copy"><span className="eyebrow">MISIÓN DEL DÍA</span><h3>Lee una historia y responde 3 preguntas</h3><p>Completa una actividad para ganar una recompensa extra.</p><div className="mission-progress"><span style={{ width: `${Math.min(100, completedCount * 25)}%` }} /></div></div><strong className="daily-reward">+30 XP</strong></section>
          </>}

          {activeTab === "misiones" && <section className="simple-page"><span className="eyebrow">TUS OBJETIVOS</span><h1>Misiones de lectura 🎯</h1><p>Pequeños retos para avanzar todos los días.</p><div className="mission-list"><article><span>📖</span><div><strong>Explorador de historias</strong><p>Completa una lectura.</p></div><b>{completedCount > 0 ? "Completada ✓" : "0/1"}</b></article><article><span>🧠</span><div><strong>Mente curiosa</strong><p>Responde correctamente dos preguntas.</p></div><b>{progress.xp >= 20 ? "En progreso" : "0/2"}</b></article><article><span>🔥</span><div><strong>Constancia lectora</strong><p>Mantén tu racha de lectura.</p></div><b>{progress.streak} días</b></article></div></section>}

          {activeTab === "clasificacion" && <section className="simple-page"><span className="eyebrow">COMPITE CON RESPETO</span><h1>Clasificación 🏆</h1><p>Tu avance personal también es una victoria.</p><div className="leaderboard"><div><b>1</b><span>🥇</span><strong>Valentina</strong><small>820 XP</small></div><div className="you"><b>2</b><span>🧑🏻‍🚀</span><strong>{studentName} (tú)</strong><small>{progress.xp} XP</small></div><div><b>3</b><span>🥉</span><strong>Mateo</strong><small>610 XP</small></div><p className="demo-note">Clasificación de ejemplo. El ranking real se habilitará al conectar Supabase y las aulas.</p></div></section>}

          {activeTab === "coleccion" && <section className="simple-page"><span className="eyebrow">TUS LOGROS</span><h1>Mi colección 🎒</h1><p>Insignias que ganas al superar desafíos.</p><div className="badge-grid"><div className={completedCount >= 1 ? "earned" : ""}>📚<strong>Primer capítulo</strong><small>Completa una lectura</small></div><div className={progress.xp >= 100 ? "earned" : ""}>⚡<strong>Chispa lectora</strong><small>Consigue 100 XP</small></div><div className={progress.streak >= 3 ? "earned" : ""}>🔥<strong>Constante</strong><small>Lee 3 días seguidos</small></div><div>🧠<strong>Mente brillante</strong><small>Supera 10 desafíos</small></div></div></section>}
        </main>
      </div>

      {showProfile && <div className="modal-backdrop" onClick={() => setShowProfile(false)}><section className="profile-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowProfile(false)}>✕</button><div className="big-avatar">🧑🏻‍🚀</div><h2>Tu perfil lector</h2><label>Nombre del explorador</label><input value={nameDraft} onChange={e => setNameDraft(e.target.value)} /><div className="profile-stats"><span>⚡ {progress.xp} XP</span><span>💎 {progress.gems} gemas</span><span>🔥 {progress.streak} días</span></div><button className="primary-button" onClick={saveName}>Guardar cambios</button><button className="reset-button" onClick={() => { updateProgress(defaultProgress); setShowProfile(false); }}>Reiniciar progreso de demostración</button></section></div>}
    </div>
  );
}

export default App;
