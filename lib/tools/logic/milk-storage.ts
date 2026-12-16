// Expressed breast milk storage. Uses the most conservative figure from CDC,
// NHS (NICE), La Leche League and the Academy of Breastfeeding Medicine, and
// states the range. Times are "naive" local clock times (no time zones).

export type MilkState = 'fresh' | 'thawed' | 'warmed' | 'leftover';
export type MilkPlace = 'room' | 'cooler' | 'fridge' | 'freezer';

export interface StorageRule {
  /** Conservative limit in hours (null when a month-based or no-storage rule). */
  hours: number | null;
  /** Calendar months (freezer) when the limit is in months. */
  months: number | null;
  /** false = do not store the milk this way; discard instead. */
  allowed: boolean;
  /** What we count the time from. */
  from: string;
  /** Plain-language range across guidelines. */
  range: string;
  note?: string;
}

export const STATE_LABELS: Record<MilkState, string> = {
  fresh: 'Freshly expressed',
  thawed: 'Thawed from frozen',
  warmed: 'Previously warmed',
  leftover: 'Leftover from a feed',
};
export const PLACE_LABELS: Record<MilkPlace, string> = {
  room: 'Room temperature',
  cooler: 'Insulated cooler with frozen ice packs',
  fridge: 'Fridge (4C or colder)',
  freezer: 'Freezer',
};
export const TIME_LABELS: Record<MilkState, string> = {
  fresh: 'Time you expressed it',
  thawed: 'Time it finished thawing',
  warmed: 'Time you warmed it',
  leftover: 'Time the feed ended',
};

const no = (from: string, note: string): StorageRule => ({ hours: null, months: null, allowed: false, from, range: 'Not recommended', note });
const hrs = (hours: number, from: string, range: string, note?: string): StorageRule => ({ hours, months: null, allowed: true, from, range, note });

export const STATE_LABELS_ES: Record<MilkState, string> = {
  fresh: 'Recién extraída',
  thawed: 'Descongelada',
  warmed: 'Ya calentada',
  leftover: 'Sobrante de una toma',
};
export const PLACE_LABELS_ES: Record<MilkPlace, string> = {
  room: 'Temperatura ambiente',
  cooler: 'Nevera portátil con bloques de hielo congelados',
  fridge: 'Nevera (4 °C o menos)',
  freezer: 'Congelador',
};
export const TIME_LABELS_ES: Record<MilkState, string> = {
  fresh: 'Hora en que la extrajiste',
  thawed: 'Hora en que terminó de descongelarse',
  warmed: 'Hora en que la calentaste',
  leftover: 'Hora en que terminó la toma',
};

export const HOT_ROOM_HOURS = 2;

export function ruleFor(state: MilkState, place: MilkPlace, hotRoom = false): StorageRule {
  switch (state) {
    case 'fresh':
      if (place === 'room') {
        return hotRoom
          ? hrs(HOT_ROOM_HOURS, 'time expressed', 'Guidelines allow 4 to 8 hours in a cool room, but milk spoils faster above 25C', 'Warm rooms shorten the safe time. This 2-hour limit is a cautious precaution, so refrigerate or cool the milk as soon as you can.')
          : hrs(4, 'time expressed', '4 hours (CDC, ABM) up to 6 to 8 hours (La Leche League) at 25C or cooler');
      }
      if (place === 'cooler') return hrs(24, 'time expressed', 'Up to 24 hours (CDC)', 'Only while the ice packs stay frozen. If they have thawed, move the milk to a fridge or use it within 4 hours.');
      if (place === 'fridge') return hrs(96, 'time expressed', '4 days (CDC, ABM) to 5 days (NHS); La Leche League allows up to 8 days in very clean conditions', 'Store at the back of the fridge, not in the door.');
      return { hours: null, months: 6, allowed: true, from: 'date expressed', range: '6 months is best (CDC, NHS, ABM); up to 12 months is acceptable (CDC, ABM)', note: 'Keep at the back of the freezer, not the door. Label with the date.' };
    case 'thawed':
      if (place === 'room') return hrs(2, 'time fully thawed', 'About 1 to 2 hours (CDC: 2 hours once at room temperature)');
      if (place === 'cooler') return hrs(2, 'time fully thawed', 'Not covered by the main guidelines', 'We treat thawed milk in a cooler like room temperature to stay safe. Move it to a fridge as soon as possible.');
      if (place === 'fridge') return hrs(24, 'time fully thawed', '24 hours (CDC, NHS, ABM), counted from when it is fully thawed, not from when it was expressed');
      return no('time fully thawed', 'Never refreeze breast milk once it has thawed. Use it within 24 hours in the fridge, or discard it.');
    case 'warmed':
      if (place === 'room' || place === 'cooler') return hrs(2, 'time you warmed it', 'Up to 2 hours (CDC); some guidance says 1 hour', 'Warmed milk that has not been touched by the baby should still be used soon.');
      return no('time you warmed it', 'Milk that has been warmed should not go back in the fridge or freezer. Use it within 2 hours or discard it.');
    case 'leftover':
      if (place === 'room' || place === 'cooler') return hrs(1, 'end of the feed', 'Guidelines range from 1 to 2 hours (CDC: 2 hours)', 'Baby\'s saliva adds bacteria, so leftover milk has the shortest life. Do not save it for the next feed after this.');
      return no('end of the feed', 'Leftover milk should not be stored again. Discard it after the time limit.');
  }
}

