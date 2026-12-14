'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { timingFromPeriod, timingFromSex, MAX_CYCLE, MIN_CYCLE, type TestTiming } from '@/lib/tools/logic/pregnancy-test-timing';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { fmtDate, Answer, DateField, NumberField, Notice, SelectField, Submit, ToolShell, useLang, useT } from './ui';

export default function PregnancyTestTiming() {
  const tr = useT();
  const lang = useLang();
  const fd = (d: Date) => fmtDate(d, lang);
  const [mode, setMode] = useState<'sex' | 'period'>('sex');
  const [date, setDate] = useState(''); const [cycle, setCycle] = useState('28');
  const [res, setRes] = useState<TestTiming | null>(null); const [err, setErr] = useState('');

  function run() {
    setErr(''); setRes(null);
    const d = parseDate(date);
    if (!d) return setErr(mode === 'sex' ? tr('Enter the date of unprotected sex.', 'Indica la fecha de la relación sin protección.') : tr('Enter the first day of your last period.', 'Indica el primer día de tu última regla.'));
    const t = todayLocal();
    const r = mode === 'sex' ? timingFromSex(d, t) : timingFromPeriod(d, Number(cycle), t);
    if (!r) return setErr(mode === 'sex' ? tr('The date cannot be in the future.', 'La fecha no puede ser futura.') : tr(`Enter a past date and a cycle of ${MIN_CYCLE} to ${MAX_CYCLE} days.`, `Indica una fecha pasada y un ciclo de ${MIN_CYCLE} a ${MAX_CYCLE} días.`));
    setRes(r);
  }

  return (
    <ToolShell onSubmit={run} error={err}
      result={res && (
        <div>
          <Answer>{res.today === 'reliable' ? tr('You can take a test now and trust a negative', 'Puedes hacerte la prueba ahora y fiarte de un negativo') : res.today === 'early' ? tr(`A negative result is not reliable until ${fd(res.reliable)}`, `Un resultado negativo no es fiable hasta el ${fd(res.reliable)}`) : tr(`Too early to test: wait until ${fd(res.earliest)}`, `Es pronto para la prueba: espera hasta el ${fd(res.earliest)}`)}</Answer>
          <ul className="mt-3 space-y-1">
            <li><span className="text-muted-ink">{tr('Earliest a very sensitive test might show positive:', 'Lo más pronto que una prueba muy sensible podría dar positivo:')}</span> <strong>{fd(res.earliest)}</strong></li>
            <li><span className="text-muted-ink">{tr('A negative result is reliable from:', 'Un resultado negativo es fiable desde:')}</span> <strong>{fd(res.reliable)}</strong></li>
            {res.expectedPeriod && <li><span className="text-muted-ink">{tr('Period expected around:', 'Regla prevista hacia:')}</span> <strong>{fd(res.expectedPeriod)}</strong></li>}
            <li><span className="text-muted-ink">{tr('If negative but no period, retest between:', 'Si es negativa y no baja la regla, repite entre:')}</span> <strong>{fd(res.retestFrom)} {tr('and', 'y')} {fd(res.retestTo)}</strong></li>
          </ul>
          <Notice title={tr('Tips', 'Consejos')}>{tr('Use first-morning urine, follow the instructions on the box, and read the result in the stated time. A positive result is almost always right. See a clinician to confirm and for pregnancy care. Seek urgent help for severe one-sided pain, heavy bleeding or fainting.', 'Usa la primera orina de la mañana, sigue las instrucciones de la caja y lee el resultado en el tiempo indicado. Un positivo casi siempre es correcto. Acude a un profesional para confirmarlo y para el control del embarazo. Busca ayuda urgente si tienes dolor intenso en un lado, sangrado abundante o desmayos.')}</Notice>
        </div>
      )}
    >
      <SelectField label={tr('Work it out from', 'Calcular a partir de')} value={mode} onChange={v => { setMode(v); setRes(null); setDate(''); }} options={[{ value: 'sex', label: tr('Date of unprotected sex', 'Fecha de la relación sin protección') }, { value: 'period', label: tr('First day of my last period', 'Primer día de mi última regla') }]} />
      <DateField label={mode === 'sex' ? tr('Date of unprotected sex', 'Fecha de la relación sin protección') : tr('First day of last period', 'Primer día de la última regla')} value={date} onChange={setDate} />
      {mode === 'period' && <NumberField label={tr('Cycle length', 'Duración del ciclo')} unit={tr('days', 'días')} value={cycle} onChange={setCycle} min={MIN_CYCLE} max={MAX_CYCLE} step={1} hint={tr('If your cycles vary, use your longest recent cycle.', 'Si tus ciclos varían, usa el más largo de los últimos.')} />}
      <Submit>{tr('When can I test?', '¿Cuándo puedo hacer la prueba?')}</Submit>
    </ToolShell>
  );
}
