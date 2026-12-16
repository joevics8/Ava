'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { assessWindow, HIV_TESTS, HIV_TEST_LABELS_ES, INFECTION_LABELS_ES, windowLabelEs, windowNotesEs, type HivTest, type Infection, type WindowResult } from '@/lib/tools/logic/sti-window';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const INFECTIONS: { value: Infection; label: string }[] = [
  { value: 'hiv', label: 'HIV' }, { value: 'chlamydia', label: 'Chlamydia' }, { value: 'gonorrhoea', label: 'Gonorrhoea' }, { value: 'syphilis', label: 'Syphilis' },
];

export default function StiHivWindowPeriod() {
  const t = useT();
  const lang = useLang();
  const fd = (d: Date) => fmtDate(d, lang);
  const [infection, setInfection] = useState<Infection>('hiv');
  const [hivTest, setHivTest] = useState<HivTest>('lab-ag-ab');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<WindowResult | null>(null);

  function run() {
    setError(''); setResult(null);
    const exposure = parseDate(date);
    if (!exposure) return setError(t('Please enter a valid date.', 'Indica una fecha válida.'));
    const r = assessWindow({ exposure, infection, hivTest, today: new Date() });
    if (r.status === 'invalid') return setError(t('That date is in the future.', 'Esa fecha es futura.'));
    setResult(r);
  }
  const headline = (r: WindowResult) => r.status === 'conclusive' ? t('A test now gives a conclusive result.', 'Una prueba ahora da un resultado concluyente.')
    : r.status === 'testable' ? t('A test now can detect it, but repeat it later to be sure.', 'Una prueba ahora puede detectarla, pero repítela más adelante para estar segura o seguro.')
    : r.earliest ? t(`Too early for a reliable test. Earliest: ${fd(r.earliest)}.`, `Es pronto para una prueba fiable. Lo más pronto: ${fd(r.earliest)}.`) : t(`Wait until ${fd(r.conclusive)} for a conclusive result.`, `Espera hasta el ${fd(r.conclusive)} para un resultado concluyente.`);

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={result && (
        <div>
          {result.pepUrgent && (
            <Notice tone="urgent" title={t('Do not wait: ask about HIV prevention medicine (PEP)', 'No esperes: pregunta por el medicamento para prevenir el VIH (PEP)')}>
              {t('PEP can prevent HIV if started within 72 hours of exposure, and the sooner the better. Go to an emergency department or sexual health clinic now. Testing dates below do not apply to this decision.', 'La PEP puede prevenir el VIH si se empieza en las 72 horas posteriores a la exposición, y cuanto antes, mejor. Acude ahora a urgencias o a un centro de salud sexual. Las fechas de prueba de abajo no influyen en esta decisión.')}
            </Notice>
          )}
          <p className="mt-3 text-sm text-muted-ink">{lang === 'es' ? windowLabelEs(infection, hivTest) : result.label}</p>
          <Answer>{headline(result)}</Answer>
          <ul className="mt-3 space-y-1">
            {result.earliest && result.earliestDays !== result.conclusiveDays && <li><span className="text-muted-ink">{t('Earliest reliable test:', 'Primera prueba fiable:')}</span> <strong>{fd(result.earliest)}</strong> ({t('day', 'día')} {result.earliestDays})</li>}
            <li><span className="text-muted-ink">{t('Conclusive from:', 'Concluyente desde:')}</span> <strong>{fd(result.conclusive)}</strong> ({t('day', 'día')} {result.conclusiveDays})</li>
            <li><span className="text-muted-ink">{t('Days since exposure:', 'Días desde la exposición:')}</span> <strong>{result.daysSince}</strong></li>
          </ul>
          <Notice title={t('Remember', 'Recuerda')}><ul className="list-disc space-y-1 pl-5">{(lang === 'es' ? windowNotesEs(infection) : result.notes).map((n, i) => <li key={i}>{n}</li>)}</ul></Notice>
        </div>
      )}
    >
      <SelectField label={t('Which infection?', '¿Qué infección?')} value={infection} onChange={v => { setInfection(v); setResult(null); }} options={INFECTIONS.map(i => ({ value: i.value, label: lang === 'es' ? INFECTION_LABELS_ES[i.value] : i.label }))} />
      {infection === 'hiv' && (
        <SelectField label={t('Which kind of HIV test?', '¿Qué tipo de prueba de VIH?')} value={hivTest} onChange={v => { setHivTest(v); setResult(null); }}
          options={(Object.keys(HIV_TESTS) as HivTest[]).map(k => ({ value: k, label: lang === 'es' ? HIV_TEST_LABELS_ES[k] : HIV_TESTS[k].label }))}
          hint={t('Not sure? Ask the clinic. Most clinic blood tests are antigen/antibody tests.', '¿No estás segura o seguro? Pregunta en el centro. La mayoría de los análisis de sangre en clínica son de antígeno/anticuerpo.')} />
      )}
      <DateField label={t('Date of the possible exposure', 'Fecha de la posible exposición')} value={date} onChange={v => { setDate(v); setResult(null); }} hint={t('If there was more than one, use the most recent.', 'Si hubo más de una, usa la más reciente.')} />
      <Submit>{t('Find my testing dates', 'Ver mis fechas de prueba')}</Submit>
    </ToolShell>
  );
}
