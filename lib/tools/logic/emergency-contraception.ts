// Which emergency contraception options are still possible, by time since sex.
// Windows follow the product licences used by NHS / FSRH guidance.

export type EcId = 'copper-iud' | 'ulipristal' | 'levonorgestrel';

export interface EcInput {
  hoursSince: number;
  weightKg?: number | null;
  bmi?: number | null;
}

export interface EcOption {
  id: EcId;
  name: string;
  windowHours: number;
  available: boolean;
  /** Hours left in the licensed window (0 when it has passed). */
  hoursLeft: number;
  effectiveness: string;
  notes: string[];
}

export interface EcResult {
  valid: boolean;
  hoursSince: number;
  /** True if any option is still within its window. */
  anyAvailable: boolean;
  /** True when weight above 70 kg or BMI above 26 was entered. */
  higherWeight: boolean;
  headline: string;
  options: EcOption[];
  general: string[];
}

export const EC_WINDOWS: Record<EcId, number> = { 'copper-iud': 120, ulipristal: 120, levonorgestrel: 72 };
export const HIGHER_WEIGHT_KG = 70;
export const HIGHER_BMI = 26;

export const hoursBetween = (thenMs: number, nowMs: number) => (nowMs - thenMs) / 3_600_000;

export function assessEmergencyContraception(input: EcInput): EcResult {
  const h = input.hoursSince;
  const valid = Number.isFinite(h) && h >= 0;
  const higherWeight = (Number(input.weightKg) > HIGHER_WEIGHT_KG) || (Number(input.bmi) > HIGHER_BMI);
  const left = (id: EcId) => Math.max(0, Math.round((EC_WINDOWS[id] - h) * 10) / 10);
  const ok = (id: EcId) => valid && h <= EC_WINDOWS[id];

  const iudNotes = ['Fitted by a trained clinician, so call a sexual health clinic, GP or family planning service now.', 'Can also be kept as ongoing contraception for years.'];
  const upaNotes = [
    'Taken as one tablet. It can be less affected by body weight than levonorgestrel.',
    'It can make hormonal contraception less effective: wait 5 days before starting or restarting it, and use condoms in that time and as advised after.',
    'If you are breastfeeding, the usual advice is to pause for about a week. Ask the pharmacist.',
  ];
  const lngNotes = ['Taken as one tablet. Works best the sooner it is taken.', 'Safe to use while breastfeeding.'];
  if (higherWeight) lngNotes.push('Levonorgestrel may work less well at a weight above 70 kg or a BMI above 26. Ulipristal or the copper IUD is usually preferred. If levonorgestrel is the only option, a pharmacist or clinician can advise whether it suits you.');

  const options: EcOption[] = [
    { id: 'copper-iud', name: 'Copper IUD (coil)', windowHours: 120, available: ok('copper-iud'), hoursLeft: left('copper-iud'), effectiveness: 'Most effective option', notes: iudNotes },
    { id: 'ulipristal', name: 'Ulipristal acetate pill', windowHours: 120, available: ok('ulipristal'), hoursLeft: left('ulipristal'), effectiveness: 'Effective pill, often preferred over levonorgestrel', notes: upaNotes },
    { id: 'levonorgestrel', name: 'Levonorgestrel pill', windowHours: 72, available: ok('levonorgestrel'), hoursLeft: left('levonorgestrel'), effectiveness: higherWeight ? 'May be less effective at higher body weight' : 'Effective pill, works best taken early', notes: lngNotes },
  ];

  const anyAvailable = options.some(o => o.available);
  let headline: string;
  if (!valid) headline = 'Enter how many hours ago it happened.';
  else if (h <= 72) headline = 'All three options are possible. Get one as soon as you can.';
  else if (h <= 120) headline = 'The copper IUD and ulipristal are still possible. Levonorgestrel is past its usual 72-hour window.';
  else headline = 'This is past the usual 5-day window, but speak to a clinic today. A copper IUD can sometimes still be fitted, and you may need a pregnancy test.';

  const general = [
    'Sooner is better. Each hour matters most for the pills.',
    'Emergency pills do not protect you if you have sex again in the same cycle. Use condoms or another method until your next period.',
    'Take a pregnancy test about 3 weeks after the sex, or sooner if your period is more than 7 days late, unusually light or short, or you have lower abdominal pain.',
    'Some medicines make the pills less effective: rifampicin and some epilepsy medicines, and the herbal remedy St John\'s wort. Tell the pharmacist what you take.',
    'If you vomit within 3 hours of taking a pill, ask a pharmacist or clinic whether you need another.',
    'If you are worried about infections, a sexual health check is also a good idea.',
  ];
  return { valid, hoursSince: h, anyAvailable, higherWeight, headline, options, general };
}

