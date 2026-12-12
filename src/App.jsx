import React, { useEffect, useMemo, useState } from "react";
import { supabase, hasSupabase, usernameEmail } from "./lib/supabase.js";
import "./App.css";
import Library from "./Library.jsx";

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


// Relatos originales para secundaria: mayor extensión, vocabulario y análisis.
const secondaryChallenges = [
  {
    title: "La última señal", category: "Relato · Inferencia y análisis",
    text: "Cuando el viejo faro dejó de emitir su señal, los barcos comenzaron a evitar aquella costa. Marina, aprendiz del último farero, encontró una libreta con anotaciones incompletas. Cada página mencionaba la misma hora: 21:17. Durante tres noches observó el horizonte y descubrió que, justo a esa hora, una luz breve aparecía entre los acantilados. No era una señal del faro, sino el reflejo de una ventana en una estación meteorológica abandonada. Al revisar el lugar, encontró equipos dañados y un registro de fallas que nadie había comunicado. Marina comprendió que el misterio no estaba en una luz inexplicable, sino en una información que había dejado de circular.",
    questions: [
      { q: "¿Qué permitió a Marina resolver el misterio?", a: ["Ignorar la libreta", "Relacionar las anotaciones con sus observaciones", "Esperar a que regresara el farero"], correct: 1, why: "Marina contrastó las horas anotadas con lo que observó durante varias noches." },
      { q: "¿Qué se puede inferir sobre el problema del faro?", a: ["Una falla técnica no fue comunicada oportunamente", "Los barcos dejaron de navegar por falta de interés", "La luz era una señal enviada por los barcos"], correct: 0, why: "El registro de fallas existía, pero nadie había comunicado la información." },
      { q: "¿Cuál es la idea central del relato?", a: ["Los misterios nunca tienen explicación", "La observación y la búsqueda de información permiten comprender un problema", "Es mejor evitar los lugares abandonados"], correct: 1, why: "La protagonista resuelve el caso al observar, comparar evidencias y revisar registros." }
    ]
  },
  {
    title: "El precio del silencio", category: "Relato · Comprensión crítica",
    text: "En el consejo estudiantil se discutía cómo reducir los residuos del colegio. La propuesta más popular consistía en instalar más tachos, aunque nadie había preguntado por qué tantos envoltorios terminaban en el patio. Diego pidió revisar los hábitos durante una semana. El registro mostró que la mayoría de residuos provenía de productos que se vendían en envases individuales. Algunos compañeros consideraron que investigar era perder tiempo; otros aceptaron revisar alternativas con el quiosco. La solución no fue inmediata, pero el diálogo permitió acordar envases reutilizables y una campaña informativa. Diego anotó en su cuaderno que una decisión compartida puede tardar más, aunque suele responder mejor al problema real.",
    questions: [
      { q: "¿Por qué la propuesta inicial podía ser insuficiente?", a: ["Porque no atendía la causa principal de los residuos", "Porque los estudiantes no querían tachos", "Porque el colegio no tenía patio"], correct: 0, why: "Instalar tachos no modificaba el consumo de productos con envases individuales." },
      { q: "¿Qué actitud demuestra Diego?", a: ["Rechaza escuchar otras opiniones", "Busca evidencias antes de proponer una solución", "Prefiere evitar responsabilidades"], correct: 1, why: "Primero observó y registró los residuos para comprender su origen." },
      { q: "¿Con qué afirmación estaría más de acuerdo el texto?", a: ["Las soluciones rápidas siempre son las mejores", "Investigar las causas ayuda a tomar decisiones colectivas", "Los problemas escolares deben resolverse individualmente"], correct: 1, why: "El relato destaca la investigación y el diálogo para llegar a una solución pertinente." }
    ]
  }
];

const defaultProgress = { xp: 0, gems: 0, hearts: 5, streak: 0, completed: [], unlocked: 1 };


