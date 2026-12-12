import React, { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "./lib/supabase.js";
import "./Library.css";

const gradeCollections = {
  primary: {
    1: [
      ["El dragón que no sabía volar","Fantasía · Humor","Un pequeño dragón descubre que no todos los talentos se parecen y que pedir ayuda también es una forma de valentía.","🐉"],
      ["La mochila que hablaba","Aventura · Humor","Una mochila olvidada comienza a dar pistas para encontrar a su dueño antes de que termine el día.","🎒"],
      ["El bosque de los animales perdidos","Animales · Aventura","Dos amigos siguen huellas y aprenden a escuchar a los animales del bosque.","🦊"],
      ["El club de los pequeños inventores","Ciencia · Amistad","Tres compañeros construyen una máquina para resolver un problema del barrio.","💡"]
    ],
    2: [
      ["La nube que quería viajar","Fantasía","Una nube pequeña emprende un viaje y descubre cómo ayuda a los lugares que visita.","☁️"],
      ["El secreto del jardín","Misterio","Cada mañana aparece una flor nueva. Dos hermanos investigan quién cuida el jardín por las noches.","🌷"],
      ["La carrera de los caracoles","Humor · Animales","Una competencia inesperada demuestra que llegar primero no siempre es lo más importante.","🐌"],
      ["La caja de los sonidos","Aventura","Una caja antigua guarda sonidos que ayudan a resolver un misterio familiar.","🎵"]
    ],
    3: [
      ["El misterio del aula 13","Misterio escolar","Un ruido después de clases lleva a un grupo a descubrir una sorpresa preparada en secreto.","🔎"],
      ["La ciudad bajo el colegio","Aventura · Fantasía","Un plano antiguo revela pasadizos que conducen a una ciudad escondida.","🏙️"],
      ["El robot que olvidó su misión","Ciencia ficción","Un robot pierde sus instrucciones y necesita interpretar pistas para recordar su propósito.","🤖"],
      ["El mapa de los siete secretos","Aventura","Un mapa incompleto propone siete desafíos relacionados con la historia del vecindario.","🗺️"]
    ],
    4: [
      ["La estación de los relojes","Fantasía · Misterio","En una estación donde cada reloj marca una hora distinta, una niña busca el origen de una señal.","⏰"],
      ["El caso de la bicicleta azul","Misterio escolar","Una bicicleta desaparecida deja pistas que obligan a distinguir hechos de suposiciones.","🚲"],
      ["La isla de los inventos","Ciencia ficción · Aventura","Un equipo llega a una isla donde las máquinas funcionan con ideas y cooperación.","🏝️"],
      ["El mensaje de las estrellas","Ciencia · Aventura","Un grupo interpreta patrones del cielo para encontrar una estación de observación abandonada.","🌌"]
    ],
    5: [
      ["La última señal del faro","Misterio · Aventura","Una aprendiz de farera investiga una señal que aparece cada noche a la misma hora.","灯"],
      ["El expediente de los cinco desconocidos","Detectives","Cinco estudiantes reciben pistas relacionadas con un objeto perdido durante una feria.","🕵️"],
      ["El guardián de la ciudad invisible","Fantasía","Una puerta oculta revela una ciudad que solo aparece cuando alguien necesita ayuda.","🏰"],
      ["La competencia de los inventores","Ciencia · Amistad","Dos equipos descubren que una solución útil vale más que un proyecto espectacular.","⚙️"]
    ],
    6: [
      ["El archivo de las cosas olvidadas","Misterio","Un archivo escolar contiene objetos y relatos que permiten reconstruir una historia del barrio.","📁"],
      ["La expedición al valle escondido","Aventura","Un grupo debe tomar decisiones responsables durante una expedición científica.","⛰️"],
      ["Código Ámbar","Ciencia ficción · Suspenso","Una señal digital desconocida conduce a una investigación sobre el uso responsable de la tecnología.","💻"],
      ["La promesa del último árbol","Aventura · Ecología","Una comunidad busca recuperar un espacio natural antes de que desaparezca.","🌳"]
    ]
  },
  secondary: {
    1: [
      ["El mensaje que llegó mañana","Ciencia ficción · Misterio","Un estudiante recibe mensajes fechados un día después y trata de descubrir quién conoce sus decisiones.","📩"],
      ["Los secretos del último recreo","Drama juvenil · Misterio","Un grupo reconstruye lo ocurrido durante un recreo a partir de versiones diferentes.","🏫"],
      ["Proyecto Horizonte","Aventura · Ciencia","Un equipo escolar diseña un experimento y enfrenta resultados que no esperaba.","🚀"],
      ["La desaparición del equipo azul","Misterio escolar","La desaparición de un equipo deportivo revela tensiones y malentendidos entre compañeros.","⚽"]
    ],
    2: [
      ["La frecuencia desconocida","Ciencia ficción","Una transmisión de radio interrumpe las tardes de un grupo y contiene coordenadas extrañas.","📻"],
      ["El mapa de las decisiones","Aventura · Amistad","Cuatro amigos deben elegir entre seguir un plan fácil o asumir una responsabilidad colectiva.","🧭"],
      ["Detrás del perfil","Misterio digital","Una cuenta anónima publica información falsa y los estudiantes investigan su origen.","📱"],
      ["La habitación de las fotografías","Suspenso","Una fotografía antigua conecta a dos familias con una historia que nadie había contado.","📷"]
    ],
    3: [
      ["La identidad detrás de la pantalla","Suspenso · Tecnología","Una suplantación digital obliga a una estudiante a reunir pruebas y pedir ayuda.","🖥️"],
      ["Código: Medianoche","Ciencia ficción · Misterio","Un programa escolar ejecuta instrucciones que nadie reconoce y deja un mensaje cifrado.","🌙"],
      ["El último día de silencio","Drama juvenil","Un conflicto entre amigos muestra cómo el silencio puede agrandar un malentendido.","🤐"],
      ["Una decisión irreversible","Drama · Dilemas","Un grupo debe asumir las consecuencias de compartir una información privada.","⚖️"]
    ],
    4: [
      ["La ciudad de las versiones","Misterio · Suspenso","Un hecho ocurrido en la ciudad se cuenta de maneras incompatibles; una joven busca evidencias.","🌆"],
      ["Frecuencia cero","Ciencia ficción","Una señal de origen desconocido plantea preguntas sobre privacidad, ciencia y responsabilidad.","📡"],
      ["El peso de una promesa","Drama juvenil","Dos amigos afrontan las consecuencias de una promesa hecha bajo presión.","🧩"],
      ["Los nombres del invierno","Misterio","Un cuaderno encontrado en una biblioteca revela una historia familiar incompleta.","❄️"]
    ],
    5: [
      ["Antes de que termine el año","Drama juvenil","En su último año escolar, un grupo debe decidir qué significa cerrar una etapa sin perder sus vínculos.","🎓"],
      ["El precio de nuestros sueños","Drama · Superación","Una joven equilibra sus aspiraciones, las expectativas familiares y sus propias decisiones.","🌠"],
      ["Las cartas que nunca envié","Narrativa · Identidad","Cartas guardadas durante años ayudan a un estudiante a comprender su historia y expresar lo que siente.","✉️"],
      ["La última oportunidad","Suspenso · Decisiones","Una investigación escolar enfrenta a sus protagonistas con la responsabilidad de actuar con honestidad.","⌛"]
    ]
  }
};

const libreStories = [
  ["El jardín de los caminos posibles","Fantasía","Una biblioteca escondida permite explorar decisiones que cambian una comunidad.","🌿", "Todos los lectores"],
  ["La ruta de los antiguos mapas","Aventura","Una colección de mapas invita a reconstruir viajes y relatos de distintas épocas.","🗺️", "Todos los lectores"],
  ["Historias mínimas de grandes cambios","Relatos","Personas comunes descubren que pequeñas acciones pueden transformar su entorno.","📚", "Intermedio"],
  ["El algoritmo de los recuerdos","Ciencia ficción","Una investigadora cuestiona los límites de una tecnología capaz de organizar recuerdos.","🧠", "Avanzado"]
];

const chapterTemplates = [
  (title, synopsis) => `${synopsis}\n\nAquella mañana, ${title.toLowerCase()} dejó de ser una idea lejana. El protagonista encontró una pista que no encajaba con lo que todos repetían. La observó con cuidado, anotó los detalles y decidió no sacar conclusiones apresuradas.\n\nAntes de continuar, comprendió que tendría que escuchar a otras personas y comprobar cada dato. La primera pista parecía pequeña, pero podía cambiar el rumbo de toda la historia.`,
  (title, synopsis) => `La investigación avanzó cuando apareció una nueva dificultad. ${synopsis} Los personajes tuvieron que comparar sus versiones, reconocer lo que todavía no sabían y elegir qué hacer.\n\nNo todos estuvieron de acuerdo. Después de conversar, elaboraron un plan y repartieron responsabilidades. La decisión no resolvió todo, pero les permitió acercarse a la verdad.`,
  (title, synopsis) => `Al final, los protagonistas reunieron las pistas y revisaron sus primeras ideas. Descubrieron que la respuesta era más sencilla —y a la vez más importante— de lo que habían imaginado.\n\n${synopsis} La experiencia les dejó una pregunta: ¿qué habrían hecho si hubieran elegido otro camino?`
];

function makeStory([title, genre, synopsis, emoji, audience], level, grade, index) {
  const slug = `${level}-${grade}-${index + 1}`;
  return {
    id: slug, slug, title, genre, synopsis, emoji, level, grade, audience,
    difficulty: index < 2 ? "Inicial" : "Intermedio",
    chapters: chapterTemplates.map((makeText, i) => ({
      id: `${slug}-c${i + 1}`, number: i + 1,
      title: ["La primera pista", "Una decisión difícil", "La verdad sale a la luz"][i],
      content: makeText(title, synopsis),
      questions: [
        { type: "literal", question: "¿Qué hacen los protagonistas al encontrar una pista?", options: ["La observan y anotan detalles", "La ignoran", "La destruyen"], answer: 0, explanation: "El texto señala que observan la pista y registran sus detalles." },
        { type: "inferencial", question: "¿Por qué deciden comprobar la información antes de actuar?", options: ["Para evitar conclusiones apresuradas", "Porque no quieren participar", "Para terminar más rápido"], answer: 0, explanation: "Comprobar los datos permite tomar decisiones mejor fundamentadas." },
        { type: "crítica", question: "¿Qué estrategia sería más adecuada ante un problema parecido?", options: ["Escuchar, reunir evidencias y dialogar", "Compartir rumores", "Decidir sin consultar"], answer: 0, explanation: "La lectura destaca la escucha, la evidencia y el diálogo." }
      ]
    }))
  };
}

export const libraryStories = [
  ...Object.entries(gradeCollections.primary).flatMap(([grade, stories]) => stories.map((s, i) => makeStory(s, "primary", Number(grade), i))),
  ...Object.entries(gradeCollections.secondary).flatMap(([grade, stories]) => stories.map((s, i) => makeStory(s, "secondary", Number(grade), i))),
  ...libreStories.map((s, i) => makeStory([s[0],s[1],s[2],s[3]], "free", 0, i))
];

const levelLabel = (level, grade) => level === "free" ? "Lector libre" : `${level === "primary" ? "Primaria" : "Secundaria"} · ${grade}° ${level === "primary" ? "grado" : "año"}`;

export default function Library({ profile, onProfileChange, onEarn }) {
  const [selectedStory, setSelectedStory] = useState(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [progressRows, setProgressRows] = useState([]);
  const [progressLoading, setProgressLoading] = useState(true);
  const [progressLoadError, setProgressLoadError] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [quizRecord, setQuizRecord] = useState(null);
  const [showAnswerReview, setShowAnswerReview] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizSaving, setQuizSaving] = useState(false);
  const [readingSeconds, setReadingSeconds] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const readingSecondsRef = useRef(0);
  const timerStorageKey = selectedStory ? `readhero_reading_time:${profile.id}:${selectedStory.slug}` : null;
  const saveQueue = useRef(Promise.resolve());
  const pendingQuizSaves = useRef(0);
  const isFree = profile.reader_mode === "free";
  const stories = useMemo(() => libraryStories.filter(s => isFree || (s.level === profile.education_level && s.grade === profile.school_grade)), [profile, isFree]);
  const visibleStories = stories.filter(s => (filter === "all" || s.genre.toLowerCase().includes(filter)) && `${s.title} ${s.genre} ${s.synopsis}`.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    let active = true;
    setProgressLoading(true);
    supabase.from("student_story_progress").select("story_slug,last_chapter,completed_chapters,updated_at").eq("user_id", profile.id)
      .then(({ data, error }) => {
        if (!active) return;
        if (!error) { setProgressRows(data || []); setProgressLoadError(false); }
        else { console.error("No se pudo cargar el progreso de lectura:", error.message); setProgressLoadError(true); }
        setProgressLoading(false);
      });
    return () => { active = false; };
  }, [profile.id]);

  // Recupera el tiempo acumulado de esta historia y lo conserva localmente por estudiante.
  useEffect(() => {
    if (!selectedStory || !timerStorageKey) return;
    const stored = Number(localStorage.getItem(timerStorageKey) || 0);
    const safeSeconds = Number.isFinite(stored) && stored > 0 ? stored : 0;
    setReadingSeconds(safeSeconds);
    readingSecondsRef.current = safeSeconds;
    setTimerPaused(false);
  }, [profile.id, selectedStory?.slug]);

  // Cuenta únicamente mientras la historia está abierta y la pestaña es visible.
  useEffect(() => {
    if (!selectedStory || timerPaused || document.visibilityState !== "visible") return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setReadingSeconds(current => {
        const next = current + 1;
        readingSecondsRef.current = next;
        if (next % 5 === 0 && timerStorageKey) localStorage.setItem(timerStorageKey, String(next));
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [selectedStory?.slug, timerPaused, timerStorageKey]);

  useEffect(() => {
    if (!timerStorageKey) return;
    return () => localStorage.setItem(timerStorageKey, String(readingSecondsRef.current));
  }, [timerStorageKey]);

  function formatReadingTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return hours > 0
      ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  // Recupera las respuestas guardadas para el capítulo activo.
  useEffect(() => {
    if (!selectedStory) return;
    let active = true;
    const chapter = selectedStory.chapters[chapterIndex];
    setQuizLoading(true);
    setAnswers({});
    setShowResults(false);
    setQuizRecord(null);
    setShowAnswerReview(false);
    supabase.from("student_quiz_progress")
      .select("answers,current_question,is_checked,score,completed")
      .eq("user_id", profile.id)
      .eq("story_slug", selectedStory.slug)
      .eq("chapter_number", chapter.number)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.error("No se pudo recuperar el cuestionario:", error.message);
          setNotice("No se pudo recuperar el cuestionario. Verifica la migración de progreso lector.");
        } else if (data) {
          const restored = {};
          (data.answers || []).forEach(item => {
            if (Number.isInteger(item.question_index) && Number.isInteger(item.selected_option)) {
              restored[item.question_index] = item.selected_option;
            }
          });
          setAnswers(restored);
          setQuizRecord(data);
          setShowResults(Boolean(data.is_checked));
          setNotice(data.completed ? "Este cuestionario ya está completado." : "Tu avance del cuestionario fue recuperado.");
        }
        setQuizLoading(false);
      });
    return () => { active = false; };
  }, [profile.id, selectedStory?.slug, chapterIndex]);

  async function persistQuizProgress(story, chapter, nextAnswers, options = {}) {
    const answerRows = Object.entries(nextAnswers).map(([questionIndex, selectedOption]) => ({
      question_index: Number(questionIndex),
      question_id: `${chapter.id}-q${Number(questionIndex) + 1}`,
      selected_option: selectedOption
    }));
    const score = chapter.questions.reduce((total, question, index) =>
      total + (nextAnswers[index] === question.answer ? 1 : 0), 0);
    const checked = options.isChecked ?? showResults;
    const payload = {
      user_id: profile.id,
      story_slug: story.slug,
      chapter_number: chapter.number,
      answers: answerRows,
      current_question: options.currentQuestion ?? Math.min(chapter.questions.length, Math.max(1, Object.keys(nextAnswers).length + 1)),
      is_checked: checked,
      score: checked ? score : null,
      completed: options.completed ?? false,
      checked_at: checked ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    };

    pendingQuizSaves.current += 1;
    setQuizSaving(true);
    // Serializa los upserts para que una respuesta antigua no sobrescriba la más reciente.
    const queuedSave = saveQueue.current.catch(() => null).then(async () => {
      try {
        const { error } = await supabase.from("student_quiz_progress").upsert(payload, {
          onConflict: "user_id,story_slug,chapter_number"
        });
        if (error) throw error;
        setQuizRecord(payload);
        setNotice(options.completed ? "Cuestionario completado y guardado." : checked ? "Resultado comprobado y guardado." : "Respuesta guardada automáticamente.");
        return { ok: true, payload };
      } catch (error) {
        console.error("No se pudo guardar el cuestionario:", error);
        setNotice(`No se pudo guardar tu cuestionario: ${error.message || "error de conexión"}. Vuelve a intentarlo.`);
        return { ok: false, error };
      } finally {
        pendingQuizSaves.current = Math.max(0, pendingQuizSaves.current - 1);
        setQuizSaving(pendingQuizSaves.current > 0);
      }
    });
    saveQueue.current = queuedSave;
    return queuedSave;
  }

  async function saveChapter(story, index, completed = false) {
    const old = progressRows.find(p => p.story_slug === story.slug);
    const completedChapters = [...new Set([...(old?.completed_chapters || []), ...(completed ? [index + 1] : [])])];
    const payload = { user_id: profile.id, story_slug: story.slug, last_chapter: index + 1, completed_chapters: completedChapters, updated_at: new Date().toISOString() };
    try {
      const { error } = await supabase.from("student_story_progress").upsert(payload, { onConflict: "user_id,story_slug" });
      if (error) throw error;
    } catch (error) {
      console.error("No se pudo guardar el avance del capítulo:", error);
      setNotice(`No se pudo guardar el avance: ${error.message || "error de conexión"}.`);
      return false;
    }
    setProgressRows(rows => [...rows.filter(p => p.story_slug !== story.slug), payload]);
    setNotice(completed ? "Capítulo completado. Tu avance quedó guardado." : "Avance guardado automáticamente.");
    if (completed && !(old?.completed_chapters || []).includes(index + 1)) onEarn?.(10);
    return true;
  }

  function openStory(story) {
    if (selectedStory && timerStorageKey) localStorage.setItem(timerStorageKey, String(readingSecondsRef.current));
    setSelectedStory(story);
    const saved = progressRows.find(p => p.story_slug === story.slug);
    setChapterIndex(Math.max(0, Math.min(story.chapters.length - 1, (saved?.last_chapter || 1) - 1)));
    setNotice("");
  }

  async function finishChapter() {
    if (!showResults) { setNotice("Responde y comprueba las preguntas antes de completar el capítulo."); return; }
    setBusy(true);
    const chapter = selectedStory.chapters[chapterIndex];
    const quizSave = await persistQuizProgress(selectedStory, chapter, answers, {
      isChecked: true, completed: false, currentQuestion: chapter.questions.length
    });
    if (!quizSave.ok) { setBusy(false); return; }
    const chapterSave = await saveChapter(selectedStory, chapterIndex, true);
    if (chapterSave) {
      const completionSave = await persistQuizProgress(selectedStory, chapter, answers, {
        isChecked: true, completed: true, currentQuestion: chapter.questions.length
      });
      if (completionSave.ok) setQuizRecord(completionSave.payload);
    }
    setBusy(false);
  }

  async function changeReaderMode(mode, level = profile.education_level, grade = profile.school_grade) {
    const updates = { reader_mode: mode === "free" ? "free" : "student", education_level: mode === "free" ? profile.education_level : level, school_grade: mode === "free" ? null : grade };
    const { error } = await supabase.from("profiles").update(updates).eq("id", profile.id);
    if (error) { setNotice("No se pudo actualizar el perfil. Ejecuta la migración de ReadHero 2.0."); return; }
    onProfileChange?.({ ...profile, ...updates });
    setNotice("Tu modalidad lectora fue actualizada. Tu historial se conserva.");
  }

  if (selectedStory) {
    const chapter = selectedStory.chapters[chapterIndex];
    const saved = progressRows.find(p => p.story_slug === selectedStory.slug);
    const done = (saved?.completed_chapters || []).includes(chapterIndex + 1);
    return <section className="rh-reader">
      <button className="rh-back" onClick={() => setSelectedStory(null)}>← Volver a la biblioteca</button>
      <div className="rh-reader-head"><span>{selectedStory.emoji}</span><div><small>{selectedStory.genre} · {levelLabel(selectedStory.level, selectedStory.grade)}</small><h1>{selectedStory.title}</h1><p>{selectedStory.synopsis}</p></div></div>
      <div className="rh-chapter-nav">{selectedStory.chapters.map((c,i)=><button key={c.id} className={i===chapterIndex?"active":""} onClick={()=>{setChapterIndex(i);saveChapter(selectedStory,i,false);}}>Capítulo {i+1}</button>)}</div>
      <div className="rh-reading-timer" role="group" aria-label="Cronómetro de lectura">
        <div className="rh-reading-timer-info"><span aria-hidden="true">⏱</span><div><small>TIEMPO DE LECTURA</small><strong>{formatReadingTime(readingSeconds)}</strong></div></div>
        <button type="button" className="rh-secondary" onClick={()=>setTimerPaused(value=>!value)}>{timerPaused ? "Continuar" : "Pausar"}</button>
      </div>
      <article className="rh-reading-paper"><div className="rh-chapter-kicker">CAPÍTULO {chapter.number}</div><h2>{chapter.title}</h2>{chapter.content.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</article>
      <div className="rh-question-card">
        <span className="rh-pill">COMPRENSIÓN LECTORA</span>
        {quizLoading ? <p className="rh-notice">Recuperando tu avance…</p> : (done || quizRecord?.completed) ? <>
          <h3>¡Capítulo completado!</h3>
          {quizRecord?.is_checked && Array.isArray(quizRecord.answers) && quizRecord.answers.length > 0 ? <>
            <p className="rh-score">Resultado guardado: {quizRecord.score ?? chapter.questions.filter((q,i)=>answers[i]===q.answer).length} de {chapter.questions.length} respuestas correctas.</p>
            <p className="rh-notice">Tus respuestas y tu resultado se conservaron. Esta actividad ya no está pendiente.</p>
            <button className="rh-secondary" type="button" onClick={()=>setShowAnswerReview(value=>!value)}>{showAnswerReview ? "Ocultar repaso" : "Repasar respuestas"}</button>
            {showAnswerReview && chapter.questions.map((q,i)=>{
              const selected = answers[i];
              return <div className="rh-question" key={i}>
                <b>{i+1}. {q.question}</b>
                <small>{q.type==="literal"?"Comprensión literal":q.type==="inferencial"?"Comprensión inferencial":"Comprensión crítica"}</small>
                <p className="rh-explanation">Tu respuesta: {Number.isInteger(selected) ? q.options[selected] : "Sin respuesta registrada"}</p>
                <p className="rh-explanation">Respuesta correcta: {q.options[q.answer]}. {q.explanation}</p>
              </div>;
            })}
          </> : <>
            <p className="rh-score">Este capítulo figura como completado.</p>
            <p className="rh-notice">Este avance se registró antes de habilitar el guardado de respuestas individuales. Por eso no podemos recuperar qué alternativas seleccionaste.</p>
            <button className="rh-secondary" type="button" onClick={()=>setShowAnswerReview(value=>!value)}>{showAnswerReview ? "Ocultar respuestas" : "Consultar respuestas correctas"}</button>
            {showAnswerReview && chapter.questions.map((q,i)=><div className="rh-question" key={i}><b>{i+1}. {q.question}</b><p className="rh-explanation">Respuesta correcta: {q.options[q.answer]}. {q.explanation}</p></div>)}
          </>}
        </> : <>
          <h3>Comprueba lo que comprendiste</h3>
          <p className="rh-question-hint">Tus selecciones se guardan automáticamente. Si sales y vuelves, podrás continuar.</p>
          {chapter.questions.map((q,i)=><div className="rh-question" key={i}>
            <b>{i+1}. {q.question}</b>
            <small>{q.type==="literal"?"Comprensión literal":q.type==="inferencial"?"Comprensión inferencial":"Comprensión crítica"}</small>
            <div className="rh-options">{q.options.map((o,j)=><label key={j} className={showResults && j===q.answer?"correct":""}>
              <input type="radio" name={`q-${chapter.id}-${i}`} checked={answers[i]===j} disabled={showResults || quizLoading} onChange={()=>{const next={...answers,[i]:j};setAnswers(next);persistQuizProgress(selectedStory,chapter,next,{currentQuestion:i+1});}}/>{o}
            </label>)}</div>
            {showResults&&<p className="rh-explanation">{answers[i]===q.answer?"Respuesta correcta.":"Respuesta incorrecta."} {q.explanation}</p>}
          </div>)}
          {!showResults ? <button className="rh-primary" disabled={quizLoading || quizSaving || Object.keys(answers).length!==chapter.questions.length} onClick={async()=>{
            const score=chapter.questions.filter((q,i)=>answers[i]===q.answer).length;
            const saved = await persistQuizProgress(selectedStory,chapter,answers,{isChecked:true,currentQuestion:chapter.questions.length});
            if (!saved.ok) return;
            setShowResults(true);
            setQuizRecord(saved.payload);
            setNotice(`Respuestas comprobadas y guardadas: ${score} de ${chapter.questions.length}.`);
          }}>Comprobar respuestas</button> : <p className="rh-score">Resultado: {chapter.questions.filter((q,i)=>answers[i]===q.answer).length} de {chapter.questions.length} respuestas correctas.</p>}
          {quizSaving&&<small className="rh-notice">Guardando tu respuesta…</small>}
        </>}
      </div>
      <div className="rh-reader-actions"><button className="rh-secondary" onClick={()=>saveChapter(selectedStory,chapterIndex,false)}>Guardar avance</button><button className="rh-primary" disabled={busy || quizLoading || quizSaving || done || Boolean(quizRecord?.completed)} onClick={finishChapter}>{busy?"Guardando…":(done || quizRecord?.completed)?"Capítulo completado":"Marcar capítulo como completado"}</button>{chapterIndex<selectedStory.chapters.length-1&&<button className="rh-primary" disabled={!showResults || quizSaving || busy} onClick={async()=>{setBusy(true);const quizSave=await persistQuizProgress(selectedStory,chapter,answers,{isChecked:true,completed:false,currentQuestion:chapter.questions.length});if(!quizSave.ok){setBusy(false);return;}const chapterSave=await saveChapter(selectedStory,chapterIndex,true);if(chapterSave){const completionSave=await persistQuizProgress(selectedStory,chapter,answers,{isChecked:true,completed:true,currentQuestion:chapter.questions.length});if(completionSave.ok)setChapterIndex(i=>i+1);}setBusy(false);}}>Siguiente capítulo →</button>}</div>
      {notice&&<p className="rh-notice">{notice}</p>}
    </section>;
  }

  return <section className="rh-library">
    <div className="rh-library-hero"><div><span>READHERO · BIBLIOTECA</span><h1>Tu próxima historia te espera.</h1><p>Explora, elige y continúa leyendo a tu propio ritmo.</p></div><div className="rh-hero-icon">📚</div></div>
    <div className="rh-library-toolbar"><div><h2>Historias para ti</h2><p>{isFree ? "Modalidad Lector libre · biblioteca abierta" : levelLabel(profile.education_level,profile.school_grade)}</p></div><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar una historia o género…" /></div>
    <div className="rh-filters">{["all","aventura","misterio","fantasía","ciencia","drama","humor"].map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f==="all"?"Todos":f[0].toUpperCase()+f.slice(1)}</button>)}</div>
    <div className="rh-story-grid">{visibleStories.map(story=>{const p=progressRows.find(x=>x.story_slug===story.slug);const done=p?.completed_chapters?.length||0;return <article className="rh-story-card" key={story.id}><div className={`rh-cover rh-cover-${story.grade%5}` }><span>{story.emoji}</span><small>{story.difficulty}</small></div><div className="rh-story-info"><span className="rh-genre">{story.genre}</span><h3>{story.title}</h3><p>{story.synopsis}</p><div className="rh-story-meta"><span>📖 {story.chapters.length} capítulos</span><span>{progressLoading ? "Cargando avance…" : progressLoadError ? "Avance no disponible" : `${done}/${story.chapters.length} completados`}</span></div><div className="rh-progress"><i style={{width:`${progressLoading || progressLoadError ? 0 : done/story.chapters.length*100}%`}}/></div><button onClick={()=>openStory(story)}>{done?"Continuar leyendo":"Comenzar lectura"} →</button></div></article>})}</div>
    {visibleStories.length===0&&<div className="rh-empty">No encontramos historias con esos filtros.</div>}
    <section className="rh-mode-panel"><div><span>CONFIGURACIÓN DEL LECTOR</span><h3>Tu modalidad de lectura</h3><p>Puedes cambiar de grado o pasar a Lector libre. Tus XP, insignias y lecturas guardadas se mantienen.</p></div><div className="rh-mode-controls"><select value={isFree?"free":profile.education_level||"primary"} onChange={e=>changeReaderMode(e.target.value,e.target.value==="free"?profile.education_level:e.target.value,e.target.value==="secondary"&&profile.school_grade>5?1:profile.school_grade||1)}><option value="primary">Primaria</option><option value="secondary">Secundaria</option><option value="free">Lector libre</option></select>{!isFree&&<select value={profile.school_grade||1} onChange={e=>changeReaderMode(profile.reader_mode||"student",profile.education_level,Number(e.target.value))}>{Array.from({length:profile.education_level==="primary"?6:5},(_,i)=><option key={i+1} value={i+1}>{i+1}° {profile.education_level==="primary"?"grado":"año"}</option>)}</select>}</div></section>
    {notice&&<p className="rh-notice">{notice}</p>}
  </section>;
}
