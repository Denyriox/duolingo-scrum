// ===== LESSONS DATA =====
export const LESSONS = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    subtitle: '¿Por qué existen los pilares?',
    icon: '🧱',
    steps: [
      { type:'theory', label:'CONTEXTO', title:'Control de Proceso Empírico', text:'Scrum es un marco basado en <span class="keyword">control de proceso empírico</span>. En lugar de planificar todo desde el principio, acepta que el desarrollo de software es <span class="highlight">complejo e impredecible</span>.', slide:2 },
      { type:'theory', label:'SPRINTS', title:'Ciclos Cortos', text:'Por eso trabaja en ciclos cortos llamados <span class="keyword">Sprints</span> (1 a 4 semanas), donde el equipo entrega algo funcional, lo revisa y mejora.' },
      { type:'mc', q:'¿En qué se basa Scrum para tomar decisiones?', opts:['Planificación predictiva','Control de proceso empírico','Intuición del líder','Documentación exhaustiva'], answer:1, explain:'Scrum usa el empirismo: observación y experimentación real, no predicciones.' },
      { type:'tf', q:'En Scrum, se planifica todo desde el principio y se sigue el plan sin cambios.', answer:false, explain:'Scrum acepta que el trabajo es impredecible y se adapta constantemente en cada Sprint.' },
      { type:'mc', q:'¿Cuánto dura típicamente un Sprint?', opts:['1 día','1 a 4 semanas','3 a 6 meses','1 año'], answer:1, explain:'Los Sprints duran entre 1 y 4 semanas, permitiendo ciclos cortos de feedback.' },
      { type:'theory', label:'PILARES', title:'Las 3 Condiciones', text:'Para que el ciclo funcione necesitas: que todos sepan qué pasa (<span class="highlight">Transparencia</span>), que se revise con regularidad (<span class="highlight">Inspección</span>), y que el equipo cambie cuando algo falla (<span class="highlight">Adaptación</span>).' },
      { type:'fill', q:'Las tres condiciones fundamentales de Scrum son: Transparencia, Inspección y ______.', answer:'Adaptación', explain:'Los 3 pilares son Transparencia, Inspección y Adaptación.' },
      { type:'mc', q:'¿Qué pasa si faltan los pilares?', opts:['Scrum funciona igual','El equipo trabaja más rápido','Scrum colapsa','Solo afecta al Scrum Master'], answer:2, explain:'Sin los pilares, Scrum colapsa. No es opinión — es por diseño.' },
      { type:'tf', q:'Los 3 pilares de Scrum son opcionales.', answer:false, explain:'Sin ellos, cualquier equipo que intente aplicar Scrum estará siguiendo un ritual vacío.' },
      { type:'sort', q:'Ordena los 3 pilares de Scrum en su secuencia lógica:', items:['Transparencia','Inspección','Adaptación'], explain:'Transparencia → Inspección → Adaptación forman un ciclo donde cada uno activa al siguiente.' }
    ]
  },
  {
    id: 'transparencia',
    title: 'Transparencia',
    subtitle: 'Pilar 1 — Todo debe ser visible',
    icon: '👁️',
    steps: [
      { type:'theory', label:'PILAR 1', title:'Transparencia', text:'La <span class="keyword">Transparencia</span> es la base de todo. Todo el proceso y todo el trabajo deben ser <span class="highlight">visibles</span> para quienes son responsables del resultado.', slide:4 },
      { type:'mc', q:'¿Qué significa la Transparencia en Scrum?', opts:['Que el código sea open source','Que toda la información relevante sea visible para todos','Que el jefe supervise todo','Que se documente todo en PDFs'], answer:1, explain:'La transparencia significa que todo el proceso y trabajo deben ser visibles para los involucrados.' },
      { type:'theory', label:'HERRAMIENTAS', title:'¿Cómo se logra?', text:'Se logra con: el <span class="keyword">Tablero Scrum</span> (To Do / In Progress / Done), el <span class="keyword">Burndown Chart</span>, el <span class="keyword">Product Backlog</span> visible, y la <span class="keyword">Definición de "Hecho"</span> compartida.' },
      { type:'classify', q:'Clasifica: ¿cuáles son herramientas de Transparencia?', categories:['Transparencia','No aplica'], items:[{text:'Tablero Scrum',cat:'Transparencia'},{text:'Burndown Chart',cat:'Transparencia'},{text:'Reunión de despido',cat:'No aplica'},{text:'Product Backlog visible',cat:'Transparencia'},{text:'Informe secreto',cat:'No aplica'}], explain:'El Tablero Scrum, Burndown Chart y Product Backlog son herramientas clave de transparencia.' },
      { type:'fill', q:'El ______ Chart muestra si el Sprint va al ritmo correcto.', answer:'Burndown', explain:'El Burndown Chart permite visualizar el progreso del Sprint contra lo planificado.' },
      { type:'mc', q:'¿Qué es la Definición de "Hecho" (DoD)?', opts:['Una lista de deseos','El criterio compartido de cuándo algo está terminado','La fecha de entrega','Lo que dice el jefe'], answer:1, explain:'Todos deben tener el mismo criterio de cuándo algo está realmente terminado.' },
      { type:'tf', q:'La transparencia es opcional en Scrum.', answer:false, explain:'La transparencia NO es opcional. Sin ella, la inspección se basa en mentiras y la adaptación lleva al equipo en la dirección equivocada.' },
      { type:'scenario', q:'Un miembro del equipo oculta un impedimento por miedo a quedar mal. ¿Qué pilar se rompe?', opts:['Inspección','Adaptación','Transparencia','Ninguno'], answer:2, explain:'Ocultar impedimentos destruye la transparencia — los problemas visibles son problemas resolubles.' },
      { type:'mc', q:'¿Cuál es la frase clave de la Transparencia?', opts:['"Actuamos sobre lo que aprendemos"','"Revisamos con honestidad"','"Todos saben qué está pasando"','"Planificamos todo al inicio"'], answer:2, explain:'Transparencia = "Todos saben qué está pasando."' },
      { type:'fill', q:'Si los datos que inspecciona el equipo son incorrectos, la inspección se basa en ______.', answer:'mentiras', explain:'Sin transparencia real, la inspección se basa en mentiras y la adaptación lleva en la dirección equivocada.' }
    ]
  },
  {
    id: 'inspeccion',
    title: 'Inspección',
    subtitle: 'Pilar 2 — Revisar con frecuencia',
    icon: '🔍',
    steps: [
      { type:'theory', label:'PILAR 2', title:'Inspección', text:'Una vez que la información es transparente, el siguiente paso es <span class="highlight">revisarla con regularidad</span> para detectar desviaciones del objetivo.', slide:5 },
      { type:'mc', q:'¿Cuántos eventos formales de inspección tiene Scrum?', opts:['2','3','4','5'], answer:2, explain:'Scrum tiene 4 eventos: Daily Scrum, Sprint Planning, Sprint Review y Retrospectiva.' },
      { type:'theory', label:'EVENTOS', title:'Los 4 Eventos de Inspección', text:'<span class="keyword">Daily Scrum</span> (15 min diarios), <span class="keyword">Sprint Planning</span> (inicio del Sprint), <span class="keyword">Sprint Review</span> (presentar incremento), <span class="keyword">Retrospectiva</span> (inspeccionar el proceso).' },
      { type:'match', q:'Empareja cada evento con su descripción:', pairs:[{left:'Daily Scrum',right:'Inspección diaria de 15 min'},{left:'Sprint Review',right:'Presentar incremento a stakeholders'},{left:'Retrospectiva',right:'Inspeccionar el proceso interno'},{left:'Sprint Planning',right:'Revisar y seleccionar del Backlog'}], explain:'Cada evento tiene un propósito específico de inspección.' },
      { type:'fill', q:'El Daily Scrum dura máximo ______ minutos.', answer:'15', explain:'El Daily Scrum es una reunión diaria de máximo 15 minutos.' },
      { type:'mc', q:'¿Qué se inspecciona en la Retrospectiva?', opts:['El producto','El presupuesto','El proceso interno del equipo','Las ventas'], answer:2, explain:'La Retrospectiva inspecciona cómo trabaja el equipo, no el producto.' },
      { type:'tf', q:'El Daily Scrum debe usarse como un reporte de estado al jefe.', answer:false, explain:'Usarlo como reporte destruye su propósito. Debe ser una sincronización honesta del equipo.' },
      { type:'scenario', q:'En un Sprint Review, los stakeholders no asisten. ¿Qué consecuencia tiene?', opts:['Ninguna, se puede hacer sin ellos','Se pierde feedback real, rompiendo la inspección','Se ahorra tiempo','Es mejor así'], answer:1, explain:'Sin presencia real de stakeholders, el Sprint Review pierde su propósito de inspección.' },
      { type:'mc', q:'¿Cuál es la diferencia entre la inspección del Daily y la Retrospectiva?', opts:['No hay diferencia','Daily inspecciona el producto, Retro el proceso','Daily es para el jefe, Retro para el equipo','Daily es opcional, Retro no'], answer:1, explain:'Daily = progreso hacia el Sprint Goal (producto). Retro = cómo trabaja el equipo (proceso).' },
      { type:'mc', q:'¿Cuál es la frase clave de la Inspección?', opts:['"Todos saben qué está pasando"','"Revisamos con honestidad y frecuencia"','"Actuamos sobre lo que aprendemos"','"Planificamos a largo plazo"'], answer:1, explain:'Inspección = "Revisamos con honestidad y frecuencia."' }
    ]
  },
  {
    id: 'adaptacion',
    title: 'Adaptación',
    subtitle: 'Pilar 3 — Cambiar cuando algo falla',
    icon: '🔄',
    steps: [
      { type:'theory', label:'PILAR 3', title:'Adaptación', text:'Si inspeccionamos y encontramos que algo no está bien, <span class="highlight">tenemos la obligación de cambiar</span>. No mañana, no en el próximo proyecto — <span class="keyword">lo antes posible</span>.', slide:6 },
      { type:'mc', q:'¿Qué se puede adaptar en Scrum?', opts:['Solo el código','Solo el Backlog','Prácticamente todo: proceso, prioridades, diseño, dinámica','Nada, Scrum es rígido'], answer:2, explain:'Se puede adaptar el proceso, las prioridades del Backlog, el diseño técnico y la dinámica del equipo.' },
      { type:'theory', label:'COMPARACIÓN', title:'Waterfall vs Scrum', text:'En <span class="highlight">Waterfall</span>, los cambios son caros porque ocurren al final. En <span class="keyword">Scrum</span>, el cambio es una <span class="highlight">ventaja competitiva</span> — se adapta cada Sprint, cuando aún es barato corregir.' },
      { type:'tf', q:'En Scrum, el cambio es considerado una ventaja competitiva.', answer:true, explain:'A diferencia de Waterfall, en Scrum el cambio es barato y se aprovecha como ventaja competitiva.' },
      { type:'mc', q:'¿Cuándo debe adaptarse el equipo en Scrum?', opts:['Al final del proyecto','En el próximo año','Lo antes posible dentro del Sprint','Solo cuando el jefe lo ordene'], answer:2, explain:'La adaptación debe ocurrir lo antes posible, no esperar al final.' },
      { type:'classify', q:'Clasifica: ¿qué se puede adaptar en Scrum?', categories:['Se adapta','No se adapta'], items:[{text:'Proceso de trabajo',cat:'Se adapta'},{text:'Prioridades del Backlog',cat:'Se adapta'},{text:'El nombre de Scrum',cat:'No se adapta'},{text:'Diseño técnico',cat:'Se adapta'},{text:'Dinámica del equipo',cat:'Se adapta'}], explain:'En Scrum se puede adaptar el proceso, prioridades, diseño técnico y dinámica del equipo.' },
      { type:'scenario', q:'El cliente cambió de opinión sobre una funcionalidad. En Scrum, ¿qué se hace?', opts:['Se ignora hasta terminar el plan original','Se documenta y se prioriza en el Backlog','Se cancela el proyecto','Se culpa al cliente'], answer:1, explain:'Los cambios del cliente se reflejan en el Backlog. Eso es adaptación directa.' },
      { type:'fill', q:'En Waterfall los cambios son ______ y difíciles porque ocurren al final.', answer:'costosos', explain:'En Waterfall, los cambios son costosos porque se construye todo antes de cambiar.' },
      { type:'mc', q:'¿Cuál es la frase clave de la Adaptación?', opts:['"Todos saben qué está pasando"','"Revisamos con honestidad"','"Actuamos sobre lo que aprendemos"','"Seguimos el plan original"'], answer:2, explain:'Adaptación = "Actuamos sobre lo que aprendemos."' },
      { type:'tf', q:'Si el equipo detecta un problema pero no puede resolverlo en el Sprint actual, se ignora completamente.', answer:false, explain:'Se documenta en el Backlog como ítem de mejora y se prioriza en el siguiente Sprint Planning. La decisión debe ser consciente, no ignorada.' }
    ]
  },
  {
    id: 'ciclo',
    title: 'El Ciclo Virtuoso',
    subtitle: 'Cómo se conectan los pilares',
    icon: '♻️',
    steps: [
      { type:'theory', label:'INTERRELACIÓN', title:'El Ciclo Virtuoso', text:'La Transparencia hace visible la realidad. Esa visibilidad <span class="highlight">permite</span> la Inspección. La Inspección detecta desviaciones, lo que <span class="highlight">impulsa</span> la Adaptación. Y la Adaptación genera nuevos aprendizajes que requieren más Transparencia.', slide:7 },
      { type:'sort', q:'Ordena el ciclo virtuoso de los pilares:', items:['Transparencia hace visible la realidad','Inspección detecta desviaciones','Adaptación corrige y genera aprendizajes'], explain:'Es un ciclo: Transparencia → Inspección → Adaptación → más Transparencia.' },
      { type:'fill', q:'La Transparencia ______ la Inspección, y la Inspección ______ la Adaptación.', answer:'permite, impulsa', explain:'La transparencia permite inspeccionar, y la inspección impulsa la adaptación.' },
      { type:'tf', q:'Los tres pilares son independientes entre sí.', answer:false, explain:'No son independientes. Son un ciclo donde uno activa al siguiente. Son un sistema, no una lista.' },
      { type:'mc', q:'¿Qué ocurre si falla un pilar?', opts:['Los otros dos compensan','No pasa nada','Los otros dos pierden su efectividad','Se reemplaza con otro pilar'], answer:2, explain:'Si un pilar está roto, los otros dos pierden su efectividad. Se necesitan mutuamente.' },
      { type:'scenario', q:'Un equipo tiene transparencia total e inspecciona frecuentemente, pero cuando encuentra problemas dice "lo anotamos para el próximo año". ¿Qué falla?', opts:['Transparencia','Inspección','Adaptación','Nada, está bien'], answer:2, explain:'La adaptación falla: detectan problemas pero no actúan. Sin adaptación, inspeccionar no tiene sentido.' },
      { type:'scenario', q:'Un equipo se adapta constantemente pero se basa en información falsa. ¿Qué falla?', opts:['Adaptación','Inspección','Transparencia','Todo está bien'], answer:2, explain:'Sin transparencia, se adaptan en la dirección incorrecta. Los datos falsos envenenan el ciclo.' },
      { type:'mc', q:'¿Con qué frecuencia se repite el ciclo virtuoso?', opts:['Una vez al año','Cada Sprint, indefinidamente','Solo al inicio del proyecto','Cuando el jefe lo pide'], answer:1, explain:'El ciclo se repite cada Sprint, indefinidamente.' },
      { type:'tf', q:'Los tres pilares son un sistema, no una lista de verificación.', answer:true, explain:'Exacto: se necesitan mutuamente. Son un sistema integrado.' }
    ]
  },
  {
    id: 'practica',
    title: 'En la Práctica',
    subtitle: 'Los pilares dentro del Sprint + errores',
    icon: '⚡',
    steps: [
      { type:'theory', label:'APLICACIÓN REAL', title:'Los Pilares en el Sprint', text:'Los pilares no son abstractos — tienen un <span class="highlight">momento específico</span> dentro de cada Sprint donde se materializan.', slide:8 },
      { type:'match', q:'Empareja cada evento con los pilares presentes:', pairs:[{left:'Sprint Planning',right:'Transparencia + Inspección'},{left:'Daily Scrum',right:'Los 3 pilares juntos'},{left:'Sprint Review',right:'Inspección + Adaptación'},{left:'Retrospectiva',right:'Los 3 pilares juntos'}], explain:'El Daily Scrum y la Retrospectiva son los eventos donde convergen los 3 pilares simultáneamente.' },
      { type:'mc', q:'¿En qué evento están presentes los 3 pilares al mismo tiempo?', opts:['Solo en el Sprint Planning','En el Daily Scrum','Solo en el Sprint Review','En ninguno'], answer:1, explain:'En el Daily Scrum el tablero es transparente, se inspecciona el progreso y se pueden ajustar planes.' },
      { type:'theory', label:'ERRORES', title:'Errores que Rompen los Pilares', text:'Los errores más comunes destruyen los pilares sin que el equipo se dé cuenta.', slide:9 },
      { type:'classify', q:'¿Qué pilar rompe cada error?', categories:['Transparencia','Inspección','Adaptación'], items:[{text:'Tablero desactualizado',cat:'Transparencia'},{text:'Daily Scrum como reporte al jefe',cat:'Inspección'},{text:'Detectar problemas pero no actuar',cat:'Adaptación'},{text:'Ocultar impedimentos',cat:'Transparencia'},{text:'Retros sin plan de acción',cat:'Inspección'}], explain:'Cada error rompe un pilar específico: tablero falso y ocultar problemas rompen transparencia, daily como reporte y retros vacías rompen inspección, no actuar rompe adaptación.' },
      { type:'scenario', q:'La DoD es ambigua y cada desarrollador la interpreta diferente. ¿Qué pilar se rompe?', opts:['Inspección','Transparencia','Adaptación','Ninguno'], answer:1, explain:'Una DoD ambigua rompe la transparencia: no hay criterio compartido de "terminado".' },
      { type:'tf', q:'Una Retrospectiva que solo es espacio de quejas sin plan de acción es efectiva.', answer:false, explain:'Una Retro sin acciones concretas rompe tanto la inspección como la adaptación.' },
      { type:'scenario', q:'El equipo detecta que su arquitectura no escala, pero no cambia nada por resistencia al cambio. ¿Qué pilar falla?', opts:['Transparencia','Inspección','Adaptación','Los 3'], answer:2, explain:'Resistirse al cambio después de detectar el problema es una falla de adaptación.' },
      { type:'mc', q:'¿Cuál es la "regla de oro" sobre los pilares?', opts:['Solo necesitas uno','El más importante es la transparencia','Si un pilar está roto, los otros dos pierden efectividad','Son independientes'], answer:2, explain:'Los tres deben operar juntos para que Scrum funcione.' },
      { type:'fill', q:'Si un pilar está roto, los otros dos pierden su ______.', answer:'efectividad', explain:'Los tres pilares se necesitan mutuamente: si uno falla, todo el sistema se debilita.' }
    ]
  }
];