function StudentApp({ profile, onSignOut, onProfileChange }) {
  const [progress, setProgress] = useState(defaultProgress);
  const [activeTab, setActiveTab] = useState("aventura");
  const [activeWorld, setActiveWorld] = useState(1);
  const [challenge, setChallenge] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [answersCorrect, setAnswersCorrect] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [studentName, setStudentName] = useState(profile.full_name || profile.username || "Explorador");
  const [nameDraft, setNameDraft] = useState(studentName);
  const [missionStats, setMissionStats] = useState({ loading: true, correctAnswers: 0, storiesStarted: 0 });

  useEffect(() => {
    let alive = true;
    async function loadStudentData() {
      const { data } = await supabase.from("student_progress").select("xp,gems,hearts,streak,completed,unlocked").eq("user_id", profile.id).maybeSingle();
      if (alive && data) setProgress({ ...defaultProgress, ...data });
      await supabase.rpc("touch_my_readhero_profile");
    }
    loadStudentData();
    return () => { alive = false; };
  }, [profile.id]);

  useEffect(() => {
    let alive = true;
    async function loadMissionStats() {
      setMissionStats(current => ({ ...current, loading: true }));
      const [quizResult, storyResult] = await Promise.all([
        supabase.from("student_quiz_progress").select("score,is_checked").eq("user_id", profile.id).eq("is_checked", true),
        supabase.from("student_story_progress").select("story_slug,completed_chapters").eq("user_id", profile.id)
      ]);
      if (!alive) return;
      if (quizResult.error) console.error("No se pudieron cargar las respuestas para las misiones:", quizResult.error.message);
      if (storyResult.error) console.error("No se pudieron cargar las lecturas para las misiones:", storyResult.error.message);
      const correctAnswers = (quizResult.data || []).reduce((total, row) => total + (Number(row.score) || 0), 0);
      const storiesStarted = new Set((storyResult.data || []).filter(row => (row.completed_chapters || []).length > 0).map(row => row.story_slug)).size;
      setMissionStats({ loading: false, correctAnswers, storiesStarted });
    }
    loadMissionStats();
    return () => { alive = false; };
  }, [profile.id, progress.xp, activeTab]);

  const currentQuestion = challenge?.questions[questionIndex];
  const completedCount = progress.completed.length;
  const levelChallenges = profile.education_level === "secondary" ? secondaryChallenges : challenges;

  function updateProgress(next) {
    setProgress(next);
    localStorage.setItem("readhero_game_progress", JSON.stringify(next));
    supabase.from("student_progress").upsert({ user_id: profile.id, ...next, updated_at: new Date().toISOString() }, { onConflict: "user_id" }).then(({ error }) => { if (error) console.error("No se pudo guardar el progreso:", error.message); });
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
    supabase.from("profiles").update({ full_name: clean }).eq("id", profile.id).then(({ error }) => { if (error) console.error(error.message); });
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
        <button className={`nav-item ${activeTab === "biblioteca" ? "active" : ""}`} onClick={() => setActiveTab("biblioteca")}><span>📚</span> Biblioteca</button>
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
          {activeTab === "biblioteca" && <Library profile={profile} onProfileChange={onProfileChange} onEarn={(amount) => updateProgress({ ...progress, xp: progress.xp + amount })} />}
          {activeTab === "aventura" && <>
            <section className="welcome-row">
              <div><div className="eyebrow">TU CAMINO LECTOR COMIENZA AQUÍ</div><h1>¡Hola, {studentName}! <span className="wave">👋</span></h1><p>{profile.education_level === "secondary" ? "Secundaria" : "Primaria"} · {profile.school_grade ? (profile.education_level === "secondary" ? `${profile.school_grade}.º año` : `${profile.school_grade}.º grado`) : "Nivel lector"}. Hoy es un buen día para descubrir una nueva historia.</p></div>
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
                    const challengeItem = levelChallenges[index % levelChallenges.length];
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
            <section className="daily-card"><div className="daily-icon">🎯</div><div className="daily-copy"><span className="eyebrow">OBJETIVO DE LECTURA</span><h3>Lee una historia y responde sus preguntas</h3><p>Completa una actividad para avanzar en tu recorrido lector.</p><div className="mission-progress"><span style={{ width: `${Math.min(100, missionStats.storiesStarted * 25)}%` }} /></div></div><strong className="daily-reward">{missionStats.loading ? "…" : `${missionStats.storiesStarted} leídas`}</strong></section>
          </>}

          {activeTab === "misiones" && <section className="simple-page"><span className="eyebrow">TUS OBJETIVOS</span><h1>Misiones de lectura 🎯</h1><p>Pequeños retos para avanzar todos los días.</p><div className="mission-list"><article><span>📖</span><div><strong>Explorador de historias</strong><p>Inicia y completa al menos un capítulo de una historia.</p></div><b>{missionStats.loading ? "Cargando…" : missionStats.storiesStarted >= 1 ? "Completada ✓" : "0/1"}</b></article><article><span>🧠</span><div><strong>Mente curiosa</strong><p>Acumula dos respuestas correctas en tus cuestionarios.</p></div><b>{missionStats.loading ? "Cargando…" : missionStats.correctAnswers >= 2 ? "Completada ✓" : `${missionStats.correctAnswers}/2`}</b></article><article><span>🔥</span><div><strong>Constancia lectora</strong><p>Racha registrada en tu perfil.</p></div><b>{progress.streak} días</b></article></div></section>}

          {activeTab === "clasificacion" && <section className="simple-page"><span className="eyebrow">COMPITE CON RESPETO</span><h1>Clasificación 🏆</h1><p>Tu avance personal también es una victoria.</p><div className="leaderboard"><div><b>1</b><span>🥇</span><strong>Valentina</strong><small>820 XP</small></div><div className="you"><b>2</b><span>🧑🏻‍🚀</span><strong>{studentName} (tú)</strong><small>{progress.xp} XP</small></div><div><b>3</b><span>🥉</span><strong>Mateo</strong><small>610 XP</small></div><p className="demo-note">Clasificación de ejemplo. El ranking real se habilitará al conectar Supabase y las aulas.</p></div></section>}

          {activeTab === "coleccion" && <section className="simple-page"><span className="eyebrow">TUS LOGROS</span><h1>Mi colección 🎒</h1><p>Insignias que ganas al superar desafíos.</p><div className="badge-grid"><div className={completedCount >= 1 ? "earned" : ""}>📚<strong>Primer capítulo</strong><small>Completa una lectura</small></div><div className={progress.xp >= 100 ? "earned" : ""}>⚡<strong>Chispa lectora</strong><small>Consigue 100 XP</small></div><div className={progress.streak >= 3 ? "earned" : ""}>🔥<strong>Constante</strong><small>Lee 3 días seguidos</small></div><div className={completedCount >= 10 ? "earned" : ""}>🧠<strong>Mente brillante</strong><small>Supera 10 desafíos</small></div></div></section>}
        </main>
      </div>

      {showProfile && <div className="modal-backdrop" onClick={() => setShowProfile(false)}><section className="profile-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowProfile(false)}>✕</button><div className="big-avatar">🧑🏻‍🚀</div><h2>Tu perfil lector</h2><label>Nombre del explorador</label><input value={nameDraft} onChange={e => setNameDraft(e.target.value)} /><div className="profile-stats"><span>⚡ {progress.xp} XP</span><span>💎 {progress.gems} gemas</span><span>🔥 {progress.streak} días</span></div><button className="primary-button" onClick={saveName}>Guardar cambios</button><button className="reset-button" onClick={onSignOut}>Cerrar sesión</button></section></div>}
    </div>
  );
}

function AuthScreen() {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [educationLevel, setEducationLevel] = useState("primary");
  const [schoolGrade, setSchoolGrade] = useState("1");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault(); setMessage("");
    const cleanUsername = username.trim().toLowerCase();
    if (!/^[a-z0-9._-]{4,24}$/.test(cleanUsername)) return setMessage("El usuario debe tener entre 4 y 24 caracteres: letras, números, punto, guion o guion bajo.");
    if (password.length < 8) return setMessage("La contraseña debe tener al menos 8 caracteres.");
    if (mode === "register" && password !== confirmPassword) return setMessage("Las contraseñas no coinciden.");
    if (mode === "register" && fullName.trim().length < 3) return setMessage("Escribe tus nombres y apellidos.");
    if (mode === "register" && !["primary", "secondary"].includes(educationLevel)) return setMessage("Selecciona tu nivel educativo.");
    if (mode === "register" && !(Number(schoolGrade) >= 1 && Number(schoolGrade) <= (educationLevel === "primary" ? 6 : 5))) return setMessage("Selecciona un grado o año válido.");
    setBusy(true);
    try {
      const email = usernameEmail(cleanUsername);
      if (mode === "register") {
        // El alta se realiza en una Edge Function con privilegios del servidor.
        // Nunca se expone la service_role en el navegador.
        const { data: registration, error: registrationError } = await supabase.functions.invoke("register-student", {
          body: { full_name: fullName.trim(), username: cleanUsername, password, education_level: educationLevel, school_grade: Number(schoolGrade) }
        });
        if (registrationError) throw registrationError;
        if (registration?.error) throw new Error(registration.error);
      }
      // Tanto estudiantes nuevos como existentes inician sesión con su usuario.
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
    } catch (error) { setMessage(error.message || "No se pudo completar la operación."); }
    finally { setBusy(false); }
  }

  return <div className="login-page"><form className="login-card" onSubmit={submit}>
    <div className="brand centered"><div className="brand-mark">R</div><span>Read<span>Hero</span></span></div>
    <div className="login-art">🦉📚</div>
    <h1>{mode === "register" ? "¡Crea tu cuenta lectora!" : "¡Tu aventura te espera!"}</h1>
    <p>{mode === "register" ? "Regístrate sin correo electrónico y guarda tus aventuras." : "Ingresa con tu nombre de usuario y contraseña."}</p>
    {mode === "register" && <><label>Nombres y apellidos</label><input value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" required maxLength={80} placeholder="Ej. Ana María Pérez" /></>}
    <label>Nombre de usuario</label><input value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required maxLength={24} placeholder="Ej. anamaria24" />
    <label>Contraseña</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={8} placeholder="Mínimo 8 caracteres" />
    {mode === "register" && <><label>Repetir contraseña</label><input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="new-password" required placeholder="Escribe nuevamente tu contraseña" />
      <label>¿A qué nivel educativo perteneces?</label><select value={educationLevel} onChange={e => { setEducationLevel(e.target.value); setSchoolGrade("1"); }} required><option value="primary">Primaria</option><option value="secondary">Secundaria</option></select>
      <label>{educationLevel === "primary" ? "¿Qué grado cursas?" : "¿Qué año cursas?"}</label><select value={schoolGrade} onChange={e => setSchoolGrade(e.target.value)} required>{Array.from({ length: educationLevel === "primary" ? 6 : 5 }, (_, i) => <option key={i + 1} value={String(i + 1)}>{i + 1}° {educationLevel === "primary" ? "grado" : "año"}</option>)}</select>
    </>}
    {message && <p className="auth-message" role="status">{message}</p>}
    <button className="primary full" disabled={busy}>{busy ? "Un momento…" : mode === "register" ? "Crear mi cuenta" : "Ingresar a ReadHero"}</button>
    <button type="button" className="auth-switch" onClick={() => { setMode(mode === "register" ? "login" : "register"); setMessage(""); }}>{mode === "register" ? "Ya tengo una cuenta · Iniciar sesión" : "¿Eres nuevo? · Crear cuenta"}</button>
    <small className="demo-note">No necesitas correo electrónico. Usa siempre el mismo usuario y contraseña para recuperar tu progreso.</small>
  </form></div>;
}

function TeacherDashboard({ profile, onSignOut }) {
  const [students, setStudents] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    async function load() {
      const [people, scores, readings] = await Promise.all([
        supabase.from("profiles").select("id,full_name,username,education_level,school_grade,reader_mode,last_seen_at,created_at").eq("role", "student").order("created_at", { ascending: false }),
        supabase.from("student_progress").select("user_id,xp,gems,completed,updated_at"),
        supabase.from("student_story_progress").select("user_id,story_slug,completed_chapters,updated_at")
      ]);
      if (people.error) setError(people.error.message);
      else setStudents(people.data || []);
      if (!scores.error) setProgress(scores.data || []);
      if (!readings.error) setReadingProgress(readings.data || []);
      setLoading(false);
    }
    load();
  }, []);
  const active = students.filter(s => s.last_seen_at && Date.now() - new Date(s.last_seen_at).getTime() < 7 * 86400000).length;
  return <div className="teacher-page"><header><div className="brand"><div className="brand-mark">R</div><span>Read<span>Hero</span></span></div><div><b>Panel docente</b><small>{profile.full_name || profile.username}</small></div><button className="primary" onClick={onSignOut}>Cerrar sesión</button></header>
    <main><span className="eyebrow">SEGUIMIENTO DE LECTURA</span><h1>Panel de seguimiento</h1><p>Consulta la participación y el avance de tus estudiantes.</p>
      <div className="teacher-stats"><article><strong>{students.length}</strong><span>Estudiantes registrados</span></article><article><strong>{active}</strong><span>Activos en los últimos 7 días</span></article><article><strong>{progress.reduce((n,p) => n + (p.completed?.length || 0), 0)}</strong><span>Desafíos completados</span></article><article><strong>{readingProgress.reduce((n,p) => n + (p.completed_chapters?.length || 0), 0)}</strong><span>Capítulos completados</span></article></div>
      <section className="teacher-table"><h2>Estudiantes</h2>{loading ? <p>Cargando información…</p> : error ? <p>{error}</p> : students.length === 0 ? <p>Aún no hay estudiantes registrados.</p> : <div className="table-scroll"><table><thead><tr><th>Estudiante</th><th>Usuario</th><th>Nivel</th><th>Grado/año</th><th>XP</th><th>Desafíos</th><th>Capítulos</th><th>Modalidad</th><th>Último acceso</th></tr></thead><tbody>{students.map(s => { const p = progress.find(x => x.user_id === s.id); return <tr key={s.id}><td>{s.full_name}</td><td>{s.username}</td><td>{s.education_level === "primary" ? "Primaria" : s.education_level === "secondary" ? "Secundaria" : "Sin definir"}</td><td>{s.school_grade ? `${s.school_grade}°` : "—"}</td><td>{p?.xp || 0}</td><td>{p?.completed?.length || 0}</td><td>{readingProgress.filter(r=>r.user_id===s.id).reduce((n,r)=>n+(r.completed_chapters?.length||0),0)}</td><td>{s.reader_mode==="free"?"Lector libre":s.education_level==="primary"?"Primaria":"Secundaria"}</td><td>{s.last_seen_at ? new Date(s.last_seen_at).toLocaleString() : "Sin actividad"}</td></tr>; })}</tbody></table></div>}</section>
    </main></div>;
}

