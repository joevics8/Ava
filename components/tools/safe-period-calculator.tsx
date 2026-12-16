'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { FAILURE_FIGURES, MAX_CYCLES, MIN_CYCLES, analyseSafePeriod, parseCycleLengths, safePeriodProblem, validateSafePeriodInput, type SafePeriodProblem, type SafePeriodResult, type SafePeriodWarning } from '@/lib/tools/logic/safe-period';
import { Answer, DateField, Field, Notice, Submit, ToolShell, fmtDate, inputCls, useLang, useT } from './ui';

const SUIT: Record<SafePeriodResult['suitability'], { tone: 'urgent' | 'caution' | 'info'; title: string; text: string }> = {
  'not-suitable': { tone: 'urgent', title: 'The calendar method is not suitable for your cycles', text: 'Your cycle history is too irregular or too far outside the usual range for the calendar method to work. The days below could be wrong, so please use a reliable method such as condoms and talk to a clinician about contraception.' },
  caution: { tone: 'caution', title: 'Use extra caution', text: 'Your history is limited or has one cycle outside the usual range, so these days are less trustworthy. Use condoms or another method on every day, not just the fertile days.' },
  possible: { tone: 'info', title: 'Your cycles are regular enough for the method to be used', text: 'That does not make it safe. Even regular cycles can change in any month, and the typical-use failure rate is still high.' },
};

const SUIT_ES: Record<SafePeriodResult['suitability'], { title: string; text: string }> = {
  'not-suitable': { title: 'El método del calendario no es adecuado para tus ciclos', text: 'Tu historial de ciclos es demasiado irregular o queda demasiado fuera del rango habitual para que el método del calendario funcione. Los días que aparecen abajo podrían ser erróneos, así que usa un método fiable, como el preservativo, y habla con un profesional sanitario sobre anticoncepción.' },
  caution: { title: 'Extrema la precaución', text: 'Tu historial es corto o tiene un ciclo fuera del rango habitual, así que estos días son menos fiables. Usa preservativo u otro método todos los días, no solo en los días fértiles.' },
  possible: { title: 'Tus ciclos son lo bastante regulares para usar el método', text: 'Eso no lo convierte en seguro. Incluso los ciclos regulares pueden cambiar en cualquier mes, y la tasa de fallo con el uso habitual sigue siendo alta.' },
};

const PROBLEM_ES: Record<SafePeriodProblem, string> = {
  'too-few': `Escribe al menos ${MIN_CYCLES} duraciones de ciclo (con 6 o más la respuesta es mejor).`,
  'too-many': `Escribe como máximo tus últimos ${MAX_CYCLES} ciclos.`,
  'bad-length': 'Cada ciclo debe ser un número entero de 21 a 45 días. Si tus ciclos quedan fuera de este rango, el método del calendario no te servirá: consulta con un profesional sanitario.',
  future: 'El primer día de tu última regla no puede ser una fecha futura.',
  old: 'Esa regla fue hace más de 4 meses. Escribe el primer día de tu regla más reciente.',
};

function warningEs(w: SafePeriodWarning): string {
  switch (w.key) {
    case 'irregular': return `Tus ciclos varían ${w.range} días. Con ciclos tan irregulares no se pueden predecir los días fértiles con fiabilidad, así que los días mostrados podrían ser erróneos.`;
    case 'outside-many': return 'Dos o más de tus ciclos duraron menos de 26 o más de 32 días. Los CDC indican que el método de los días estándar puede no ser adecuado en ese caso.';
    case 'outside-one': return 'Uno de tus ciclos duró menos de 26 o más de 32 días, así que el riesgo de embarazo es mayor.';
    case 'limited': return `Solo escribiste ${w.count} ciclos. El método necesita al menos 6, y mejor 12, para ser una guía razonable.`;
    case 'short': return 'Los ciclos cortos pueden implicar una ovulación poco después de la regla, así que tener sexo al final de la regla puede provocar un embarazo.';
  }
}

