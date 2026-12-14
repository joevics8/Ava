'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { fromLmp, fromWeeksDays, type MonthsResult } from '@/lib/tools/logic/pregnancy-months';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { Answer, DateField, NumberField, Notice, SelectField, Submit, ToolShell, useT } from './ui';

export default function PregnancyWeeksToMonths() {
  const t = useT();
  const [mode, setMode] = useState<'weeks' | 'lmp'>('weeks');
  const [weeks, setWeeks] = useState('20'); const [days, setDays] = useState('0'); const [lmp, setLmp] = useState('');
  const [res, setRes] = useState<MonthsResult | null>(null); const [err, setErr] = useState('');

  function run() {
    setErr(''); setRes(null);
    const r = mode === 'weeks' ? fromWeeksDays(Number(weeks), Number(days)) : (() => { const d = parseDate(lmp); return d ? fromLmp(d, todayLocal()) : null; })();
    if (!r) return setErr(mode === 'weeks' ? 'Enter weeks from 0 to 42 and days from 0 to 6.' : 'Enter the first day of your last period (a past date within the last 42 weeks).');
    setRes(r);
  }

  return (
    <ToolShell onSubmit={run} error={err}
      result={res && (
        <div>
          <Answer>{t(
            `${res.weeks} weeks ${res.days ? `${res.days} days ` : ''}is about ${res.completedMonths} month${res.completedMonths === 1 ? '' : 's'}${res.extraWeeks ? ` and ${res.extraWeeks} week${res.extraWeeks === 1 ? '' : 's'}` : ''}`,
            `${res.weeks} semanas ${res.days ? `y ${res.days} días ` : ''}son unos ${res.completedMonths} ${res.completedMonths === 1 ? 'mes' : 'meses'}${res.extraWeeks ? ` y ${res.extraWeeks} ${res.extraWeeks === 1 ? 'semana' : 'semanas'}` : ''}`,
          )}</Answer>
          <ul className="mt-3 space-y-1">
            <li><span className="text-muted-ink">{t('You are in month', 'Estás en el mes')}</span> <strong>{res.currentMonth}</strong> <span className="text-muted-ink">{t('of 9', 'de 9')}</span></li>
            <li><span className="text-muted-ink">{t('Trimester:', 'Trimestre:')}</span> <strong>{res.trimester}</strong></li>
            <li><span className="text-muted-ink">{t('Time left to 40 weeks:', 'Tiempo que falta para las 40 semanas:')}</span> <strong>{res.pastDue ? t('You have reached 40 weeks', 'Has llegado a las 40 semanas') : t(`${res.weeksLeft} weeks ${res.daysLeft} days`, `${res.weeksLeft} semanas y ${res.daysLeft} días`)}</strong></li>
          </ul>
          {res.veryLate && <Notice tone="caution" title={t('42 weeks or more', '42 semanas o más')}>{t('Talk to your midwife or doctor about your care now.', 'Habla ya con tu matrona o médico sobre tu atención.')}</Notice>}
        </div>
      )}
    >
      <SelectField label={t('I know', 'Conozco')} value={mode} onChange={v => { setMode(v); setRes(null); }} options={[{ value: 'weeks', label: t('How many weeks pregnant I am', 'Cuántas semanas de embarazo tengo') }, { value: 'lmp', label: t('The first day of my last period', 'El primer día de mi última regla') }]} />
      {mode === 'weeks' ? (
        <div className="grid grid-cols-2 gap-4">
          <NumberField label={t('Weeks', 'Semanas')} value={weeks} onChange={setWeeks} min={0} max={42} step={1} />
          <NumberField label={t('Days', 'Días')} value={days} onChange={setDays} min={0} max={6} step={1} />
        </div>
      ) : <DateField label={t('First day of your last period', 'Primer día de tu última regla')} value={lmp} onChange={setLmp} />}
      <Submit>{t('Convert to months', 'Convertir a meses')}</Submit>
    </ToolShell>
  );
}