export interface DiscardResult {
  rule: StorageRule;
  discardBy: Date | null;
  summary: string;
}

/** "YYYY-MM-DDTHH:mm" (datetime-local value) as a naive clock time held in UTC fields. */
export function parseDateTime(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(s);
  if (!m) return null;
  const d = new Date(`${s}:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  if (d.toISOString().slice(0, 16) !== s) return null;
  return d;
}

export function addHours(d: Date, h: number): Date { return new Date(d.getTime() + h * 3600 * 1000); }
export function addMonths(d: Date, n: number): Date {
  const r = new Date(d.getTime());
  const day = r.getUTCDate();
  r.setUTCDate(1);
  r.setUTCMonth(r.getUTCMonth() + n);
  const last = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate();
  r.setUTCDate(Math.min(day, last));
  return r;
}

export function formatDuration(rule: StorageRule): string {
  if (!rule.allowed) return 'Do not store';
  if (rule.months) return `${rule.months} months`;
  const h = rule.hours as number;
  if (h >= 48 && h % 24 === 0) return `${h / 24} days`;
  return `${h} hour${h === 1 ? '' : 's'}`;
}

export function discardBy(state: MilkState, place: MilkPlace, start: Date, hotRoom = false): DiscardResult {
  const rule = ruleFor(state, place, hotRoom);
  if (!rule.allowed) return { rule, discardBy: null, summary: rule.note ?? 'Do not store this milk.' };
  const by = rule.months ? addMonths(start, rule.months) : addHours(start, rule.hours as number);
  return { rule, discardBy: by, summary: `Use or discard within ${formatDuration(rule)} of the ${rule.from}.` };
}

/** Format a naive date-time as "Tue 3 Nov, 14:30". */
export function fmtDateTime(d: Date, lang: 'en' | 'es' = 'en'): string {
  const date = d.toLocaleDateString(lang === 'es' ? 'es' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const time = d.toISOString().slice(11, 16);
  return `${date}, ${time}`;
}

export function hoursLeft(by: Date, now: Date): number {
  return (by.getTime() - now.getTime()) / 3600000;
}

export const HANDLING_RULES: string[] = [
  'Thaw in the fridge overnight, or in a container of warm (not hot) water, or under lukewarm running water. Never in a microwave or on the hob.',
  'Warming is optional. Baby can have milk cold or at room temperature. If you warm it, keep the container sealed in warm water for a few minutes and test a few drops on your wrist.',
  'Never refreeze milk once it has fully thawed. Milk that still has ice crystals (for example after a power cut) can go back in the freezer; milk that has fully melted cannot.',
  'Swirl gently to mix the separated fat. Do not shake hard.',
  'Use the oldest milk first. Label every container with the date and time expressed.',
  'Store in small amounts (60 to 120 ml) to reduce waste. Fresh milk from the same day can be combined once chilled to the same temperature.',
  'If milk smells sour or soapy, it may be spoiled. A change in colour on its own is normal; smell and taste are better clues.',
];

/** Spanish wording for a storage rule (same keys as ruleFor; timings are unchanged). */
export interface StorageRuleText { from: string; range: string; note?: string }
export function ruleTextEs(state: MilkState, place: MilkPlace, hotRoom = false): StorageRuleText {
  switch (state) {
    case 'fresh':
      if (place === 'room') {
        return hotRoom
          ? { from: 'hora de extracción', range: 'Las guías permiten de 4 a 8 horas en una habitación fresca, pero la leche se estropea antes por encima de 25 °C', note: 'Las habitaciones cálidas acortan el tiempo seguro. Este límite de 2 horas es una precaución prudente: refrigera o enfría la leche en cuanto puedas.' }
          : { from: 'hora de extracción', range: '4 horas (CDC, ABM) hasta 6 a 8 horas (La Leche League) a 25 °C o menos' };
      }
      if (place === 'cooler') return { from: 'hora de extracción', range: 'Hasta 24 horas (CDC)', note: 'Solo mientras los bloques de hielo sigan congelados. Si se han descongelado, pasa la leche a la nevera o úsala en un máximo de 4 horas.' };
      if (place === 'fridge') return { from: 'hora de extracción', range: '4 días (CDC, ABM) a 5 días (NHS); La Leche League admite hasta 8 días en condiciones de limpieza muy estrictas', note: 'Guárdala al fondo de la nevera, no en la puerta.' };
      return { from: 'fecha de extracción', range: 'Lo mejor son 6 meses (CDC, NHS, ABM); hasta 12 meses es aceptable (CDC, ABM)', note: 'Guárdala al fondo del congelador, no en la puerta. Etiquétala con la fecha.' };
    case 'thawed':
      if (place === 'room') return { from: 'hora de descongelación completa', range: 'Entre 1 y 2 horas (CDC: 2 horas una vez a temperatura ambiente)' };
      if (place === 'cooler') return { from: 'hora de descongelación completa', range: 'No lo cubren las guías principales', note: 'Tratamos la leche descongelada en una nevera portátil como si estuviera a temperatura ambiente, por seguridad. Pásala a la nevera lo antes posible.' };
      if (place === 'fridge') return { from: 'hora de descongelación completa', range: '24 horas (CDC, NHS, ABM), contadas desde que está del todo descongelada, no desde que se extrajo' };
      return { from: 'hora de descongelación completa', range: 'No recomendado', note: 'No vuelvas a congelar nunca la leche materna una vez descongelada. Úsala en un máximo de 24 horas en la nevera o deséchala.' };
    case 'warmed':
      if (place === 'room' || place === 'cooler') return { from: 'hora en que la calentaste', range: 'Hasta 2 horas (CDC); algunas guías dicen 1 hora', note: 'La leche calentada que el bebé no ha tocado también conviene usarla pronto.' };
      return { from: 'hora en que la calentaste', range: 'No recomendado', note: 'La leche que se ha calentado no debe volver a la nevera ni al congelador. Úsala en un máximo de 2 horas o deséchala.' };
    case 'leftover':
      if (place === 'room' || place === 'cooler') return { from: 'final de la toma', range: 'Las guías van de 1 a 2 horas (CDC: 2 horas)', note: 'La saliva del bebé aporta bacterias, así que la leche sobrante es la que menos dura. No la guardes para la toma siguiente.' };
      return { from: 'final de la toma', range: 'No recomendado', note: 'La leche sobrante no debe volver a guardarse. Deséchala al pasar el límite de tiempo.' };
  }
}

export function formatDurationEs(rule: StorageRule): string {
  if (!rule.allowed) return 'No la guardes';
  if (rule.months) return `${rule.months} meses`;
  const h = rule.hours as number;
  if (h >= 48 && h % 24 === 0) return `${h / 24} días`;
  return `${h} ${h === 1 ? 'hora' : 'horas'}`;
}

export const HANDLING_RULES_ES: string[] = [
  'Descongela en la nevera durante la noche, en un recipiente con agua tibia (no caliente) o bajo el grifo con agua tibia. Nunca en el microondas ni en el fuego.',
  'Calentarla es opcional. El bebé puede tomar la leche fría o a temperatura ambiente. Si la calientas, mantén el recipiente cerrado en agua tibia unos minutos y prueba unas gotas en la muñeca.',
  'No vuelvas a congelar leche que se haya descongelado del todo. La leche que aún tiene cristales de hielo (por ejemplo, tras un corte de luz) puede volver al congelador; la que se ha derretido por completo, no.',
  'Mézclala con suavidad para integrar la grasa que se ha separado. No la agites con fuerza.',
  'Usa primero la leche más antigua. Etiqueta cada recipiente con la fecha y la hora de extracción.',
  'Guárdala en cantidades pequeñas (60 a 120 ml) para desperdiciar menos. La leche fresca del mismo día puede combinarse una vez enfriada a la misma temperatura.',
  'Si la leche huele agria o a jabón, puede estar estropeada. Un cambio de color por sí solo es normal; el olor y el sabor son mejores pistas.',
];