export default function SafePeriodCalculator() {
  const t = useT();
  const lang = useLang();
  const [text, setText] = useState('');
  const [last, setLast] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<SafePeriodResult | null>(null);

  function run() {
    setResult(null);
    const parsed = parseCycleLengths(text);
    if (!parsed.ok) {
      if (lang !== 'es') return setError(parsed.error);
      return setError(parsed.code === 'empty'
        ? 'Escribe la duración de tus últimos ciclos en días, por ejemplo 28, 30, 27.'
        : `"${parsed.token}" no es una duración de ciclo. Usa números enteros de días, separados por comas.`);
    }
    const start = parseDate(last);
    if (!start) return setError(t('Please enter the first day of your most recent period.', 'Indica el primer día de tu regla más reciente.'));
    const input = { cycleLengths: parsed.values, lastPeriodStart: start };
    const today = todayLocal();
    const problem = validateSafePeriodInput(input, today);
    if (problem) { const k = safePeriodProblem(input, today); return setError(lang === 'es' && k ? PROBLEM_ES[k] : problem); }
    setError('');
    setResult(analyseSafePeriod(input, today));
  }

  const s = result ? SUIT[result.suitability] : null;
  const es = lang === 'es';

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={result && s && (
        <div>
          <Notice tone="urgent" title={t('The calendar method is not reliable contraception', 'El método del calendario no es un anticonceptivo fiable')}>
            {es
              ? `Unas ${FAILURE_FIGURES.nhsFertilityAwareness} de cada 100 mujeres que usan la conciencia de la fertilidad se quedan embarazadas en un año con el uso habitual (NHS), y los CDC indican unas ${FAILURE_FIGURES.cdcStandardDays} de cada 100 con el método de los días estándar. El preservativo, la píldora, el implante y el DIU funcionan mucho mejor. Además, el preservativo protege frente a las infecciones.`
              : `About ${FAILURE_FIGURES.nhsFertilityAwareness} in 100 women using fertility awareness get pregnant in a year with typical use (NHS), and the CDC gives about ${FAILURE_FIGURES.cdcStandardDays} in 100 for the Standard Days Method. Condoms, the pill, implants and IUDs work far better. Condoms also protect against infections.`}
          </Notice>
          <p className="mt-4 text-sm text-muted-ink">{t('Cycle days to avoid unprotected sex (day 1 is the first day of your period)', 'Días del ciclo en los que evitar el sexo sin protección (el día 1 es el primer día de tu regla)')}</p>
          <Answer>{t(`Days ${result.firstFertileDay} to ${result.lastFertileDay}`, `Días ${result.firstFertileDay} al ${result.lastFertileDay}`)}</Answer>
          <p className="mt-2 text-sm">{t(`Based on ${result.count} cycles from ${result.shortest} to ${result.longest} days (average ${result.average}).`, `Calculado con ${result.count} ciclos de entre ${result.shortest} y ${result.longest} días (media de ${result.average}).`)}</p>
          <Notice tone={s.tone} title={es ? SUIT_ES[result.suitability].title : s.title}>{es ? SUIT_ES[result.suitability].text : s.text}</Notice>
          {result.warnings.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{(es ? result.warningKeys.map(warningEs) : result.warnings).map((w, i) => <li key={i}>{w}</li>)}</ul>}
          <p className="mt-4 font-semibold">{t('Dates', 'Fechas')}</p>
          <ul className="mt-1 space-y-2 text-sm">
            {result.windows.map(w => (
              <li key={w.cycleIndex}>
                <strong>{fmtDate(w.fertileFrom, lang)} {t('to', 'al')} {fmtDate(w.fertileTo, lang)}</strong>
                {w.cycleIndex === 0 ? t(' (current cycle)', ' (ciclo actual)') : t(` (cycle ${w.cycleIndex + 1} from now, wider because the start date is less certain)`, ` (ciclo ${w.cycleIndex + 1} a partir de ahora, más amplio porque la fecha de inicio es menos segura)`)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">{es
            ? 'Los días fuera de esta ventana no son "seguros". Solo son menos probables para un embarazo. El estrés, una enfermedad, los viajes, la lactancia y dejar un anticonceptivo hormonal pueden adelantar o retrasar la ovulación.'
            : 'The days outside this window are not "safe". They are only less likely to lead to pregnancy. Stress, illness, travel, breastfeeding and coming off hormonal contraception can all move ovulation.'}</p>
          <Notice tone="caution" title={t('If you had unprotected sex and do not want to be pregnant', 'Si tuviste sexo sin protección y no quieres un embarazo')}>
            {t('Emergency contraception works best the sooner you take it: a pharmacist or clinic can help, and a copper IUD works for up to 5 days. A late or unusually light period means it is worth taking a pregnancy test.', 'La anticoncepción de emergencia funciona mejor cuanto antes la tomes: puede ayudarte un farmacéutico o un centro de salud, y el DIU de cobre sirve hasta 5 días después. Si tu regla se retrasa o es más ligera de lo habitual, conviene hacerse una prueba de embarazo.')}
          </Notice>
        </div>
      )}
    >
      <Field label={t('Your last few cycle lengths, in days', 'Duración de tus últimos ciclos, en días')} hint={t('Count from day 1 of one period to day 1 of the next. Use at least 3, ideally 6 to 12, separated by commas. Example: 28, 30, 27, 29, 28, 31', 'Cuenta desde el día 1 de una regla hasta el día 1 de la siguiente. Escribe al menos 3, idealmente de 6 a 12, separados por comas. Ejemplo: 28, 30, 27, 29, 28, 31')}>
        {id => <input id={id} type="text" inputMode="numeric" autoComplete="off" value={text} onChange={e => { setText(e.target.value); setResult(null); }} placeholder="28, 30, 27, 29, 28, 31" className={inputCls} />}
      </Field>
      <DateField label={t('First day of your most recent period', 'Primer día de tu regla más reciente')} value={last} onChange={v => { setLast(v); setResult(null); }} />
      <Submit>{t('Show fertile days', 'Ver los días fértiles')}</Submit>
    </ToolShell>
  );
}
