// Plain-language reading of four common blood results, using mainstream
// thresholds (WHO anaemia thresholds; ADA glucose and HbA1c criteria). Ranges
// vary by laboratory, age and method, and one result is never a diagnosis.

export type TestId = 'hb' | 'pcv' | 'glucose' | 'hba1c';
export type Unit = 'g/dL' | 'g/L' | '%' | 'L/L' | 'mg/dL' | 'mmol/L' | 'mmol/mol';
export type Sex = 'female' | 'male';
export type Pregnancy = 'no' | 'first-third' | 'second';

export type LabLang = 'en' | 'es';
const tx = (lang: LabLang | undefined, en: string, es: string) => (lang === 'es' ? es : en);

export const TESTS: { id: TestId; label: string; labelEs: string; units: Unit[] }[] = [
  { id: 'hb', label: 'Haemoglobin (Hb)', labelEs: 'Hemoglobina (Hb)', units: ['g/dL', 'g/L'] },
  { id: 'pcv', label: 'Packed cell volume (PCV) / haematocrit', labelEs: 'Hematocrito (PCV)', units: ['%', 'L/L'] },
  { id: 'glucose', label: 'Fasting blood glucose', labelEs: 'Glucosa en ayunas', units: ['mg/dL', 'mmol/L'] },
  { id: 'hba1c', label: 'HbA1c', labelEs: 'HbA1c (hemoglobina glicosilada)', units: ['%', 'mmol/mol'] },
];

// ---- unit conversions ----
export const hbToGdl = (v: number, u: Unit) => (u === 'g/L' ? v / 10 : v);
export const gdlToGl = (v: number) => v * 10;
export const pcvToPercent = (v: number, u: Unit) => (u === 'L/L' ? v * 100 : v);
export const percentToFraction = (v: number) => v / 100;
export const MGDL_PER_MMOL = 18.016;
export const glucoseToMgdl = (v: number, u: Unit) => (u === 'mmol/L' ? v * MGDL_PER_MMOL : v);
export const mgdlToMmol = (v: number) => v / MGDL_PER_MMOL;
// NGSP (%) <-> IFCC (mmol/mol): IFCC = (NGSP - 2.15) x 10.929
export const hba1cToPercent = (v: number, u: Unit) => (u === 'mmol/mol' ? v / 10.929 + 2.15 : v);
export const percentToMmolMol = (v: number) => (v - 2.15) * 10.929;

// ---- results ----
export type Category = 'normal' | 'info' | 'attention' | 'concern' | 'urgent';

export interface LabResult {
  category: Category;
  headline: string;
  details: string[];
  /** The same value in the other unit, for readers comparing labs. */
  alsoShown: string;
  /** The range the value was compared against, as text. */
  rangeText: string;
}
export type LabOutcome = LabResult | { error: string };

const r1 = (n: number) => (Math.round(n * 10) / 10).toString();
const r2 = (n: number) => (Math.round(n * 100) / 100).toString();

export interface LabInput { test: TestId; value: number; unit: Unit; sex: Sex; pregnancy: Pregnancy; lang?: LabLang }

export function assessLab(i: LabInput): LabOutcome {
  const { test, value, lang } = i;
  const T = (en: string, es: string) => tx(lang, en, es);
  if (!Number.isFinite(value) || value <= 0) return { error: T('Enter your result as a number above zero.', 'Indica tu resultado como un número mayor que cero.') };
  if (!TESTS.find(t => t.id === test)?.units.includes(i.unit)) return { error: T('That unit does not match the test.', 'Esa unidad no corresponde a la prueba.') };
  switch (test) {
    case 'hb': return assessHb(i);
    case 'pcv': return assessPcv(i);
    case 'glucose': return assessGlucose(i);
    case 'hba1c': return assessHba1c(i);
  }
}

