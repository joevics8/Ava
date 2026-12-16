'use client';
import { useState } from 'react';
import { parseDate, validCycleLength, validPeriodLength } from '@/lib/tools/calculators';
import { cycleDayInfo, PHASE_LABEL, PHASE_LABEL_ES, PHASE_EXPECT_ES, type CycleDayError, type CycleDayOk } from '@/lib/tools/logic/cycle-day';
import { Answer, DateField, Notice, NumberField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const ERRORS: Record<CycleDayError, string> = {
  'invalid-cycle': 'Enter a cycle length between 21 and 45 days.',
  'invalid-period': 'Enter a period length between 2 and 10 days.',
  'before-start': 'The date you are checking is before your period started. Check both dates.',
  'too-far': 'That is a long time after your last period started. Enter the first day of your most recent period.',
};

const ERRORS_ES: Record<CycleDayError, string> = {
  'invalid-cycle': 'Indica una duración del ciclo de entre 21 y 45 días.',
  'invalid-period': 'Indica una duración de la regla de entre 2 y 10 días.',
  'before-start': 'La fecha que consultas es anterior al inicio de tu regla. Revisa las dos fechas.',
  'too-far': 'Ha pasado mucho tiempo desde el inicio de tu última regla. Indica el primer día de tu regla más reciente.',
};

/** Today's calendar date as UTC midnight, from the visitor's local date. */
function today(): Date {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}

export default function CycleDayCalculator() {
  const tr = useT();
  const lang = useLang();
  const fd = (d: Date) => fmtDate(d, lang);
  const [start, setStart] = useState('');
  const [cycle, setCycle] = useState('28');
  const [period, setPeriod] = useState('5');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');
  const [res, setRes] = useState<CycleDayOk | null>(null);
  const [isToday, setIsToday] = useState(true);

  function run() {
    setError('');
    setRes(null);
    const lastStart = parseDate(start);
    if (!lastStart) return setError(tr('Enter the first day of your last period.', 'Indica el primer día de tu última regla.'));
    const c = Number(cycle);
    const p = Number(period);
    if (!validCycleLength(c)) return setError(tr(ERRORS['invalid-cycle'], ERRORS_ES['invalid-cycle']));
    if (!validPeriodLength(p)) return setError(tr(ERRORS['invalid-period'], ERRORS_ES['invalid-period']));
    let t = today();
    if (target) {
      const parsed = parseDate(target);
      if (!parsed) return setError(tr('Enter a valid date to check.', 'Indica una fecha válida para consultar.'));
      t = parsed;
    }
    const r = cycleDayInfo({ lastStart, cycleLength: c, periodLength: p, target: t });
    if (!r.ok) return setError(tr(ERRORS[r.error], ERRORS_ES[r.error]));
    setIsToday(!target);
    setRes(r);
  }
  const reset = (set: (v: string) => void) => (v: string) => { set(v); setRes(null); };

  const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
  const headline = (r: CycleDayOk): string => {
    if (r.status === 'in-cycle') return tr(`Cycle day ${r.cycleDay}`, `Día ${r.cycleDay} del ciclo`);
    if (lang !== 'es') return r.headline;
    if (r.status === 'due') return `Día ${r.cycleDay}: tu regla está prevista para hoy.`;
    return `Día ${r.cycleDay}: tu regla lleva ${r.daysLate} ${plural(r.daysLate, 'día', 'días')} de retraso respecto a lo habitual.`;
  };

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={res && (
        <div>
          <Answer>{headline(res)}</Answer>
          {res.status === 'in-cycle' && <p className="mt-1 text-lg font-semibold">{lang === 'es' ? PHASE_LABEL_ES[res.phase] : PHASE_LABEL[res.phase]}</p>}
          <p className="mt-2 text-sm">
            {lang === 'es'
              ? `${isToday ? 'Hoy' : 'En esa fecha'} es el día ${res.cycleDay} de tu ciclo${res.status === 'in-cycle' ? `, día ${res.phaseDay} de esta fase (días ${res.phaseStartDay} a ${res.phaseEndDay} del ciclo).` : '.'}`
              : `${isToday ? 'Today' : 'On that date'} is day ${res.cycleDay} of your cycle${res.status === 'in-cycle' ? `, day ${res.phaseDay} of this phase (cycle days ${res.phaseStartDay} to ${res.phaseEndDay}).` : '.'}`}
          </p>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-white p-3">
              <dt className="font-semibold">{tr('Next period expected', 'Próxima regla prevista')}</dt>
              <dd>{fd(res.nextPeriod)}{res.status === 'in-cycle' ? (lang === 'es' ? ` (en ${res.daysToNextPeriod} ${plural(res.daysToNextPeriod, 'día', 'días')} desde ${isToday ? 'hoy' : 'esa fecha'})` : ` (${res.daysToNextPeriod} ${res.daysToNextPeriod === 1 ? 'day' : 'days'} from ${isToday ? 'today' : 'that date'})`) : ''}</dd>
            </div>
            <div className="rounded-xl border border-line bg-white p-3">
              <dt className="font-semibold">{tr('Estimated ovulation', 'Ovulación estimada')}</dt>
              <dd>{fd(res.ovulationDate)} {tr(`(cycle day ${res.ovulationDay})`, `(día ${res.ovulationDay} del ciclo)`)}</dd>
            </div>
          </dl>
          <h3 className="mt-4 font-semibold">{tr('What to expect in this phase', 'Qué es habitual en esta fase')}</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{(lang === 'es' ? PHASE_EXPECT_ES[res.phase] : res.expect).map((e, i) => <li key={i}>{e}</li>)}</ul>
          {res.status !== 'in-cycle' && (
            <Notice tone="caution" title={tr('Period late?', '¿Regla retrasada?')}>
              {tr(
                'A period a few days late is common after stress, illness, travel or a change in routine. If you could be pregnant, a test from the first day of a missed period is reliable. If your period is more than a week late and you are not pregnant, or this keeps happening, ask a clinician. Once your period starts, enter the new first day to restart the count.',
                'Es frecuente que la regla se retrase unos días tras el estrés, una enfermedad, un viaje o un cambio de rutina. Si podrías estar embarazada, una prueba desde el primer día de retraso es fiable. Si la regla lleva más de una semana de retraso y no estás embarazada, o si esto se repite, consulta con un profesional sanitario. Cuando te baje la regla, indica el nuevo primer día para reiniciar la cuenta.',
              )}
            </Notice>
          )}
          <Notice title={tr('Estimates only', 'Solo son estimaciones')}>
            {tr(
              'Phases are worked out from your usual cycle length, so they can be a few days out, especially if your cycles vary. This is not a contraception method. Heavy bleeding, severe pain, periods closer than 21 days or further apart than 35 days, or bleeding between periods are worth discussing with a clinician.',
              'Las fases se calculan a partir de la duración habitual de tu ciclo, así que pueden desviarse unos días, sobre todo si tus ciclos varían. No es un método anticonceptivo. Conviene hablar con un profesional sanitario si tienes sangrado abundante, dolor intenso, reglas con menos de 21 días o más de 35 días de separación, o sangrado entre reglas.',
            )}
          </Notice>
        </div>
      )}
    >
      <DateField label={tr('First day of your last period', 'Primer día de tu última regla')} value={start} onChange={reset(setStart)} hint={tr('Day 1 is the first day of full bleeding, not light spotting.', 'El día 1 es el primer día de sangrado completo, no el manchado leve.')} />
      <NumberField label={tr('Usual cycle length', 'Duración habitual del ciclo')} unit={tr('days', 'días')} value={cycle} onChange={reset(setCycle)} min={21} max={45} step={1} hint={tr('From day 1 of one period to the day before the next. Most cycles are 21 to 35 days; 28 is the average.', 'Desde el día 1 de una regla hasta el día anterior a la siguiente. La mayoría de los ciclos duran de 21 a 35 días; 28 es el promedio.')} />
      <NumberField label={tr('Usual period length', 'Duración habitual de la regla')} unit={tr('days', 'días')} value={period} onChange={reset(setPeriod)} min={2} max={10} step={1} />
      <DateField label={tr('Date to check (optional)', 'Fecha que quieres consultar (opcional)')} value={target} onChange={reset(setTarget)} hint={tr('Leave blank for today.', 'Déjalo en blanco para usar hoy.')} />
      <Submit>{tr('Find my cycle day', 'Calcular mi día del ciclo')}</Submit>
    </ToolShell>
  );
}