// ===== EXAM QUESTIONS =====
export const EXAM_QUESTIONS = [
  { type:'mc', q:'¿En qué tipo de control de proceso se basa Scrum?', opts:['Predictivo','Empírico','Estadístico','Aleatorio'], answer:1, explain:'Scrum se basa en el control de proceso empírico.' },
  { type:'mc', q:'¿Cuáles son los 3 pilares de Scrum?', opts:['Velocidad, Calidad, Costo','Transparencia, Inspección, Adaptación','Plan, Ejecución, Entrega','Roles, Eventos, Artefactos'], answer:1, explain:'Los 3 pilares son Transparencia, Inspección y Adaptación.' },
  { type:'tf', q:'La transparencia significa que solo el Scrum Master debe saber qué pasa.', answer:false, explain:'TODOS los involucrados deben tener visibilidad.' },
  { type:'mc', q:'¿Cuál pilar consideras la base estructural?', opts:['Inspección','Adaptación','Transparencia','Ninguno es más importante'], answer:2, explain:'La Transparencia es la base: sin información visible, los otros pilares no funcionan.' },
  { type:'fill', q:'Scrum trabaja en ciclos cortos llamados ______.', answer:'Sprints', explain:'Los Sprints son ciclos de 1-4 semanas.' },
  { type:'mc', q:'¿En qué evento convergen los 3 pilares simultáneamente?', opts:['Sprint Planning','Sprint Review','Daily Scrum','Solo en el cierre'], answer:2, explain:'El Daily Scrum combina transparencia (tablero), inspección (progreso) y adaptación (ajustes).' },
  { type:'scenario', q:'Un equipo tiene transparencia e inspección pero no se adapta. ¿Qué pasa?', opts:['Funciona parcialmente','El ciclo virtuoso se rompe completamente','Es aceptable','Mejora con el tiempo solo'], answer:1, explain:'Sin adaptación, inspeccionar no tiene sentido — el ciclo se rompe.' },
  { type:'mc', q:'¿Cuál es la diferencia entre inspección en Daily vs Retrospectiva?', opts:['No hay diferencia','Daily: producto / Retro: proceso','Daily: semanal / Retro: diaria','Daily: jefe / Retro: equipo'], answer:1, explain:'Daily inspecciona el progreso del producto, Retro inspecciona el proceso interno.' },
  { type:'tf', q:'En Scrum, el cambio es una ventaja competitiva.', answer:true, explain:'A diferencia de Waterfall, Scrum aprovecha el cambio en cada Sprint.' },
  { type:'classify', q:'Clasifica cada error con el pilar que rompe:', categories:['Transparencia','Inspección','Adaptación'], items:[{text:'Ocultar impedimentos',cat:'Transparencia'},{text:'Daily como reporte al jefe',cat:'Inspección'},{text:'No actualizar Backlog tras Review',cat:'Adaptación'}], explain:'Cada error tiene un impacto directo en un pilar específico.' },
  { type:'fill', q:'Lo que hace poderoso a Scrum es un equipo que confía en su información, aprende rápido y tiene el coraje de ______.', answer:'cambiar', explain:'El coraje de cambiar es la esencia de la adaptación.' },
  { type:'mc', q:'Si un pilar está roto, ¿qué pasa con los otros?', opts:['Funcionan normal','Compensan la falla','Pierden su efectividad','Se fortalecen'], answer:2, explain:'Los pilares son un sistema: si uno falla, los demás pierden efectividad.' },
  { type:'tf', q:'Los pilares son el ADN del empirismo en Scrum.', answer:true, explain:'Son los cimientos del framework, no adornos.' },
  { type:'scenario', q:'¿Qué pasa si el equipo detecta un problema pero no puede adaptarse dentro del Sprint?', opts:['Se ignora','Se documenta en el Backlog y se prioriza','Se cancela el Sprint','Se culpa a alguien'], answer:1, explain:'Se documenta como ítem de mejora y se prioriza en el siguiente Sprint Planning. La decisión debe ser consciente.' },
  { type:'sort', q:'Ordena el ciclo virtuoso:', items:['La Transparencia hace visible la realidad','La Inspección detecta desviaciones','La Adaptación corrige y genera aprendizajes','Se necesita más Transparencia'], explain:'Es un ciclo continuo que se repite cada Sprint.' }
];

