'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { afterPositive, interpretLhPattern, interpretLhPatternEs, LH_PATTERNS, LH_PATTERNS_ES, planLhTesting, type LhPattern, type LhPlanOk } from '@/lib/tools/logic/lh-surge';
import { Answer, DateField, Notice, NumberField, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

type Mode = 'plan' | 'positive' | 'meaning';

const MODES: { value: Mode; label: string; es: string }[] = [
  { value: 'plan', label: 'When should I start testing?', es: '¿Cuándo debo empezar a hacer las pruebas?' },
  { value: 'positive', label: 'I got a positive test: when will I ovulate?', es: 'Tuve una prueba positiva: ¿cuándo ovularé?' },
  { value: 'meaning', label: 'What does my result mean?', es: '¿Qué significa mi resultado?' },
];

export default function LhSurgeOvulationCalculator() {
  const t = useT();
  const lang = useLang();
  const [mode, setMode] = useState<Mode>('plan');
  const [start, setStart] = useState('');
  const [cycle, setCycle] = useState('28');
  const [shortest, setShortest] = useState('');
  const [longest, setLongest] = useState('');
  const [posDate, setPosDate] = useState('');
  const [pattern, setPattern] = useState<LhPattern>('faint');
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<LhPlanOk | null>(null);
  const [pos, setPos] = useState<ReturnType<typeof afterPositive> | null>(null);
  const [meaning, setMeaning] = useState<ReturnType<typeof interpretLhPattern> | null>(null);

  function clear() { setPlan(null); setPos(null); setMeaning(null); }

  function run() {
    setError('');
    clear();
    if (mode === 'plan') {
      const c = Number(cycle);
      if (!cycle || !Number.isInteger(c) || c < 21 || c > 45) return setError(t('Enter a cycle length between 21 and 45 days.', 'Indica una duración de ciclo de entre 21 y 45 días.'));
      let lastStart: Date | null = null;
      if (start) { lastStart = parseDate(start); if (!lastStart) return setError(t('Enter a valid date for your last period.', 'Indica una fecha válida para tu última regla.')); }
      const r = planLhTesting({ lastStart, cycleLength: c, shortest: shortest ? Number(shortest) : null, longest: longest ? Number(longest) : null });
      if (!r.ok) return setError(r.error === 'invalid-cycle' ? t('Enter a cycle length between 21 and 45 days.', 'Indica una duración de ciclo de entre 21 y 45 días.') : t('Shortest and longest cycles must each be between 21 and 45 days, with the shortest not longer than the longest.', 'El ciclo más corto y el más largo deben estar entre 21 y 45 días, y el más corto no puede ser mayor que el más largo.'));
      setPlan(r);
    } else if (mode === 'positive') {
      const d = parseDate(posDate);
      if (!d) return setError(t('Enter the date of your positive test.', 'Indica la fecha de tu prueba positiva.'));
      setPos(afterPositive(d));
    } else {
      setMeaning(lang === 'es' ? interpretLhPatternEs(pattern) : interpretLhPattern(pattern));
    }
  }
  const upd = <T,>(set: (v: T) => void) => (v: T) => { set(v); clear(); };

  const f = (d: Date) => fmtDate(d, lang);
  const result = plan ? (
    <div>
      <Answer>{t(`Start testing on cycle day ${plan.startDay}`, `Empieza a hacer las pruebas el día ${plan.startDay} del ciclo`)}</Answer>
      {plan.dates && <p className="mt-1 text-lg font-semibold">{f(plan.dates.start)}</p>}
      <p className="mt-2 text-sm">
        {t(
          `Test once a day (twice if the line is getting darker) until cycle day ${plan.stopDay}${plan.dates ? `, ${f(plan.dates.stop)}` : ''}. That is about ${plan.testCount} ${plan.testCount === 1 ? 'test' : 'tests'}.`,
          `Haz una prueba al día (dos si la línea se va oscureciendo) hasta el día ${plan.stopDay} del ciclo${plan.dates ? `, ${f(plan.dates.stop)}` : ''}. Son unas ${plan.testCount} ${plan.testCount === 1 ? 'prueba' : 'pruebas'}.`,
        )}
      </p>
      <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-3">
          <dt className="font-semibold">{t('Ovulation expected around', 'Ovulación prevista hacia')}</dt>
          <dd>{t(`Cycle day ${plan.expectedOvulationDay}${plan.dates ? `, ${f(plan.dates.ovulation)}` : ''}`, `Día ${plan.expectedOvulationDay} del ciclo${plan.dates ? `, ${f(plan.dates.ovulation)}` : ''}`)}</dd>
        </div>
        <div className="rounded-xl border border-line bg-white p-3">
          <dt className="font-semibold">{t('Best days to try', 'Mejores días para intentarlo')}</dt>
          <dd>{t(`Cycle days ${plan.bestFromDay} to ${plan.bestToDay}${plan.dates ? ` (${f(plan.dates.bestFrom)} to ${f(plan.dates.bestTo)})` : ''}`, `Días ${plan.bestFromDay} al ${plan.bestToDay} del ciclo${plan.dates ? ` (${f(plan.dates.bestFrom)} al ${f(plan.dates.bestTo)})` : ''}`)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm">{t('A positive test brings the best days forward: the day of the positive and the day after. Once you have a positive you can stop testing this cycle.', 'Una prueba positiva adelanta los mejores días: el día del positivo y el día siguiente. Cuando tengas un positivo puedes dejar de hacer pruebas este ciclo.')}</p>
      {plan.varied && <Notice title={t('Your cycles vary', 'Tus ciclos varían')}>{t('The window starts from your shortest cycle and runs past your longest, so it is wider to catch an early or late surge.', 'La ventana empieza según tu ciclo más corto y se extiende más allá del más largo, por eso es más amplia: así no se te escapa un pico temprano o tardío.')}</Notice>}
      {plan.longWindow && <Notice title={t('A long testing window', 'Una ventana de pruebas larga')}>{t('That is a lot of strips. Testing once a day, at the same time, is enough. If you are unsure when you ovulate, a clinician can help.', 'Son muchas tiras. Basta con una prueba al día, siempre a la misma hora. Si no sabes cuándo ovulas, un profesional sanitario puede ayudarte.')}</Notice>}
      <Notice title={t('Estimates', 'Estimaciones')}>{t('The calendar can be a few days out. The test, not the date, tells you when the surge starts.', 'El calendario puede fallar por unos días. Lo que te dice cuándo empieza el pico es la prueba, no la fecha.')}</Notice>
    </div>
  ) : pos ? (
    <div>
      <Answer>{t(`Ovulation is most likely on ${f(pos.likely)}`, `Lo más probable es que ovules el ${f(pos.likely)}`)}</Answer>
      <p className="mt-2 text-sm">{t(
        `Ovulation usually follows the start of the LH surge by about 24 to 36 hours, and sometimes up to 48 hours, so it could fall anywhere from ${f(pos.earliest)} to ${f(pos.latest)}.`,
        `La ovulación suele llegar unas 24 a 36 horas después de que empieza el pico de LH, y a veces hasta 48 horas después, así que podría producirse entre el ${f(pos.earliest)} y el ${f(pos.latest)}.`,
      )}</p>
      <p className="mt-2 text-sm font-semibold">{t(
        `If you are trying for a pregnancy, the best days are ${f(pos.bestDays[0])} and ${f(pos.bestDays[1])}. Sex every day or every other day around then covers you.`,
        `Si buscas un embarazo, los mejores días son el ${f(pos.bestDays[0])} y el ${f(pos.bestDays[1])}. Tener relaciones cada día o día por medio en esas fechas te cubre.`,
      )}</p>
      <Notice title={t('Not contraception', 'No es anticoncepción')}>{t('A positive test only tells you the surge has started. Sperm can survive for several days, so you can get pregnant before and after your positive test. Do not use strips to avoid pregnancy.', 'Una prueba positiva solo indica que ha empezado el pico. Los espermatozoides pueden sobrevivir varios días, así que puedes quedarte embarazada antes y después de tu prueba positiva. No uses las tiras para evitar un embarazo.')}</Notice>
    </div>
  ) : meaning ? (
    <div>
      <Answer>{meaning.headline}</Answer>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{meaning.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
      {meaning.seeClinician && <Notice tone="caution" title={t('Worth asking a clinician', 'Conviene consultarlo con un profesional sanitario')}>{t('Take your cycle dates and test photos with you. Tests for ovulation and hormones are simple and many causes are treatable.', 'Lleva las fechas de tus ciclos y fotos de tus pruebas. Las pruebas de ovulación y hormonales son sencillas y muchas causas tienen tratamiento.')}</Notice>}
    </div>
  ) : null;

  return (
    <ToolShell onSubmit={run} error={error} result={result}>
      <SelectField label={t('What do you want to know?', '¿Qué quieres saber?')} value={mode} onChange={upd(setMode)} options={MODES.map(m => ({ value: m.value, label: t(m.label, m.es) }))} />
      {mode === 'plan' && (
        <>
          <NumberField label={t('Usual cycle length', 'Duración habitual del ciclo')} unit={t('days', 'días')} value={cycle} onChange={upd(setCycle)} min={21} max={45} step={1} hint={t('Day 1 of one period to the day before the next. If it varies, use the average and fill in the boxes below.', 'Desde el día 1 de una regla hasta el día anterior a la siguiente. Si varía, usa el promedio y rellena las casillas de abajo.')} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField label={t('Shortest recent cycle (optional)', 'Ciclo reciente más corto (opcional)')} unit={t('days', 'días')} value={shortest} onChange={upd(setShortest)} min={21} max={45} step={1} />
            <NumberField label={t('Longest recent cycle (optional)', 'Ciclo reciente más largo (opcional)')} unit={t('days', 'días')} value={longest} onChange={upd(setLongest)} min={21} max={45} step={1} />
          </div>
          <DateField label={t('First day of your last period (optional)', 'Primer día de tu última regla (opcional)')} value={start} onChange={upd(setStart)} hint={t('Adds calendar dates to your plan.', 'Añade fechas del calendario a tu plan.')} />
        </>
      )}
      {mode === 'positive' && <DateField label={t('Date of your positive test', 'Fecha de tu prueba positiva')} value={posDate} onChange={upd(setPosDate)} />}
      {mode === 'meaning' && <SelectField label={t('What did your strips show?', '¿Qué mostraron tus tiras?')} value={pattern} onChange={upd(setPattern)} options={lang === 'es' ? LH_PATTERNS_ES : LH_PATTERNS} />}
      <Submit>{mode === 'plan' ? t('Make my testing plan', 'Crear mi plan de pruebas') : mode === 'positive' ? t('When will I ovulate?', '¿Cuándo ovularé?') : t('What does this mean?', '¿Qué significa esto?')}</Submit>
    </ToolShell>
  );
}