function assessHb({ value, unit, sex, pregnancy, lang }: LabInput): LabOutcome {
  const T = (en: string, es: string) => tx(lang, en, es);
  const hb = hbToGdl(value, unit);
  if (hb < 3 || hb > 25) return { error: T('That haemoglobin looks outside the possible range. Check the number and the unit (g/dL or g/L).', 'Esa hemoglobina parece fuera de lo posible. Revisa el número y la unidad (g/dL o g/L).') };
  const pregnant = sex === 'female' && pregnancy !== 'no';
  const threshold = pregnant ? (pregnancy === 'second' ? 10.5 : 11.0) : sex === 'female' ? 12.0 : 13.0;
  const rangeText = pregnant
    ? T(`WHO: anaemia in pregnancy is below ${r1(threshold)} g/dL (${pregnancy === 'second' ? 'second' : 'first and third'} trimester)`, `OMS: la anemia en el embarazo es por debajo de ${r1(threshold)} g/dL (${pregnancy === 'second' ? 'segundo trimestre' : 'primer y tercer trimestre'})`)
    : T(`WHO: anaemia is below ${r1(threshold)} g/dL for ${sex === 'female' ? 'non-pregnant women' : 'men'} aged 15 and over`, `OMS: la anemia es por debajo de ${r1(threshold)} g/dL en ${sex === 'female' ? 'mujeres no embarazadas' : 'hombres'} de 15 años o más`);
  const alsoShown = unit === 'g/dL' ? `${r1(hb)} g/dL = ${r1(gdlToGl(hb))} g/L` : `${r1(value)} g/L = ${r1(hb)} g/dL`;

  if (hb >= threshold) {
    return { category: 'normal', headline: T('At or above the WHO anaemia threshold', 'En el umbral de anemia de la OMS o por encima'), alsoShown, rangeText, details: [T('This is not in the anaemia range. Haemoglobin that is well above the usual range for your sex is also worth mentioning to a clinician.', 'No está en el rango de anemia. Una hemoglobina muy por encima del rango habitual para tu sexo también conviene comentarla con un profesional.'), T('A normal haemoglobin does not rule out low iron stores, which a ferritin test can show.', 'Una hemoglobina normal no descarta que las reservas de hierro estén bajas, algo que puede mostrar un análisis de ferritina.')] };
  }
  const severity = pregnant ? (hb < 7 ? 'severe' : hb < 10 ? 'moderate' : 'mild') : (hb < 8 ? 'severe' : hb < 11 ? 'moderate' : 'mild');
  const details = [T('Anaemia means fewer or smaller red blood cells, or less haemoglobin. Common causes are low iron, blood loss (including heavy periods), and not enough vitamin B12 or folate, and the cause needs finding.', 'La anemia significa menos glóbulos rojos, o más pequeños, o menos hemoglobina. Las causas habituales son poco hierro, pérdida de sangre (incluidas las reglas abundantes) y falta de vitamina B12 o folato, y hay que buscar la causa.')];
  if (severity === 'severe') {
    details.push(T('This is in the severe range. See a clinician promptly, and get urgent help if you are breathless at rest, have chest pain, feel faint, or have a racing heart.', 'Está en el rango grave. Acude pronto a un profesional y busca ayuda urgente si te falta el aire en reposo, tienes dolor en el pecho, sensación de desmayo o el corazón muy acelerado.'));
    return { category: 'urgent', headline: T('Severe anaemia range (WHO)', 'Rango de anemia grave (OMS)'), alsoShown, rangeText, details };
  }
  details.push(severity === 'moderate'
    ? T('This is in the moderate range. Please see a clinician to find the cause and agree treatment. Do not start high-dose iron without advice if you are pregnant or unsure of the cause.', 'Está en el rango moderado. Acude a un profesional para buscar la causa y acordar el tratamiento. No empieces hierro en dosis altas sin consejo si estás embarazada o no conoces la causa.')
    : T('This is in the mild range. Mention it to a clinician, who may check iron and recommend food changes or a supplement.', 'Está en el rango leve. Coméntalo con un profesional, que puede revisar el hierro y recomendar cambios en la alimentación o un suplemento.'));
  const sevEs = severity === 'moderate' ? 'moderada' : 'leve';
  return { category: severity === 'moderate' ? 'concern' : 'attention', headline: lang === 'es' ? `Rango de anemia ${sevEs} (OMS)` : `${severity[0].toUpperCase()}${severity.slice(1)} anaemia range (WHO)`, alsoShown, rangeText, details };
}

