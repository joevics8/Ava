'use client';
import { useState } from 'react';
import { analyseBbt, parseReadings, MAX_DAYS, type BbtResult, type BbtReading, type Coded, type TempUnit } from '@/lib/tools/logic/bbt';
import { Answer, Field, Notice, SelectField, Submit, ToolShell, inputCls, useLang, useT } from './ui';

type P = Record<string, string | number>;
const NOTE_ES: Record<string, (p: P) => string> = {
  insufficient: p => `No hay lecturas suficientes para buscar un cambio. Introduce al menos ${p.min} días con un mínimo de 8 lecturas utilizables. El cambio solo se ve cuando ya ha ocurrido, así que sigue registrando hasta tener varios días más altos.`,
  unverified: p => `Puede haber una subida a partir del día ${p.day}, pero faltan o están alteradas demasiadas lecturas anteriores para comprobarla bien, así que no se cuenta.`,
  'no-shift': () => 'No se ha encontrado un cambio claro de temperatura en esta gráfica. Eso no significa que no hayas ovulado: puede que la subida aún no haya ocurrido, que falten lecturas o estén alteradas, o que tu subida sea pequeña.',
  'short-chart': () => 'Tu gráfica todavía es corta. Sigue anotando cada mañana; el cambio suele verse en la segunda mitad del ciclo.',
  'flat-chart': () => 'Si varios ciclos seguidos no muestran cambio, y tus reglas son irregulares o llevas tiempo buscando un embarazo, habla con un médico. Una gráfica plana por sí sola no diagnostica nada.',
  'after-the-fact': () => 'La temperatura basal confirma la ovulación cuando ya ha ocurrido, así que no te dice cuándo tener relaciones en este ciclo para concebir. Úsala durante varios ciclos para conocer tu patrón habitual.',
  fourth: () => 'La tercera lectura alta no superó la línea de cobertura en 0,2 °C (0,4 °F), así que hizo falta una cuarta lectura por encima. Es un cambio algo más débil.',
  'early-rise': () => 'La subida empezó muy pronto en la gráfica. Comprueba que el día 1 sea el primer día de tu regla y toma esta estimación con más cautela.',
  'late-rise': () => 'La subida llegó tarde en el ciclo, lo que sugiere un ciclo más largo o una ovulación más tardía de lo habitual. Es frecuente con ciclos irregulares.',
  scattered: () => 'Tus lecturas antes de la subida están bastante dispersas, así que la línea de cobertura es menos fiable. Una rutina más estable (misma hora, mismo termómetro) facilita leer la gráfica.',
  'near-disturbed': () => 'Una o más lecturas cercanas a la subida se marcaron como alteradas y se dejaron fuera. Si una enfermedad, el alcohol o dormir mal afectaron a los días de alrededor, la estimación podría variar uno o dos días.',
  'high-18': () => 'Tus temperaturas llevan 18 días o más altas. Puede ser una señal temprana de embarazo, así que conviene hacer una prueba de embarazo.',
  'missing-many': p => `Faltan ${p.n} días. Con tantos huecos la gráfica es difícil de leer y podría pasar desapercibido un cambio real.`,
  'missing-few': p => `${p.n === 1 ? 'Se dejó 1 día vacío' : `Se dejaron ${p.n} días vacíos`}, sin inventar valores.`,
  disturbed: p => `${p.n === 1 ? 'Se marcó 1 lectura como alterada y se ignoró' : `Se marcaron ${p.n} lecturas como alteradas y se ignoraron`} en el cálculo. La fiebre, el alcohol, una noche corta, un viaje o una hora de despertar distinta pueden subir o bajar una lectura.`,
};
const ERR_ES: Record<string, (p: P) => string> = {
  empty: () => 'Introduce tus temperaturas de la mañana, una por día.',
  'too-many': p => `Son ${p.n} entradas. Esta herramienta lee hasta ${p.max} días (un ciclo). Introduce un ciclo cada vez.`,
  'bad-token': p => `Día ${p.day}: "${p.raw}" no es una temperatura. Usa números como ${p.ex}, un guion para un día sin medir y un punto para los decimales.`,
  range: p => `Día ${p.day}: ${p.n} está fuera del rango habitual de una temperatura matutina en °${p.unit} (${p.lo} a ${p.hi}). Revisa la unidad y los dígitos.`,
};
const esNote = (c: Coded, en: string) => (NOTE_ES[c.key] ? NOTE_ES[c.key](c.p ?? {}) : en);
const esErr = (c: Coded, en: string) => (ERR_ES[c.key] ? ERR_ES[c.key](c.p ?? {}) : en);

