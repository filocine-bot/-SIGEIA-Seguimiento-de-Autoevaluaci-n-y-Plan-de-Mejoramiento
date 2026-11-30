/**
 * SIGEIA · Crea la hoja «CALENDARIO DE ACTIVIDADES» del PMI por gestiones
 * I.E. Alfonso Spath Spath · Cereté, Córdoba · Guía 34 (MEN, 2026)
 *
 * Cómo usarlo (en el mismo proyecto de Apps Script del formulario):
 * 1. A la izquierda, junto a «Archivos», pulse «+» → «Secuencia de comandos» y llámelo «Calendario».
 * 2. Borre lo que aparece, pegue TODO este código y guarde.
 * 3. Arriba, elija la función «crearCalendarioActividades» y pulse «Ejecutar».
 * 4. En «Registro de ejecución» aparece el enlace de la hoja.
 * 5. Comparta la hoja: a los responsables de cada gestión como «Editor» (por correo), y en
 *    «Acceso general» → «Cualquier persona con el enlace» · «Lector», para que SIGEIA la lea.
 * Cambie ANIO_CAL si el calendario es de otro año.
 */
const ANIO_CAL = 2027;
const AREAS_CAL = ["Gestión directiva y estratégica", "Gestión académica y pedagógica",
  "Gestión administrativa y financiera", "Gestión de la comunidad"];
