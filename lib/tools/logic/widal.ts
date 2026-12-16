// Plain-language reading of Widal titres. The Widal test has limited accuracy,
// so this is a rough band, not a diagnosis. Cut-offs differ by lab and region.

export const TITRES = [20, 40, 80, 160, 320, 640] as const;
export type Titre = (typeof TITRES)[number];
export const titreLabel = (t: number) => `1:${t}`;

export type Band = 'low' | 'borderline' | 'raised';

export interface WidalResult {
  band: Band;
  headline: string;
  points: string[];
  /** True when fever has lasted under a week, when the test can still be negative. */
  early: boolean;
  /** True when fever has lasted more than 3 days. */
  longFever: boolean;
}

export function widalBand(o: number, h: number): Band {
  if (o >= 160) return 'raised';
  if (o === 80 || h >= 160) return 'borderline';
  return 'low';
}

export function interpretWidal(o: number, h: number, feverDays: number | null, lang: 'en' | 'es' = 'en'): WidalResult {
  const T = (en: string, es: string) => (lang === 'es' ? es : en);
  const band = widalBand(o, h);
  const points: string[] = [];
  const early = feverDays !== null && feverDays < 7;
  const longFever = feverDays !== null && feverDays > 3;

  if (band === 'raised') {
    points.push(T(`An O titre of ${titreLabel(o)} is at or above the level many labs treat as suggestive of typhoid exposure. It does not confirm typhoid.`, `Un título O de ${titreLabel(o)} está en el nivel que muchos laboratorios consideran sugestivo de exposición a la fiebre tifoidea, o por encima. No confirma la enfermedad.`));
    if (h >= 160) points.push(T('A raised H titre on its own is often from an old infection or vaccination, but together with a raised O titre it is more noticeable.', 'Un título H elevado por sí solo suele deberse a una infección antigua o a una vacuna, pero junto con un título O elevado llama más la atención.'));
  } else if (band === 'borderline') {
    points.push(o === 80
      ? T(`An O titre of ${titreLabel(o)} is in a grey zone: it can be a low background level or an early rise.`, `Un título O de ${titreLabel(o)} está en una zona gris: puede ser un nivel de fondo bajo o un aumento inicial.`)
      : T(`A raised H titre (${titreLabel(h)}) with a low O titre often reflects an old infection or vaccination rather than a current illness.`, `Un título H elevado (${titreLabel(h)}) con un título O bajo suele reflejar una infección antigua o una vacuna, más que una enfermedad actual.`));
  } else {
    points.push(T('Both titres are low. That makes recent typhoid less likely, but it does not rule it out.', 'Ambos títulos son bajos. Eso hace menos probable una fiebre tifoidea reciente, pero no la descarta.'));
  }
  if (early) points.push(T('The Widal test is often still negative or low in the first week of illness, because antibodies take time to rise. A repeat test 5 to 7 days later, showing a clear rise, is more meaningful than one result.', 'La prueba de Widal suele seguir negativa o baja durante la primera semana de enfermedad, porque los anticuerpos tardan en subir. Repetirla 5 a 7 días después y ver un aumento claro es más útil que un solo resultado.'));
  points.push(T('Blood culture, taken before antibiotics, is the more reliable test for typhoid.', 'El hemocultivo, tomado antes de los antibióticos, es la prueba más fiable para la fiebre tifoidea.'));

  const headline = band === 'raised'
    ? T('Raised: discuss with a clinician', 'Elevado: coméntalo con un profesional')
    : band === 'borderline'
      ? T('Borderline: a single result is hard to read', 'Dudoso: un solo resultado es difícil de interpretar')
      : T('Low: not suggestive on its own', 'Bajo: por sí solo no es sugestivo');
  return { band, headline, points, early, longFever };
}

export function parseFeverDays(text: string, lang: 'en' | 'es' = 'en'): { value: number | null; error?: string } {
  const T = (en: string, es: string) => (lang === 'es' ? es : en);
  const t = text.trim();
  if (t === '') return { value: null };
  if (!/^\d+$/.test(t)) return { value: null, error: T('Enter days of fever as a whole number, or leave it blank.', 'Indica los días de fiebre como número entero, o déjalo en blanco.') };
  const n = Number(t);
  if (n > 60) return { value: null, error: T('Enter days of fever as a number up to 60, or leave it blank.', 'Indica los días de fiebre como un número de hasta 60, o déjalo en blanco.') };
  return { value: n };
}