function assessPcv({ value, unit, sex, pregnancy, lang }: LabInput): LabOutcome {
  const T = (en: string, es: string) => tx(lang, en, es);
  const pcv = pcvToPercent(value, unit);
  if (pcv < 10 || pcv > 70) return { error: T('That PCV looks outside the possible range. Check the number and the unit (% or L/L, for example 0.40).', 'Ese hematocrito parece fuera de lo posible. Revisa el número y la unidad (% o L/L, por ejemplo 0,40).') };
  const lo = sex === 'female' ? 36 : 41;
  const hi = sex === 'female' ? 46 : 53;
  const alsoShown = unit === '%' ? `${r1(pcv)}% = ${r2(percentToFraction(pcv))} L/L` : `${r2(value)} L/L = ${r1(pcv)}%`;
  const rangeText = T(`Typical adult range about ${lo} to ${hi}% for ${sex === 'female' ? 'women' : 'men'} (varies by lab)`, `Rango habitual en adultos: aproximadamente ${lo} a ${hi} % en ${sex === 'female' ? 'mujeres' : 'hombres'} (varía según el laboratorio)`);
  if (sex === 'female' && pregnancy !== 'no') {
    return { category: 'info', headline: T('Pregnancy changes the usual range', 'El embarazo cambia el rango habitual'), alsoShown, rangeText: T('Typical ranges shift in pregnancy as blood volume rises', 'Los rangos habituales cambian en el embarazo porque aumenta el volumen de sangre'), details: [T('PCV normally falls a little in pregnancy, so the adult range does not apply. Ask your midwife or doctor how to read it. Haemoglobin is the test usually used to check for anaemia in pregnancy.', 'El hematocrito suele bajar un poco en el embarazo, así que el rango de adultos no se aplica. Pregunta a tu matrona o médico cómo interpretarlo. La hemoglobina es la prueba que se usa habitualmente para comprobar la anemia en el embarazo.')] };
  }
  if (pcv < lo) return { category: pcv < lo - 6 ? 'concern' : 'attention', headline: T('Below the typical range', 'Por debajo del rango habitual'), alsoShown, rangeText, details: [T('A low PCV often goes with anaemia. Haemoglobin and iron tests help find the cause, so ask a clinician to review the full blood count.', 'Un hematocrito bajo suele ir con anemia. La hemoglobina y las pruebas de hierro ayudan a encontrar la causa; pide a un profesional que revise el hemograma completo.')] };
  if (pcv > hi) return { category: 'attention', headline: T('Above the typical range', 'Por encima del rango habitual'), alsoShown, rangeText, details: [T('A high PCV can come from dehydration, smoking, living at altitude, or other causes. Drink fluids, repeat the test, and ask a clinician if it stays high.', 'Un hematocrito alto puede deberse a deshidratación, tabaquismo, vivir en altura u otras causas. Bebe líquidos, repite la prueba y consulta a un profesional si sigue alto.')] };
  return { category: 'normal', headline: T('Within the typical range', 'Dentro del rango habitual'), alsoShown, rangeText, details: [T('Your lab\'s own reference range is the one to use. Ranges differ slightly between labs.', 'Lo que vale es el rango de referencia de tu propio laboratorio. Los rangos difieren un poco entre laboratorios.')] };
}

function assessGlucose({ value, unit, lang }: LabInput): LabOutcome {
  const T = (en: string, es: string) => tx(lang, en, es);
  const mg = glucoseToMgdl(value, unit);
  if (mg < 20 || mg > 1000) return { error: T('That glucose looks outside the possible range. Check the number and the unit (mg/dL or mmol/L).', 'Esa glucosa parece fuera de lo posible. Revisa el número y la unidad (mg/dL o mmol/L).') };
  const alsoShown = unit === 'mg/dL' ? `${r1(mg)} mg/dL = ${r1(mgdlToMmol(mg))} mmol/L` : `${r1(value)} mmol/L = ${Math.round(mg)} mg/dL`;
  const rangeText = T('ADA fasting criteria: normal below 100 mg/dL (5.6 mmol/L); 100 to 125 mg/dL (5.6 to 6.9 mmol/L) impaired fasting glucose; 126 mg/dL (7.0 mmol/L) or above in the diabetes range', 'Criterios de la ADA en ayunas: normal por debajo de 100 mg/dL (5,6 mmol/L); de 100 a 125 mg/dL (5,6 a 6,9 mmol/L) glucosa alterada en ayunas; 126 mg/dL (7,0 mmol/L) o más, rango de diabetes');
  const fasting = T('This applies to a fasting sample (no food or caloric drink for at least 8 hours). Random readings use different cut-offs.', 'Esto se aplica a una muestra en ayunas (sin comida ni bebidas con calorías durante al menos 8 horas). Las lecturas al azar usan otros límites.');
  if (mg >= 300) {
    return { category: 'urgent', headline: T('Very high', 'Muy alta'), alsoShown, rangeText, details: [T('A glucose this high needs medical advice today, especially with thirst, frequent urination, vomiting, drowsiness or confusion. Seek urgent care if you feel unwell.', 'Una glucosa tan alta requiere consejo médico hoy mismo, sobre todo si hay sed, ganas frecuentes de orinar, vómitos, somnolencia o confusión. Busca atención urgente si te encuentras mal.'), fasting] };
  }
  if (mg >= 126) {
    return { category: 'concern', headline: T('In the diabetes range', 'En el rango de diabetes'), alsoShown, rangeText, details: [T('One result is not a diagnosis: it is usually confirmed with a repeat test or an HbA1c. See a clinician soon to confirm and plan next steps.', 'Un solo resultado no es un diagnóstico: suele confirmarse con una prueba repetida o con la HbA1c. Acude pronto a un profesional para confirmarlo y planificar los siguientes pasos.'), fasting] };
  }
  if (mg >= 100) {
    return { category: 'attention', headline: T('Impaired fasting glucose (prediabetes range)', 'Glucosa alterada en ayunas (rango de prediabetes)'), alsoShown, rangeText, details: [T('This is above normal but below the diabetes range. It is a common early warning, and weight, activity and food choices can bring it down. Ask a clinician about repeat testing. Note: the WHO uses 110 mg/dL (6.1 mmol/L) as its lower limit for this range.', 'Está por encima de lo normal pero por debajo del rango de diabetes. Es un aviso temprano frecuente, y el peso, la actividad y la alimentación pueden hacerla bajar. Consulta a un profesional sobre repetir la prueba. Nota: la OMS usa 110 mg/dL (6,1 mmol/L) como límite inferior de este rango.'), fasting] };
  }
  if (mg < 70) {
    return { category: 'concern', headline: T('Low (below 70 mg/dL / 3.9 mmol/L)', 'Baja (por debajo de 70 mg/dL / 3,9 mmol/L)'), alsoShown, rangeText, details: [T('A low reading can come from long fasting or from diabetes medicines. If you feel shaky, sweaty, confused or faint, treat it as low blood sugar and get help. Ask a clinician if it happens again without a clear reason.', 'Una lectura baja puede deberse a un ayuno largo o a medicamentos para la diabetes. Si notas temblor, sudor, confusión o sensación de desmayo, trátalo como una bajada de azúcar y pide ayuda. Consulta a un profesional si se repite sin motivo claro.'), fasting] };
  }
  return { category: 'normal', headline: T('Normal fasting range', 'Rango normal en ayunas'), alsoShown, rangeText, details: [T('A normal result is reassuring, but it only shows one moment. Recheck as advised by a clinician if you have risk factors.', 'Un resultado normal tranquiliza, pero solo muestra un momento. Repítelo según indique un profesional si tienes factores de riesgo.'), fasting] };
}

