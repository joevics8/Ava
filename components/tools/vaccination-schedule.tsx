'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { buildSchedule, PRESETS, type PresetId, type ScheduleRow } from '@/lib/tools/logic/vaccination';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { DOSE_ES, FOOTNOTES_ES, LABEL_ES, NOTE_ES, PROTECTS_ES, REGIONAL_ES, SOURCE_ES, VACCINE_ES } from '@/lib/tools/logic/vaccination-es';
import { fmtDate, DateField, Notice, SelectField, Submit, ToolShell, useLang, useT } from './ui';

const TAG: Record<ScheduleRow['status'], string> = { 'due-now': 'Due now', upcoming: 'Upcoming', past: 'Past' };
const TAG_ES: Record<ScheduleRow['status'], string> = { 'due-now': 'Toca ahora', upcoming: 'Próxima', past: 'Pasada' };
const tr = (map: Record<string, string>, s: string) => map[s] ?? s;
const TAG_CLS: Record<ScheduleRow['status'], string> = { 'due-now': 'bg-marigold text-ink', upcoming: 'bg-white text-ink border border-line', past: 'bg-wash text-muted-ink border border-line' };

export default function VaccinationSchedule() {
  const t = useT();
  const lang = useLang();
  const es = lang === 'es';
  const [dob, setDob] = useState(''); const [preset, setPreset] = useState<PresetId>('who');
  const [rows, setRows] = useState<ScheduleRow[] | null>(null); const [err, setErr] = useState('');

  function run() {
    setErr(''); setRows(null);
    const d = parseDate(dob);
    if (!d) return setErr(t('Enter your child’s date of birth.', 'Indica la fecha de nacimiento de tu hijo o hija.'));
    const r = buildSchedule(preset, d, todayLocal());
    if (!r) return setErr(t('The date cannot be in the future or more than 16 years ago.', 'La fecha no puede ser futura ni de hace más de 16 años.'));
    setRows(r);
  }
  const p = PRESETS[preset];

  return (
    <ToolShell onSubmit={run} error={err}
      result={rows && (
        <div>
          <ol className="space-y-2">
            {rows.map((r, i) => (
              <li key={i} className="rounded-xl border border-line bg-white p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{es ? tr(VACCINE_ES, r.vaccine) : r.vaccine} <span className="font-normal text-muted-ink">({es ? tr(DOSE_ES, r.dose) : r.dose})</span></p>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${TAG_CLS[r.status]}`}>{es ? TAG_ES[r.status] : TAG[r.status]}</span>
                </div>
                <p className="text-sm text-muted-ink">{es ? tr(PROTECTS_ES, r.protects) : r.protects}</p>
                <p className="mt-1 text-sm">{fmtDate(r.from, lang)} {t('to', 'al')} {fmtDate(r.until, lang)}{r.regional ? ` · ${es ? tr(REGIONAL_ES, r.regional) : r.regional}` : ''}</p>
                {r.note && <p className="text-xs text-muted-ink">{es ? tr(NOTE_ES, r.note) : r.note}</p>}
              </li>
            ))}
          </ol>
          <Notice title={es ? SOURCE_ES[preset] : p.source}>
            {(es ? FOOTNOTES_ES[preset] : p.footnotes).join(' ')} {t('National schedules differ. Your child’s vaccination card and local clinic decide what is due. If a dose was missed, ask the clinic: most can be given late, and there is usually no need to restart.', 'Los calendarios nacionales son distintos. La cartilla de vacunación de tu hijo y tu centro de salud deciden qué toca. Si se pasó una dosis, pregunta en el centro: la mayoría se pueden poner con retraso y normalmente no hace falta empezar de nuevo.')}
          </Notice>
        </div>
      )}
    >
      <DateField label={t('Child’s date of birth', 'Fecha de nacimiento del niño o la niña')} value={dob} onChange={setDob} />
      <SelectField label={t('Schedule', 'Calendario')} value={preset} onChange={v => { setPreset(v); setRows(null); }} options={(Object.keys(PRESETS) as PresetId[]).map(id => ({ value: id, label: es ? LABEL_ES[id] : PRESETS[id].label }))} />
      <Submit>{t('Show the schedule', 'Mostrar el calendario')}</Submit>
    </ToolShell>
  );
}
