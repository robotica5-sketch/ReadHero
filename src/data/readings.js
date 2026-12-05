export const readings = [
  {
    id: 'colibri', title: 'El colibrí y la lluvia', category: 'Fábula',
    level: 'Inicial', minutes: 4, emoji: '🐦',
    text: `Una mañana, un pequeño colibrí salió a buscar flores. El cielo se cubrió de nubes y comenzó a llover. El colibrí encontró refugio bajo una hoja grande. Allí vio a una hormiga que intentaba proteger sus alimentos del agua.\\n\\nEl colibrí decidió ayudarla. Voló varias veces y llevó pequeñas hojas para cubrir la entrada del hormiguero. Cuando la lluvia terminó, la hormiga le agradeció. El colibrí comprendió que incluso una ayuda pequeña puede ser importante.`,
    questions: [
      { q: '¿Dónde se refugió el colibrí?', options: ['Bajo una hoja', 'En un árbol seco', 'Dentro de una casa'], answer: 0, type: 'literal', explanation: 'El texto indica que se refugió bajo una hoja grande.' },
      { q: '¿Por qué ayudó el colibrí a la hormiga?', options: ['Quería quedarse con su comida', 'Vio que necesitaba ayuda', 'Tenía miedo de la lluvia'], answer: 1, type: 'inferencial', explanation: 'El colibrí observó la dificultad de la hormiga y decidió ayudarla.' },
      { q: '¿Qué enseñanza deja la historia?', options: ['Solo los grandes pueden ayudar', 'Es mejor trabajar solo', 'Una ayuda pequeña puede ser valiosa'], answer: 2, type: 'crítica', explanation: 'La historia muestra que todos podemos ayudar, aunque sea con acciones pequeñas.' }
    ]
  },
  {
    id: 'semilla', title: 'La semilla impaciente', category: 'Cuento',
    level: 'Intermedio', minutes: 5, emoji: '🌱',
    text: `En un jardín había una semilla que quería convertirse en árbol de inmediato. Cada día preguntaba al jardinero cuándo crecería. El jardinero le explicaba que necesitaba agua, luz y tiempo.\\n\\nLa semilla comenzó a recibir los cuidados necesarios. Primero apareció una raíz, después un pequeño tallo y, poco a poco, sus primeras hojas. Al ver su progreso, comprendió que crecer era un proceso y que cada etapa tenía su importancia.`,
    questions: [
      { q: '¿Qué quería la semilla?', options: ['Convertirse en árbol rápidamente', 'Dejar el jardín', 'No recibir agua'], answer: 0, type: 'literal', explanation: 'La semilla quería convertirse en árbol de inmediato.' },
      { q: '¿Qué necesitaba para crecer?', options: ['Viento y arena', 'Agua, luz y tiempo', 'Frío y oscuridad'], answer: 1, type: 'literal', explanation: 'El jardinero le explicó que necesitaba agua, luz y tiempo.' },
      { q: '¿Qué comprendió finalmente?', options: ['Que crecer no requiere cuidados', 'Que debía apresurarse', 'Que cada etapa del proceso importa'], answer: 2, type: 'inferencial', explanation: 'Su crecimiento gradual le enseñó a valorar cada etapa.' }
    ]
  },
  {
    id: 'puente', title: 'El puente de las ideas', category: 'Relato',
    level: 'Avanzado', minutes: 6, emoji: '🌉',
    text: `Dos comunidades estaban separadas por un río. Durante años, sus habitantes dejaron de visitarse porque cruzar el agua era difícil. Un día, un grupo de estudiantes propuso construir un puente con materiales resistentes y un diseño seguro.\\n\\nAntes de empezar, escucharon a los vecinos, midieron el terreno y solicitaron orientación. El trabajo tomó varias semanas. Cuando terminaron, el puente permitió que las comunidades compartieran productos, conocimientos y celebraciones. Los estudiantes descubrieron que una buena idea necesita planificación y colaboración para convertirse en realidad.`,
    questions: [
      { q: '¿Qué separaba a las comunidades?', options: ['Una montaña', 'Un río', 'Un bosque'], answer: 1, type: 'literal', explanation: 'Las comunidades estaban separadas por un río.' },
      { q: '¿Por qué escucharon a los vecinos antes de construir?', options: ['Para conocer necesidades y organizarse', 'Para abandonar el proyecto', 'Para elegir un nombre'], answer: 0, type: 'inferencial', explanation: 'Escuchar y medir les permitió planificar una solución adecuada.' },
      { q: '¿Cuál es la idea principal del relato?', options: ['Los puentes solo sirven para caminar', 'Las comunidades deben vivir separadas', 'La colaboración y planificación permiten concretar ideas'], answer: 2, type: 'crítica', explanation: 'El relato destaca la importancia de planificar y colaborar.' }
    ]
  }
];