function assessHba1c({ value, unit, lang }: LabInput): LabOutcome {
  const T = (en: string, es: string) => tx(lang, en, es);
  const pct = hba1cToPercent(value, unit);
  if (pct < 3 || pct > 20) return { error: T('That HbA1c looks outside the possible range. Check the number and the unit (% or mmol/mol).', 'Esa HbA1c parece fuera de lo posible. Revisa el número y la unidad (% o mmol/mol).') };
  const alsoShown = unit === '%' ? `${r1(pct)}% = ${Math.round(percentToMmolMol(pct))} mmol/mol` : `${Math.round(value)} mmol/mol = ${r1(pct)}%`;
  const rangeText = T('ADA: normal below 5.7% (39 mmol/mol); prediabetes 5.7 to 6.4% (39 to 47 mmol/mol); diabetes range 6.5% (48 mmol/mol) or above', 'ADA: normal por debajo de 5,7 % (39 mmol/mol); prediabetes de 5,7 a 6,4 % (39 a 47 mmol/mol); rango de diabetes 6,5 % (48 mmol/mol) o más');
  const note = T('HbA1c reflects the average over about 3 months. Anaemia, some inherited haemoglobin types and recent blood loss can make it unreliable.', 'La HbA1c refleja el promedio de unos 3 meses. La anemia, algunos tipos hereditarios de hemoglobina y una pérdida reciente de sangre pueden hacerla poco fiable.');
  if (pct >= 6.5) return { category: 'concern', headline: T('In the diabetes range', 'En el rango de diabetes'), alsoShown, rangeText, details: [T('One result is usually confirmed with a second test unless there are clear symptoms. See a clinician soon to confirm and plan care.', 'Un resultado suele confirmarse con una segunda prueba, salvo que haya síntomas claros. Acude pronto a un profesional para confirmarlo y planificar la atención.'), note] };
  if (pct >= 5.7) return { category: 'attention', headline: T('Prediabetes range', 'Rango de prediabetes'), alsoShown, rangeText, details: [T('This is above normal but below the diabetes range. Lifestyle changes can lower it and often prevent progression. Ask a clinician about follow-up testing.', 'Está por encima de lo normal pero por debajo del rango de diabetes. Los cambios en el estilo de vida pueden reducirla y a menudo evitan que avance. Consulta a un profesional sobre controles de seguimiento.'), note] };
  return { category: 'normal', headline: T('Normal range', 'Rango normal'), alsoShown, rangeText, details: [T('A normal HbA1c is reassuring. Testing again every few years is common, sooner if you have risk factors.', 'Una HbA1c normal tranquiliza. Es habitual repetirla cada pocos años, antes si tienes factores de riesgo.'), note] };
}