function Chart({ readings, result }: { readings: BbtReading[]; result: BbtResult }) {
  const t = useT();
  const pts = readings.filter(r => r.temp !== null) as (BbtReading & { temp: number })[];
  if (pts.length < 2) return null;
  const W = 320, H = 180, L = 36, R = 8, T = 10, B = 24;
  const vals = pts.map(p => p.temp);
  const dp = result.unit === 'C' ? 0.1 : 0.2;
  const lo = Math.floor((Math.min(...vals) - dp) / dp) * dp;
  const hi = Math.ceil((Math.max(...vals) + dp) / dp) * dp;
  const n = readings.length;
  const x = (day: number) => L + ((day - 1) / Math.max(1, n - 1)) * (W - L - R);
  const y = (t: number) => T + (1 - (t - lo) / (hi - lo)) * (H - T - B);
  const sh = result.shift;
  const line = pts.filter(p => !p.disturbed).map(p => `${x(p.day).toFixed(1)},${y(p.temp).toFixed(1)}`).join(' ');
  const ticks = [lo, (lo + hi) / 2, hi];
  const dec = result.unit === 'C' ? 2 : 1;
  const desc = sh
    ? t(`Temperature chart over ${n} days. A sustained rise starts on day ${sh.firstHighDay}; ovulation was most likely on day ${sh.likelyOvulationDay}.`, `Gráfica de temperatura de ${n} días. Una subida sostenida empieza el día ${sh.firstHighDay}; la ovulación fue más probable el día ${sh.likelyOvulationDay}.`)
    : t(`Temperature chart over ${n} days. No clear sustained rise was found.`, `Gráfica de temperatura de ${n} días. No se encontró una subida sostenida clara.`);
  return (
    <figure className="mt-3">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={desc} className="h-auto w-full rounded-xl border border-line bg-white">
        {ticks.map(t => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="currentColor" strokeOpacity="0.1" />
            <text x={L - 4} y={y(t) + 3} textAnchor="end" fontSize="9" fill="currentColor" opacity="0.6">{t.toFixed(dec)}</text>
          </g>
        ))}
        {sh && <rect x={x(sh.earliestOvulationDay)} y={T} width={Math.max(4, x(sh.latestOvulationDay) - x(sh.earliestOvulationDay))} height={H - T - B} fill="#f59e0b" opacity="0.15" />}
        {sh && <line x1={L} x2={W - R} y1={y(sh.coverline)} y2={y(sh.coverline)} stroke="#b45309" strokeDasharray="4 3" />}
        <polyline points={line} fill="none" stroke="#6d28d9" strokeWidth="1.8" strokeLinejoin="round" />
        {pts.map(p => (
          <circle key={p.day} cx={x(p.day)} cy={y(p.temp)} r={p.disturbed ? 3.5 : 2.8}
            fill={p.disturbed ? 'white' : sh && p.day >= sh.firstHighDay ? '#6d28d9' : '#a78bfa'} stroke="#6d28d9" strokeWidth="1.2" />
        ))}
        {sh && <text x={x(sh.likelyOvulationDay)} y={T + 9} textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="600">{t('likely ovulation', 'ovulación probable')}</text>}
        {[1, ...Array.from({ length: Math.floor(n / 7) }, (_, i) => (i + 1) * 7)].map(d => (
          <text key={d} x={x(d)} y={H - 8} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">{d}</text>
        ))}
      </svg>
      <figcaption className="mt-1 text-xs text-muted-ink">
        {t('Day of chart along the bottom. Dashed line: coverline. Shaded band: the days ovulation most likely fell. Hollow dots: readings marked as disturbed (left out).', 'Día de la gráfica en la parte inferior. Línea discontinua: línea de cobertura. Banda sombreada: los días en que la ovulación fue más probable. Puntos huecos: lecturas marcadas como alteradas (excluidas).')}
      </figcaption>
    </figure>
  );
}

