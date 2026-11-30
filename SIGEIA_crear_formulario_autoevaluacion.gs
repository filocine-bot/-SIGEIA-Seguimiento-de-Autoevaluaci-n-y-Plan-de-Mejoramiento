/**
 * SIGEIA · Crea el formulario de AUTOEVALUACIÓN INSTITUCIONAL (Guía 34, MEN 2026)
 * I.E. Alfonso Spath Spath · Cereté, Córdoba
 *
 * Cómo usarlo:
 * 1. Entre a https://script.google.com con la cuenta institucional y cree un "Proyecto nuevo".
 * 2. Borre lo que aparece, pegue TODO este código y guarde (ícono de disquete).
 * 3. Arriba, elija la función "crearFormularioAutoevaluacion" y pulse "Ejecutar".
 * 4. Autorice los permisos que pide Google (formularios y hojas de cálculo). Marque TODAS las casillas.
 * 5. Abra "Registro de ejecución": allí aparecen los enlaces del formulario y de la hoja de respuestas.
 * 6. Abra la hoja de respuestas → Compartir → "Cualquier persona con el enlace" · "Lector".
 *
 * El formulario tiene una sección por gestión. Cada equipo escoge su gestión y valora
 * cada componente de 1 a 4, con las evidencias por proceso. Las respuestas quedan en una
 * hoja de Google que SIGEIA lee en línea.
 */

const GUIA34 = [
 {
  "area": "GESTIÓN DIRECTIVA Y ESTRATÉGICA",
  "corta": "Directiva",
  "procesos": [
   {
    "proceso": "Direccionamiento y gestión estratégica",
    "componentes": [
     "Construcción del Proyecto educativo institucional, en sus diversas denominaciones",
     "Misión, visión y metas institucionales",
     "Liderazgo y articulación institucional",
     "Gestión integral de riesgos socionaturales, naturales, antrópicos no intencionados y derivados del conflicto armado"
    ]
   },
   {
    "proceso": "Gobierno escolar, instancias y otros mecanismos de participación",
    "componentes": [
     "Consejo directivo",
     "Consejo académico",
     "Participación de estudiantes en el establecimiento educativo (Consejo de Estudiantes, personería y contraloría estudiantil, representantes al Consejo Directivo)",
     "Instancias de participación de las familias en la dirección del establecimiento educativo"
    ]
   },
   {
    "proceso": "Cultura institucional",
    "componentes": [
     "Comunicación y trabajo en equipo",
     "Identificación de buenas prácticas, experiencias significativas y de fomento CTEI lideradas por docentes",
     "Inducción a nuevos estudiantes"
    ]
   },
   {
    "proceso": "Ambiente y clima escolar",
    "componentes": [
     "Manual de Convivencia",
     "Comité Escolar de Convivencia",
     "Motivación hacia el aprendizaje, desarrollo del sentido de pertenencia y participación de estudiantes"
    ]
   },
   {
    "proceso": "Estrategias para el bienestar y la permanencia de estudiantes",
    "componentes": [
     "Gestión de la jornada escolar para la formación integral",
     "Servicios complementarios para el bienestar y la permanencia de los estudiantes"
    ]
   }
  ]
 },
 {
  "area": "GESTIÓN ACADÉMICA Y PEDAGÓGICA",
  "corta": "Académica",
  "procesos": [
   {
    "proceso": "Diseño pedagógico",
    "componentes": [
     "Enfoque Pedagógico y propósitos formativos",
     "Plan de Estudios",
     "Tiempo para el aprendizaje",
     "Planeación para el aprendizaje",
     "Evaluación para y del aprendizaje"
    ]
   },
   {
    "proceso": "Prácticas pedagógicas y gestión de aula",
    "componentes": [
     "Estrategias pedagógicas para el aprendizaje",
     "Mediación pedagógica con recursos para el aprendizaje y la enseñanza",
     "Gestión pedagógica del aula"
    ]
   },
   {
    "proceso": "Acompañamiento y seguimiento académico",
    "componentes": [
     "Uso pedagógico de la información para la formación integral",
     "Apoyo pedagógico a todas las personas sin excepción",
     "Seguimiento a los aprendizajes y trayectorias educativas"
    ]
   }
  ]
 },
 {
  "area": "GESTIÓN ADMINISTRATIVA Y FINANCIERA",
  "corta": "Administrativa",
  "procesos": [
   {
    "proceso": "Apoyo al proceso de gestión de la cobertura educativa",
    "componentes": [
     "Promoción, matrícula y novedades",
     "Gestión documental y archivo académico"
    ]
   },
   {
    "proceso": "Administración de la planta física y de los recursos",
    "componentes": [
     "Seguimiento al plan de mantenimiento de la planta física y al uso de los espacios",
     "Administración y aprovechamiento de equipos y recursos para el aprendizaje"
    ]
   },
   {
    "proceso": "Talento humano",
    "componentes": [
     "Apoyo a la gestión de planta de personal",
     "Mecanismos de seguimiento y evaluación de desempeño",
     "Desarrollo de capacidades del talento humano",
     "Bienestar del talento humano"
    ]
   },
   {
    "proceso": "Apoyo financiero y contable",
    "componentes": [
     "Gestión financiera y ejecución del Fondo de Servicios Educativos",
     "Implementación del proceso/estrategia de rendición de cuentas"
    ]
   }
  ]
 },
 {
  "area": "GESTIÓN DE LA COMUNIDAD",
  "corta": "Comunidad",
  "procesos": [
   {
    "proceso": "Accesibilidad",
    "componentes": [
     "Lectura de contexto con base en los problemas socialmente relevantes",
     "Atención educativa a grupos poblacionales diversos y de especial atención constitucional"
    ]
   },
   {
    "proceso": "Proyección a la comunidad",
    "componentes": [
     "Relaciones con el sector productivo, autoridades municipales, cooperantes internacionales y otras instituciones",
     "Procesos para fortalecer la alianza e interacción entre familias y escuela",
     "Uso de la planta física y de los medios"
    ]
   },
   {
    "proceso": "Participación y convivencia",
    "componentes": [
     "Participación de estudiantes",
     "Conocimiento y apropiación de la identidad institucional por parte de la comunidad educativa",
     "Participación de egresados"
    ]
   }
  ]
 }
];