const PROCESOS_CAL = ["Direccionamiento y gestión estratégica", "Gobierno escolar, instancias y otros mecanismos de participación", "Cultura institucional", "Ambiente y clima escolar", "Estrategias para el bienestar y la permanencia de estudiantes", "Diseño pedagógico", "Prácticas pedagógicas y gestión de aula", "Acompañamiento y seguimiento académico", "Apoyo al proceso de gestión de la cobertura educativa", "Administración de la planta física y de los recursos", "Talento humano", "Apoyo financiero y contable", "Accesibilidad", "Proyección a la comunidad", "Participación y convivencia"];
const COLORES_AREA = ["#D9EFE2", "#F7E1E1", "#DCE8F5", "#FBEFD5"];
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function crearCalendarioActividades() {
  const N = 300; // filas disponibles
  const ss = SpreadsheetApp.create("Calendario de actividades " + ANIO_CAL + " · PMI · I.E. Alfonso Spath Spath");

  // ---------- Hoja 1: Actividades ----------
  const sh = ss.getSheets()[0];
  sh.setName("Actividades");
  const H = ["N.º", "Área de gestión", "Proceso", "Objetivo del PMI", "Actividad", "Responsable",
    "Fecha de inicio", "Fecha de finalización", "Estado", "% de avance",
    "Evidencia (documento o enlace)", "Observaciones de seguimiento", "Última revisión"];
  sh.getRange(1, 1, 1, H.length).setValues([H]).setFontWeight("bold").setBackground("#006B35")
    .setFontColor("#FFFFFF").setWrap(true).setVerticalAlignment("middle");
  sh.setFrozenRows(1);
  [6, 26, 30, 40, 44, 24, 14, 14, 14, 11, 34, 40, 14].forEach(function (w, i) { sh.setColumnWidth(i + 1, w * 7); });
  sh.setRowHeight(1, 42);

  sh.getRange(2, 2, N).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(AREAS_CAL, true).setHelpText("Escoja el área de gestión.").build());
  sh.getRange(2, 3, N).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(PROCESOS_CAL, true).setAllowInvalid(false).setHelpText("Proceso de la Guía 34 (2026) al que aporta la actividad.").build());
  sh.getRange(2, 7, N, 2).setDataValidation(SpreadsheetApp.newDataValidation().requireDate()
    .setHelpText("Escriba una fecha (año-mes-día) o elíjala en el calendario.").build()).setNumberFormat("yyyy-mm-dd");
  sh.getRange(2, 10, N).setDataValidation(SpreadsheetApp.newDataValidation().requireNumberBetween(0, 1)
    .setHelpText("Avance entre 0 % y 100 %. Escriba por ejemplo 50%.").build()).setNumberFormat("0%");
  sh.getRange(2, 13, N).setNumberFormat("yyyy-mm-dd");

  // Estado automático según fechas y avance
  const f = [];
  for (let r = 2; r <= N + 1; r++) {
    f.push(['=IF(E' + r + '="","",IF(N(J' + r + ')>=1,"Cumplida",IF(AND(H' + r + '<>"",H' + r + '<TODAY()),"Atrasada",IF(AND(G' + r + '<>"",G' + r + '<=TODAY()),"En ejecución","Programada"))))']);
  }
  sh.getRange(2, 9, N).setFormulas(f).setFontWeight("bold");
  sh.getRange(2, 1, N, H.length).setWrap(true).setVerticalAlignment("top");

  const est = sh.getRange(2, 9, N);
  const reglas = [["Cumplida", "#CDE8D5", "#006B35"], ["Atrasada", "#F6D0D0", "#A83030"],
    ["En ejecución", "#FBEFD5", "#8A5A00"], ["Programada", "#ECEFF1", "#37474F"]].map(function (x) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(x[0]).setBackground(x[1]).setFontColor(x[2]).setRanges([est]).build();
  });
  AREAS_CAL.forEach(function (a, i) {
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$B2="' + a + '"')
      .setBackground(COLORES_AREA[i]).setRanges([sh.getRange(2, 2, N)]).build());
  });
  sh.setConditionalFormatRules(reglas);

  // Fila de ejemplo
  sh.getRange(2, 1, 1, 8).setValues([[1, AREAS_CAL[0], "Ambiente y clima escolar",
    "EJEMPLO (borrar): Actualizar y apropiar el Manual de Convivencia",
    "Socializar el Manual de Convivencia por grados", "Comité Escolar de Convivencia",
    new Date(ANIO_CAL, 1, 15), new Date(ANIO_CAL, 2, 31)]]);
  sh.getRange(2, 10).setValue(0);

  // ---------- Hoja 2: Calendario (diagrama de Gantt) ----------
  const cal = ss.insertSheet("Calendario");
  const HC = ["N.º", "Área de gestión", "Actividad", "Responsable"].concat(MESES);
  cal.getRange(1, 1, 1, HC.length).setValues([HC]).setFontWeight("bold").setBackground("#006B35")
    .setFontColor("#FFFFFF").setHorizontalAlignment("center").setWrap(true);
  cal.setFrozenRows(1); cal.setFrozenColumns(4);
  [6, 26, 44, 22].forEach(function (w, i) { cal.setColumnWidth(i + 1, w * 7); });
  for (let m = 5; m <= 16; m++) cal.setColumnWidth(m, 44);
  const fc = [];
  for (let r = 2; r <= N + 1; r++) {
    const fila = ['=IF(Actividades!E' + r + '="","",Actividades!A' + r + ')',
      '=IF(Actividades!E' + r + '="","",Actividades!B' + r + ')',
      '=IF(Actividades!E' + r + '="","",Actividades!E' + r + ')',
      '=IF(Actividades!E' + r + '="","",Actividades!F' + r + ')'];
    for (let m = 1; m <= 12; m++) {
      fila.push('=IF(OR(Actividades!$G' + r + '="",Actividades!$H' + r + '=""),"",IF(AND(Actividades!$G' + r + '<=EOMONTH(DATE(' + ANIO_CAL + ',' + m + ',1),0),Actividades!$H' + r + '>=DATE(' + ANIO_CAL + ',' + m + ',1)),"●",""))');
    }
    fc.push(fila);
  }
  cal.getRange(2, 1, N, HC.length).setFormulas(fc).setVerticalAlignment("middle");
  cal.getRange(2, 5, N, 12).setHorizontalAlignment("center");
  const rc = [];
  const fuertes = ["#00A848", "#A83030", "#2F6FB0", "#C9A227"];
  AREAS_CAL.forEach(function (a, i) {
    rc.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(E2="●",$B2="' + a + '")')
      .setBackground(fuertes[i]).setFontColor(fuertes[i]).setRanges([cal.getRange(2, 5, N, 12)]).build());
  });
  cal.setConditionalFormatRules(rc);

  // ---------- Hoja 3: Resumen por gestión ----------
  const res = ss.insertSheet("Resumen");
  res.getRange(1, 1).setValue("Seguimiento del PMI " + ANIO_CAL + " por área de gestión").setFontWeight("bold").setFontSize(13);
  const HR = ["Área de gestión", "Actividades", "Cumplidas", "En ejecución", "Programadas", "Atrasadas", "Avance promedio"];
  res.getRange(3, 1, 1, HR.length).setValues([HR]).setFontWeight("bold").setBackground("#006B35").setFontColor("#FFFFFF").setWrap(true);
  AREAS_CAL.forEach(function (a, i) {
    const r = 4 + i;
    res.getRange(r, 1).setValue(a);
    res.getRange(r, 2, 1, 6).setFormulas([[
      '=COUNTIFS(Actividades!B:B,A' + r + ',Actividades!E:E,"<>")',
      '=COUNTIFS(Actividades!B:B,A' + r + ',Actividades!I:I,"Cumplida")',
      '=COUNTIFS(Actividades!B:B,A' + r + ',Actividades!I:I,"En ejecución")',
      '=COUNTIFS(Actividades!B:B,A' + r + ',Actividades!I:I,"Programada")',
      '=COUNTIFS(Actividades!B:B,A' + r + ',Actividades!I:I,"Atrasada")',
      '=IFERROR(AVERAGEIFS(Actividades!J:J,Actividades!B:B,A' + r + ',Actividades!E:E,"<>"),0)']]);
  });
  res.getRange(8, 1).setValue("Institución").setFontWeight("bold");
  res.getRange(8, 2, 1, 5).setFormulas([["=SUM(B4:B7)", "=SUM(C4:C7)", "=SUM(D4:D7)", "=SUM(E4:E7)", "=SUM(F4:F7)"]]).setFontWeight("bold");
  res.getRange(8, 7).setFormula('=IFERROR(AVERAGEIFS(Actividades!J:J,Actividades!E:E,"<>"),0)').setFontWeight("bold");
  res.getRange(4, 7, 5).setNumberFormat("0%");
  res.getRange(10, 1).setValue("Actividades activas por mes").setFontWeight("bold");
  res.getRange(11, 1, 1, 13).setValues([["Área de gestión"].concat(MESES)]).setFontWeight("bold").setBackground("#006B35").setFontColor("#FFFFFF");
  AREAS_CAL.forEach(function (a, i) {
    const r = 12 + i, fila = [];
    for (let m = 1; m <= 12; m++) {
      fila.push('=COUNTIFS(Actividades!$B:$B,$A' + r + ',Actividades!$G:$G,"<="&EOMONTH(DATE(' + ANIO_CAL + ',' + m + ',1),0),Actividades!$H:$H,">="&DATE(' + ANIO_CAL + ',' + m + ',1))');
    }
    res.getRange(r, 1).setValue(a);
    res.getRange(r, 2, 1, 12).setFormulas([fila]).setHorizontalAlignment("center");
  });
  res.setColumnWidth(1, 260); for (let c = 2; c <= 13; c++) res.setColumnWidth(c, 70);

  ss.setActiveSheet(sh);
  Logger.log("CALENDARIO DE ACTIVIDADES (pegar en SIGEIA → Conectar calendario): " + ss.getUrl());
  Logger.log("Último paso: Compartir → editores por correo y «Cualquier persona con el enlace» · Lector.");
}