export default function BbtOvulationChecker() {
  const t = useT();
  const lang = useLang();
  const [unit, setUnit] = useState<TempUnit>('C');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [out, setOut] = useState<{ result: BbtResult; readings: BbtReading[] } | null>(null);

  function run() {
    const { readings, errors, errorCodes } = parseReadings(text, unit);
    if (errors.length) { setOut(null); return setError(lang === 'es' ? errorCodes.map((c, i) => esErr(c, errors[i])).join(' ') : errors.join(' ')); }
    setError('');
    setOut({ result: analyseBbt(readings, unit), readings });
  }
  const r = out?.result;
  const sh = r?.shift;
  const u = unit === 'C' ? '°C' : '°F';

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={r && out && (
        <div>
          {r.status === 'shift' && sh && (
            <>
              <Answer>{t(`Likely ovulation around day ${sh.likelyOvulationDay}`, `Ovulación probable hacia el día ${sh.likelyOvulationDay}`)}</Answer>
              {lang === 'es' ? (
                <p className="mt-2 text-sm">
                  Tu temperatura subió desde el día {sh.firstHighDay} y se mantuvo por encima de tu línea de cobertura de {String(sh.coverline).replace('.', ',')}{u} (la regla se cumplió el día {sh.confirmedOnDay}).
                  Lo más probable es que la ovulación ocurriera entre el día {sh.earliestOvulationDay} y el día {sh.latestOvulationDay}. La subida media fue de unos {String(sh.rise).replace('.', ',')}{u}.
                  {sh.highRunEnded ? ` Las temperaturas se mantuvieron más altas durante ${sh.highDays} días antes de bajar.` : ` Las temperaturas llevan ${sh.highDays} días más altas hasta ahora.`}
                </p>
              ) : (
              <p className="mt-2 text-sm">
                Your temperature rose from day {sh.firstHighDay}, staying above your coverline of {sh.coverline}{u} (the rule was met on day {sh.confirmedOnDay}).
                Ovulation most likely happened between day {sh.earliestOvulationDay} and day {sh.latestOvulationDay}. The average rise was about {sh.rise}{u}.
                {sh.highRunEnded ? ` Temperatures stayed higher for ${sh.highDays} days before dropping.` : ` Temperatures have stayed higher for ${sh.highDays} days so far.`}
              </p>
              )}
            </>
          )}
          {r.status === 'no-shift' && <Answer>{t('No clear shift found', 'No se ha encontrado un cambio claro')}</Answer>}
          {r.status === 'insufficient' && <Answer>{t('Not enough readings yet', 'Aún no hay lecturas suficientes')}</Answer>}
          <Chart readings={out.readings} result={r} />
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{r.notes.map((n, i) => <li key={i}>{lang === 'es' ? esNote(r.noteCodes[i], n) : n}</li>)}</ul>
          <Notice tone="info" title={t('BBT looks back, it does not predict', 'La temperatura basal mira atrás, no predice')}>
            {t('The rise happens after the egg is released, when your fertile window has mostly passed. It is not a reliable way to prevent pregnancy.', 'La subida ocurre después de que se libera el óvulo, cuando tu ventana fértil ya ha pasado en su mayor parte. No es un método fiable para evitar un embarazo.')}
          </Notice>
          {(r.suggestPregnancyTest || r.status !== 'shift') && (
            <Notice tone="caution" title={t('When to see a doctor', 'Cuándo acudir al médico')}>
              {t(`${r.suggestPregnancyTest ? 'Do a pregnancy test now. ' : ''}See a doctor if you have no periods for 3 months or more, very irregular cycles, or no shift over several cycles while trying to conceive (after 12 months, or 6 months if you are 35 or over).`, `${r.suggestPregnancyTest ? 'Hazte una prueba de embarazo ahora. ' : ''}Consulta con un médico si llevas 3 meses o más sin regla, si tus ciclos son muy irregulares o si no ves ningún cambio durante varios ciclos mientras buscas un embarazo (pasados 12 meses, o 6 meses si tienes 35 años o más).`)}
            </Notice>
          )}
        </div>
      )}
    >
      <SelectField label={t('Temperature unit', 'Unidad de temperatura')} value={unit} onChange={v => { setUnit(v); setOut(null); }}
        options={[{ value: 'C', label: 'Celsius (°C)' }, { value: 'F', label: 'Fahrenheit (°F)' }]} />
      <Field label={t(`Morning temperatures, day 1 first (up to ${MAX_DAYS} days)`, `Temperaturas de la mañana, empezando por el día 1 (hasta ${MAX_DAYS} días)`)}
        hint={lang === 'es' ? `Una lectura por día, en orden, empezando el primer día de tu regla. Sepáralas con saltos de línea, espacios o comas y usa un punto para los decimales (por ejemplo ${unit === 'C' ? '36.45' : '97.7'}). Escribe - si un día no mediste. Añade * después de una lectura afectada por enfermedad, alcohol o una mala noche (por ejemplo ${unit === 'C' ? '36.9*' : '98.4*'}).` : `One reading per day, in order, starting on the first day of your period. Separate with new lines, spaces or commas and use a full stop for decimals (for example ${unit === 'C' ? '36.45' : '97.7'}). Type - for a missed day. Add * after a reading affected by illness, alcohol or a poor night (for example ${unit === 'C' ? '36.9*' : '98.4*'}).`}>
        {id => (
          <textarea id={id} value={text} onChange={e => { setText(e.target.value); setOut(null); }} rows={8} spellCheck={false}
            placeholder={unit === 'C' ? '36.4\n36.5\n-\n36.45\n36.9*' : '97.5\n97.7\n-\n97.6\n98.4*'}
            className={`${inputCls} h-auto py-2 font-mono`} />
        )}
      </Field>
      <Submit>{t('Check my chart', 'Revisar mi gráfica')}</Submit>
    </ToolShell>
  );
}