export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileError, setProfileError] = useState("");
  useEffect(() => {
    if (!hasSupabase) { setLoading(false); return; }
    let alive = true;
    async function syncSession(nextSession) {
      if (!alive) return;
      setSession(nextSession);
      if (!nextSession) { setProfile(null); setLoading(false); return; }
      const { data, error } = await supabase.from("profiles").select("id,full_name,username,role,education_level,school_grade").eq("id", nextSession.user.id).single();
      if (!alive) return;
      if (error) { setProfileError("No se encontró el perfil. Verifica que hayas ejecutado el SQL de configuración en Supabase."); setProfile(null); }
      else { setProfileError(""); setProfile(data); }
      setLoading(false);
    }
    supabase.auth.getSession().then(({ data }) => syncSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => { Promise.resolve().then(() => syncSession(nextSession)); });
    return () => { alive = false; listener.subscription.unsubscribe(); };
  }, []);
  async function signOut() { await supabase.auth.signOut(); setProfile(null); setSession(null); }
  if (!hasSupabase) return <div className="login-page"><div className="login-card"><h1>Falta conectar Supabase</h1><p>Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en las variables de entorno de Render.</p></div></div>;
  if (loading) return <div className="login-page"><div className="login-card"><h1>ReadHero</h1><p>Preparando tu aventura…</p></div></div>;
  if (!session) return <AuthScreen />;
  if (profileError) return <div className="login-page"><div className="login-card"><h1>Configuración pendiente</h1><p>{profileError}</p><button className="primary full" onClick={signOut}>Volver</button></div></div>;
  if (!profile) return null;
  return profile.role === "teacher" ? <TeacherDashboard profile={profile} onSignOut={signOut} /> : <StudentApp profile={profile} onSignOut={signOut} onProfileChange={setProfile} />;
}
