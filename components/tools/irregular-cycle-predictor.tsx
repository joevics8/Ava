'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { analyseCycles, parseCycleLengths, MAX_CYCLES, MAX_LENGTH, MIN_CYCLES, MIN_LENGTH, type ClinicNoteKey, type CycleAnalysis, type ParseErrorCode } from '@/lib/tools/logic/irregular-cycle';
import { Answer, DateField, Field, Notice, Submit, ToolShell, fmtDate, inputCls, useLang, useT } from './ui';

const REG_LABEL = { regular: 'Fairly regular', borderline: 'Borderline irregular', irregular: 'Irregular' } as const;
const REG_LABEL_ES = { regular: 'Bastante regular', borderline: 'Irregularidad leve', irregular: 'Irregular' } as const;
const NOTE_ES: Record<ClinicNoteKey, string> = {
  short: 'Uno o más de tus ciclos duró menos de 21 días.',
  long: 'Uno o más de tus ciclos duró más de 35 días.',
  varies: 'La duración de tu ciclo varía 10 días o más.',
};

function parseErrorEs(code: ParseErrorCode, token?: string): string {
  switch (code) {
    case 'too-few': return `Indica al menos ${MIN_CYCLES} duraciones de ciclo, separadas por comas.`;
    case 'too-many': return `Indica como máximo ${MAX_CYCLES} duraciones de ciclo (las más recientes).`;
    case 'not-number': return `"${token}" no es un número entero de días.`;
    default: return `Cada ciclo debe durar entre ${MIN_LENGTH} y ${MAX_LENGTH} días. Cuenta desde el primer día de una regla hasta el primer día de la siguiente.`;
  }
}

export default function IrregularCyclePredictor() {
  const t = useT();
  const lang = useLang();
  const es = lang === 'es';
  const fd = (d: Date) => fmtDate(d, lang);
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [a, setA] = useState<CycleAnalysis | null>(null);

  function run() {
    setError(''); setA(null);
    const start = parseDate(date);
    if (!start) return setError(t('Please enter a valid date for the first day of your last period.', 'Indica una fecha válida para el primer día de tu última regla.'));
    const parsed = parseCycleLengths(text);
    if (parsed.error) return setError(es && parsed.errorCode ? parseErrorEs(parsed.errorCode, parsed.errorToken) : parsed.error);
    setA(analyseCycles(parsed.values, start));
  }

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={a && (
        <div>
          <Answer>{t(`Next period: ${fd(a.nextEarliest)} to ${fd(a.nextLatest)}`, `Próxima regla: del ${fd(a.nextEarliest)} al ${fd(a.nextLatest)}`)}</Answer>
          <p className="mt-1 text-sm text-muted-ink">{t(`Most likely around ${fd(a.nextLikely)} (your average cycle is ${a.average} days).`, `Lo más probable es hacia el ${fd(a.nextLikely)} (tu ciclo medio dura ${String(a.average).replace('.', ',')} días).`)}</p>
          <ul className="mt-4 space-y-1">
            <li><span className="text-muted-ink">{t('Shortest cycle:', 'Ciclo más corto:')}</span> <strong>{a.shortest} {t('days', 'días')}</strong></li>
            <li><span className="text-muted-ink">{t('Longest cycle:', 'Ciclo más largo:')}</span> <strong>{a.longest} {t('days', 'días')}</strong></li>
            <li><span className="text-muted-ink">{t('Difference:', 'Diferencia:')}</span> <strong>{a.variation} {t('days', 'días')}</strong> ({es ? REG_LABEL_ES[a.regularity] : REG_LABEL[a.regularity]})</li>
            <li>
              <span className="text-muted-ink">{t('Estimated fertile days:', 'Días fértiles estimados:')}</span>{' '}
              <strong>{a.fertileStart && a.fertileEnd
                ? t(`${fd(a.fertileStart)} to ${fd(a.fertileEnd)} (cycle days ${a.fertileStartDay} to ${a.fertileEndDay})`, `del ${fd(a.fertileStart)} al ${fd(a.fertileEnd)} (días ${a.fertileStartDay} a ${a.fertileEndDay} del ciclo)`)
                : t('cannot be estimated reliably', 'no se pueden estimar con fiabilidad')}</strong>
            </li>
          </ul>
          <Notice tone="caution" title={t('A rough guide, not contraception', 'Una guía aproximada, no un método anticonceptivo')}>
            {es
              ? (a.fertileStart ? 'Esta estimación del método del calendario se ensancha cuanto más varían tus ciclos' + (a.wideWindow ? ', y los tuyos varían mucho, así que la ventana es larga. ' : '. ') : 'Tu ciclo más corto es demasiado corto para que la regla del calendario dé un día de inicio útil. ')
              : (a.fertileStart ? 'This calendar-method estimate gets wider the more your cycles vary' + (a.wideWindow ? ', and yours varies a lot, so the window is long. ' : '. ') : 'Your shortest cycle is too short for the calendar rule to give a useful start day. ')}
            {t('Calendar estimates alone are not a reliable way to prevent pregnancy. Ovulation tests or temperature tracking are more precise if you are trying to conceive.', 'Las estimaciones del calendario por sí solas no son una forma fiable de evitar el embarazo. Si buscas quedarte embarazada, los tests de ovulación o el registro de la temperatura son más precisos.')}
          </Notice>
          {a.clinicNotes.length > 0 && (
            <Notice tone="caution" title={t('Worth mentioning to a clinician', 'Conviene comentarlo con un profesional')}>
              <ul className="list-disc pl-5">{a.clinicNotes.map((n, i) => <li key={n}>{es ? NOTE_ES[a.clinicNoteKeys[i]] : n}</li>)}</ul>
            </Notice>
          )}
        </div>
      )}
    >
      <DateField label={t('First day of your last period', 'Primer día de tu última regla')} value={date} onChange={setDate} />
      <Field label={t('Your last 3 to 12 cycle lengths, in days', 'La duración de tus últimos 3 a 12 ciclos, en días')} hint={t('Count from the first day of one period to the first day of the next. Example: 28, 31, 27, 35', 'Cuenta desde el primer día de una regla hasta el primer día de la siguiente. Ejemplo: 28, 31, 27, 35')}>
        {id => <input id={id} type="text" inputMode="numeric" autoComplete="off" placeholder="28, 31, 27, 35" value={text} onChange={e => setText(e.target.value)} className={inputCls} />}
      </Field>
      <Submit>{t('Predict my next period', 'Predecir mi próxima regla')}</Submit>
    </ToolShell>
  );
}
