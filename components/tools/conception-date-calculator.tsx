'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { CONCEPTION_ERRORS_ES, conceptionNotesEs, estimateConception, validateConceptionInput, type ConceptionEstimate, type ConceptionInput, type DatingMethod } from '@/lib/tools/logic/conception-date';
import { Answer, DateField, Notice, NumberField, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

export default function ConceptionDateCalculator() {
  const tr = useT();
  const lang = useLang();
  const fd = (d: Date) => fmtDate(d, lang);
  const METHODS: { value: DatingMethod; label: string }[] = [
    { value: 'due-date', label: tr('My due date', 'Mi fecha probable de parto') },
    { value: 'lmp', label: tr('The first day of my last period', 'El primer día de mi última regla') },
    { value: 'ultrasound', label: tr('An ultrasound scan (weeks and days)', 'Una ecografía (semanas y días)') },
  ];
  const [method, setMethod] = useState<DatingMethod>('due-date');
  const [date, setDate] = useState('');
  const [cycle, setCycle] = useState('28');
  const [weeks, setWeeks] = useState('');
  const [days, setDays] = useState('0');
  const [error, setError] = useState('');
  const [result, setResult] = useState<ConceptionEstimate | null>(null);
  const [input, setInput] = useState<ConceptionInput | null>(null);

  function run() {
    setResult(null);
    const parsed = parseDate(date);
    if (!parsed) return setError(method === 'ultrasound' ? tr('Please enter the date of your scan.', 'Indica la fecha de tu ecografía.') : tr('Please enter a valid date.', 'Indica una fecha válida.'));
    const inp: ConceptionInput = {
      method, date: parsed,
      cycleLength: method === 'lmp' ? Number(cycle) : undefined,
      weeks: method === 'ultrasound' ? (weeks.trim() === '' ? undefined : Number(weeks)) : undefined,
      days: method === 'ultrasound' ? (days.trim() === '' ? undefined : Number(days)) : undefined,
    };
    if (method === 'lmp' && cycle.trim() === '') return setError(tr('Enter your usual cycle length, or 28 if you are not sure.', 'Indica la duración habitual de tu ciclo, o 28 si no estás segura.'));
    const problem = validateConceptionInput(inp, todayLocal());
    if (problem) return setError(lang === 'es' ? (CONCEPTION_ERRORS_ES[problem] ?? problem) : problem);
    setError('');
    setInput(inp);
    setResult(estimateConception(inp));
  }
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setResult(null); };

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={result && (
        <div>
          <p className="text-sm text-muted-ink">{tr('Most likely conception date', 'Fecha de concepción más probable')}</p>
          <Answer>{fd(result.conception)}</Answer>
          <p className="mt-2">{tr(
            `Realistic range: ${fd(result.likelyStart)} to ${fd(result.likelyEnd)} (about ${result.marginDays} days either side).`,
            `Rango realista: del ${fd(result.likelyStart)} al ${fd(result.likelyEnd)} (unos ${result.marginDays} días a cada lado).`,
          )}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li><strong>{tr('Sex that could have led to this pregnancy:', 'Relaciones que pudieron dar lugar a este embarazo:')}</strong> {tr(
              `${fd(result.sexWindowStart)} to ${fd(result.sexWindowEnd)}. Sperm can survive up to 5 days, so it may have been days before the egg was fertilised.`,
              `del ${fd(result.sexWindowStart)} al ${fd(result.sexWindowEnd)}. Los espermatozoides pueden sobrevivir hasta 5 días, así que la relación pudo ser varios días antes de que se fecundara el óvulo.`,
            )}</li>
            <li><strong>{tr('Implantation:', 'Implantación:')}</strong> {tr(
              `usually ${fd(result.implantationStart)} to ${fd(result.implantationEnd)}.`,
              `normalmente entre el ${fd(result.implantationStart)} y el ${fd(result.implantationEnd)}.`,
            )}</li>
            <li><strong>{tr('First day of last period (as counted):', 'Primer día de la última regla (según el cálculo):')}</strong> {fd(result.lmp)}</li>
            <li><strong>{tr('Due date:', 'Fecha probable de parto:')}</strong> {fd(result.dueDate)}</li>
          </ul>
          {(lang === 'es' && input ? conceptionNotesEs(input, result) : result.notes).map((n, i) => <p key={i} className="mt-2 text-sm">{n}</p>)}
          <Notice tone="caution" title={tr('This is an estimate, not proof', 'Es una estimación, no una prueba')}>
            {tr(
              'Doctors date a pregnancy from your last period or a scan, and they assume ovulation on day 14. Real ovulation varies, so only the range is reliable. If dates matter for a legal or personal reason, a conception date cannot settle it. See your midwife or doctor if you have any worries about your pregnancy dates.',
              'Los médicos datan el embarazo a partir de tu última regla o de una ecografía y suponen ovulación el día 14. La ovulación real varía, así que solo el rango es fiable. Si las fechas importan por un motivo legal o personal, una fecha de concepción no puede resolverlo. Consulta con tu matrona o tu médico si tienes dudas sobre las fechas de tu embarazo.',
            )}
          </Notice>
        </div>
      )}
    >
      <SelectField label={tr('Work out my conception date from', 'Calcular mi fecha de concepción a partir de')} value={method} onChange={reset(v => { setMethod(v); setError(''); })} options={METHODS} />
      <DateField
        label={method === 'due-date' ? tr('Due date', 'Fecha probable de parto') : method === 'lmp' ? tr('First day of your last period', 'Primer día de tu última regla') : tr('Date of your scan', 'Fecha de tu ecografía')}
        value={date} onChange={reset(setDate)}
        hint={method === 'due-date' ? tr('The due date your doctor, midwife or scan gave you.', 'La fecha de parto que te dio tu médico, tu matrona o la ecografía.') : method === 'lmp' ? tr('Day 1 is the first day of full bleeding.', 'El día 1 es el primer día de sangrado completo.') : tr('The day the scan was done, as printed on the report.', 'El día en que se hizo la ecografía, tal como figura en el informe.')}
      />
      {method === 'lmp' && <NumberField label={tr('Usual cycle length', 'Duración habitual del ciclo')} unit={tr('days', 'días')} value={cycle} onChange={reset(setCycle)} min={21} max={45} step={1} hint={tr('Day 1 of one period to day 1 of the next. Use 28 if you are not sure.', 'Del día 1 de una regla al día 1 de la siguiente. Usa 28 si no estás segura.')} />}
      {method === 'ultrasound' && (
        <div className="grid grid-cols-2 gap-3">
          <NumberField label={tr('Weeks', 'Semanas')} value={weeks} onChange={reset(setWeeks)} min={4} max={41} step={1} hint={tr('Gestational age on the scan', 'Edad gestacional en la ecografía')} />
          <NumberField label={tr('Days', 'Días')} value={days} onChange={reset(setDays)} min={0} max={6} step={1} hint={tr('0 to 6', '0 a 6')} />
        </div>
      )}
      <Submit>{tr('Estimate conception date', 'Calcular fecha de concepción')}</Submit>
    </ToolShell>
  );
}