const NIVELES = ["1 · Existencia", "2 · Pertinencia", "3 · Apropiación", "4 · Mejoramiento continuo"];
const AYUDA_ESCALA =
  "1 Existencia: acciones aisladas o iniciales. " +
  "2 Pertinencia: hay planeación articulada con el PEI. " +
  "3 Apropiación: la comunidad conoce y usa el proceso. " +
  "4 Mejoramiento continuo: hay seguimiento, evaluación y ajuste permanentes. " +
  "Marque un solo nivel por componente y solo con evidencia.";

function crearFormularioAutoevaluacion() {
  const anio = new Date().getFullYear();
  const form = FormApp.create("Autoevaluación institucional " + anio + " · I.E. Alfonso Spath Spath (Guía 34)");
  form.setDescription(
    "Autoevaluación institucional según la Guía 34 actualizada (MEN, 2026): 4 áreas de gestión, 15 procesos y 45 componentes. " +
    "Cada equipo diligencia la sección de su gestión. " + AYUDA_ESCALA);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);

  const sel = form.addListItem()
    .setTitle("Equipo de gestión que diligencia")
    .setHelpText("Escoja su gestión: el formulario lo llevará a la sección correspondiente.")
    .setRequired(true);

  const paginas = [];
  GUIA34.forEach(function (area, i) {
    const pb = form.addPageBreakItem()
      .setTitle(area.area)
      .setHelpText(AYUDA_ESCALA);
    if (i > 0) pb.setGoToPage(FormApp.PageNavigationType.SUBMIT); // al terminar la sección anterior, enviar
    paginas.push(pb);
    area.procesos.forEach(function (p) {
      form.addGridItem()
        .setTitle(p.proceso)
        .setHelpText("Valore cada componente del proceso (una opción por fila).")
        .setRows(p.componentes)
        .setColumns(NIVELES)
        .setRequired(true);
      form.addParagraphTextItem()
        .setTitle("Evidencias · " + p.proceso)
        .setHelpText("Para cada componente: documento, fecha y dónde reposa (Anexo 3 de la guía). Si valoró nivel 4, justifique el seguimiento y el ajuste.")
        .setRequired(true);
    });
  });

  sel.setChoices(GUIA34.map(function (area, i) { return sel.createChoice(area.area, paginas[i]); }));

  // Hoja de respuestas
  const ss = SpreadsheetApp.create("Respuestas · Autoevaluación institucional " + anio + " · I.E. Alfonso Spath Spath");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(3000);
  const hojas = SpreadsheetApp.openById(ss.getId()).getSheets();
  let resp = hojas.find(function (h) { return h.getFormUrl(); }) || hojas[0];
  hojas.forEach(function (h) { if (h.getSheetId() !== resp.getSheetId() && hojas.length > 1) { try { ss.deleteSheet(h); } catch (e) {} } });

  // Para que SIGEIA lea la hoja: abra la hoja de respuestas → Compartir →
  // Acceso general: "Cualquier persona con el enlace" · Rol: "Lector".

  const urlHoja = "https://docs.google.com/spreadsheets/d/" + ss.getId() + "/edit#gid=" + resp.getSheetId();
  Logger.log("FORMULARIO para compartir con los equipos: " + form.getPublishedUrl());
  Logger.log("Edición del formulario: " + form.getEditUrl());
  Logger.log("HOJA DE RESPUESTAS (pegar en SIGEIA → Conectar hoja de Google): " + urlHoja);
  Logger.log("Último paso: abra la hoja → Compartir → Cualquier persona con el enlace · Lector.");
}