// ---- Spanish wording (same decisions as the English text above) ----
export interface EcTextEs { headline: string; options: { name: string; effectiveness: string; notes: string[] }[]; general: string[] }

export function ecTextEs(r: EcResult): EcTextEs {
  const h = r.hoursSince;
  let headline: string;
  if (!r.valid) headline = 'Indica cuántas horas han pasado.';
  else if (h <= 72) headline = 'Las tres opciones son posibles. Consigue una cuanto antes.';
  else if (h <= 120) headline = 'El DIU de cobre y el ulipristal aún son posibles. El levonorgestrel ya pasó su plazo habitual de 72 horas.';
  else headline = 'Ya pasó el plazo habitual de 5 días, pero consulta hoy con un centro sanitario. A veces aún se puede colocar un DIU de cobre y puede que necesites una prueba de embarazo.';
  const lng = ['Se toma en una sola pastilla. Funciona mejor cuanto antes se tome.', 'Es compatible con la lactancia.'];
  if (r.higherWeight) lng.push('El levonorgestrel puede funcionar peor con un peso superior a 70 kg o un IMC superior a 26. Suele preferirse el ulipristal o el DIU de cobre. Si el levonorgestrel es la única opción, un farmacéutico o un profesional sanitario puede orientarte sobre si te conviene.');
  const text: Record<EcId, { name: string; effectiveness: string; notes: string[] }> = {
    'copper-iud': {
      name: 'DIU de cobre',
      effectiveness: 'La opción más eficaz',
      notes: ['Lo coloca un profesional con formación, así que llama ahora a un centro de salud sexual, a tu médico o a planificación familiar.', 'También puede quedarse como anticoncepción continua durante años.'],
    },
    ulipristal: {
      name: 'Pastilla de acetato de ulipristal',
      effectiveness: 'Pastilla eficaz, a menudo preferida al levonorgestrel',
      notes: [
        'Se toma en una sola pastilla. El peso corporal puede afectarle menos que al levonorgestrel.',
        'Puede reducir la eficacia de la anticoncepción hormonal: espera 5 días antes de empezar o reanudarla y usa preservativo durante ese tiempo y según te indiquen después.',
        'Si das el pecho, lo habitual es hacer una pausa de aproximadamente una semana. Pregunta al farmacéutico.',
      ],
    },
    levonorgestrel: {
      name: 'Pastilla de levonorgestrel',
      effectiveness: r.higherWeight ? 'Puede ser menos eficaz con un peso corporal mayor' : 'Pastilla eficaz, funciona mejor si se toma pronto',
      notes: lng,
    },
  };
  const general = [
    'Cuanto antes, mejor. Cada hora cuenta, sobre todo con las pastillas.',
    'Las pastillas de emergencia no te protegen si vuelves a tener relaciones en el mismo ciclo. Usa preservativo u otro método hasta tu próxima regla.',
    'Hazte una prueba de embarazo unas 3 semanas después de la relación, o antes si la regla se retrasa más de 7 días, es inusualmente escasa o corta, o tienes dolor en la parte baja del abdomen.',
    'Algunos medicamentos reducen la eficacia de las pastillas: la rifampicina, algunos medicamentos para la epilepsia y la hierba de San Juan. Dile al farmacéutico lo que tomas.',
    'Si vomitas en las 3 horas siguientes a tomar la pastilla, pregunta en una farmacia o centro sanitario si necesitas otra dosis.',
    'Si te preocupan las infecciones, conviene además una revisión de salud sexual.',
  ];
  return { headline, options: r.options.map(o => text[o.id]), general };
}