// ===== FLASHCARDS =====
export const FLASHCARDS = [
  { front:'¿Qué es el control de proceso empírico?', back:'Tomar decisiones basadas en observación y experimentación real, no en predicciones.' },
  { front:'¿Cuáles son los 3 pilares de Scrum?', back:'Transparencia, Inspección y Adaptación.' },
  { front:'¿Qué significa Transparencia?', back:'Todo el proceso y trabajo deben ser visibles para todos los responsables del resultado.' },
  { front:'Frase clave: Transparencia', back:'"Todos saben qué está pasando."' },
  { front:'¿Qué herramientas garantizan la Transparencia?', back:'Tablero Scrum, Burndown Chart, Product Backlog visible, Definición de "Hecho" (DoD), Sprint Goal.' },
  { front:'¿Qué significa Inspección?', back:'Revisar frecuentemente los artefactos y el progreso para detectar desviaciones indeseadas.' },
  { front:'Frase clave: Inspección', back:'"Revisamos con honestidad y frecuencia."' },
  { front:'¿Cuáles son los 4 eventos de Inspección?', back:'Daily Scrum (15 min), Sprint Planning, Sprint Review, Retrospectiva.' },
  { front:'¿Qué se inspecciona en el Daily Scrum?', back:'El progreso hacia el Sprint Goal: ¿qué hice ayer?, ¿qué haré hoy?, ¿tengo impedimentos?' },
  { front:'¿Qué se inspecciona en la Retrospectiva?', back:'El proceso interno del equipo: cómo trabajamos, qué salió bien, qué mejorar.' },
  { front:'¿Qué significa Adaptación?', back:'Cuando se detecta algo que no funciona, el equipo debe ajustarse lo antes posible.' },
  { front:'Frase clave: Adaptación', back:'"Actuamos sobre lo que aprendemos."' },
  { front:'¿Qué se puede adaptar en Scrum?', back:'Proceso de trabajo, prioridades del Backlog, diseño técnico, dinámica y roles del equipo.' },
  { front:'Waterfall vs Scrum: Cambios', back:'Waterfall: cambios costosos al final. Scrum: cambio como ventaja competitiva cada Sprint.' },
  { front:'¿Qué es el Ciclo Virtuoso?', back:'Transparencia → permite → Inspección → impulsa → Adaptación → exige → más Transparencia. Se repite cada Sprint.' },
  { front:'¿Qué pasa si falla un pilar?', back:'Los otros dos pierden su efectividad. Son un sistema, no una lista de verificación.' },
  { front:'¿En qué evento convergen los 3 pilares?', back:'El Daily Scrum: tablero transparente, inspección del progreso, adaptación si hay bloqueos.' },
  { front:'Error: Transparencia rota', back:'Tablero desactualizado, ocultar impedimentos, DoD ambigua o no compartida.' },
  { front:'Error: Inspección rota', back:'Daily como reporte al jefe, Reviews sin stakeholders, Retros sin plan de acción.' },
  { front:'Error: Adaptación rota', back:'Detectar problemas pero no actuar, resistencia al cambio, no actualizar Backlog tras Review.' },
  { front:'Regla de oro de los pilares', back:'Si un pilar está roto, los otros dos pierden su efectividad. Los tres deben operar juntos.' },
  { front:'¿Qué hace poderoso a Scrum?', back:'Un equipo que confía en su información, aprende rápido y tiene el coraje de cambiar.' }
];

// ===== LEVEL NAMES =====
export const LEVELS = [
  { name:'Novato', minXP:0, icon:'🌱' },
  { name:'Aprendiz', minXP:150, icon:'📗' },
  { name:'Practicante', minXP:400, icon:'🎯' },
  { name:'Experto', minXP:700, icon:'🏅' },
  { name:'Maestro Scrum', minXP:1000, icon:'🏆' }
];
