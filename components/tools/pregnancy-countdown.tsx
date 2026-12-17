'use client';
import { useEffect, useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import {
  countdown, parseSaved, serialise, STORAGE_KEY,
  type Countdown, type CountdownMode, type Milestone,
} from '@/lib/tools/logic/pregnancy-countdown';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const MS_EN: Record<Milestone['key'], string> = {
  tri2: 'Second trimester begins (week 13)', half: 'Halfway point (week 20)', tri3: 'Third trimester begins (week 27)',
  term: 'Early term begins (week 37)', due: 'Due date (week 40)',
};
const MS_ES: Record<Milestone['key'], string> = {
  tri2: 'Empieza el segundo trimestre (semana 13)', half: 'Mitad del embarazo (semana 20)', tri3: 'Empieza el tercer trimestre (semana 27)',
  term: 'Embarazo a término temprano (semana 37)', due: 'Fecha probable de parto (semana 40)',
};

function readSaved() {
  try { return parseSaved(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
}

export default function PregnancyCountdown() {
  const t = useT();
  const lang = useLang();
  const [mode, setMode] = useState<CountdownMode>('lmp');
  const [date, setDate] = useState('');
  const [remember, setRemember] = useState(false);
  const [res, setRes] = useState<Countdown | null>(null);
  const [err, setErr] = useState('');

  function compute(m: CountdownMode, ds: string): Countdown | null {
    const d = parseDate(ds);
    if (!d) { setErr(m === 'lmp' ? t('Enter the first day of your last period.', 'Indica el primer día de tu última regla.') : t('Enter your due date.', 'Indica tu fecha probable de parto.')); return null; }
    const r = countdown(m, d);
    if (!r.ok) {
      setErr(r.error === 'future'
        ? t('That start date is in the future. Please check it.', 'Esa fecha de inicio es futura. Revísala.')
        : t('That is more than 42 weeks ago. Please check the date, or talk to your midwife or doctor.', 'Han pasado más de 42 semanas. Revisa la fecha o habla con tu matrona o médico.'));
      return null;
    }
    return r.value;
  }

  // Restore a countdown the visitor chose to keep on this device.
  useEffect(() => {
    const s = readSaved();
    if (!s) return;
    setMode(s.mode); setDate(s.date); setRemember(true);
    const d = parseDate(s.date);
    const r = d ? countdown(s.mode, d) : null;
    if (r && r.ok) setRes(r.value);
  }, []);

  function run() {
    setErr(''); setRes(null);
    const v = compute(mode, date);
    if (!v) return;
    setRes(v);
    try {
      if (remember) localStorage.setItem(STORAGE_KEY, serialise({ mode, date }));
      else localStorage.removeItem(STORAGE_KEY);
    } catch { /* storage blocked: the countdown still works for this visit */ }
  }

  function forget() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* nothing to clear */ }
    setRemember(false); setRes(null); setDate(''); setErr('');
  }

  const fd = (d: Date) => fmtDate(d, lang);
  const privacy = remember
    ? t('Private: calculated in your browser. Your date is kept only on this device while the box above is ticked, and is never sent to us.', 'Privado: se calcula en tu navegador. Tu fecha solo se guarda en este dispositivo mientras la casilla de arriba esté marcada, y nunca se envía a nuestros servidores.')
    : t('Private: calculated in your browser, nothing is saved unless you tick the box above.', 'Privado: se calcula en tu navegador y no se guarda nada salvo que marques la casilla de arriba.');

  return (
    <ToolShell onSubmit={run} error={err} privacy={privacy}
      result={res && (
        <div>
          <Answer>{res.daysLeft > 0
            ? t(`${res.daysLeft} days to go until your due date`, `Faltan ${res.daysLeft} días para tu fecha probable de parto`)
            : res.daysLeft === 0 ? t('Today is your estimated due date', 'Hoy es tu fecha probable de parto')
            : t(`${-res.daysLeft} days past your estimated due date`, `Llevas ${-res.daysLeft} días desde tu fecha probable de parto`)}</Answer>
          <ul className="mt-3 space-y-1">
            <li><span className="text-muted-ink">{t('Estimated due date:', 'Fecha probable de parto:')}</span> <strong>{fd(res.due)}</strong></li>
            <li><span className="text-muted-ink">{t('You are:', 'Estás de:')}</span> <strong>{t(`${res.weeks} weeks ${res.days} days`, `${res.weeks} semanas y ${res.days} días`)}</strong></li>
            <li><span className="text-muted-ink">{t('Trimester:', 'Trimestre:')}</span> <strong>{res.trimester}</strong></li>
            <li><span className="text-muted-ink">{t('Weeks to go:', 'Semanas que faltan:')}</span> <strong>{res.daysLeft > 0 ? `${Math.floor(res.daysLeft / 7)} ${t('weeks', 'semanas')} ${res.daysLeft % 7} ${t('days', 'días')}` : '0'}</strong></li>
          </ul>
          <div className="mt-3" role="img" aria-label={t(`${res.percent} percent of the way to 40 weeks`, `${res.percent} por ciento del camino hasta las 40 semanas`)}>
            <div className="h-3 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary" style={{ width: `${res.percent}%` }} />
            </div>
            <p className="mt-1 text-sm text-muted-ink">{res.percent}% {t('of the way to 40 weeks', 'del camino hasta las 40 semanas')}</p>
          </div>
          <h3 className="mt-4 font-semibold">{t('Milestones', 'Hitos')}</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {res.milestones.map(m => (
              <li key={m.key} className={m.reached ? 'text-muted-ink' : ''}>
                {m.reached ? '✓ ' : '○ '}{lang === 'es' ? MS_ES[m.key] : MS_EN[m.key]}: <strong>{fd(m.date)}</strong>
              </li>
            ))}
          </ul>
          <Notice title={t('Dates can change', 'Las fechas pueden cambiar')}>
            {t('This is an estimate from the 40-week rule. If your dating scan gives a different due date, use the one your midwife or doctor gives you. Come back any time: the countdown updates itself each day.', 'Es una estimación con la regla de las 40 semanas. Si tu ecografía de datación da otra fecha, usa la que te indique tu matrona o médico. Vuelve cuando quieras: la cuenta atrás se actualiza sola cada día.')}
          </Notice>
          {remember && (
            <p className="mt-3 text-sm">
              <button type="button" onClick={forget} className="min-h-[44px] underline">{t('Forget my date on this device', 'Borrar mi fecha de este dispositivo')}</button>
            </p>
          )}
        </div>
      )}
    >
      <SelectField label={t('I know', 'Conozco')} value={mode} onChange={v => { setMode(v); setRes(null); }}
        options={[{ value: 'lmp', label: t('The first day of my last period', 'El primer día de mi última regla') }, { value: 'due', label: t('My due date', 'Mi fecha probable de parto') }]} />
      <DateField label={mode === 'lmp' ? t('First day of last period', 'Primer día de la última regla') : t('Due date', 'Fecha probable de parto')} value={date} onChange={setDate} />
      <label className="flex min-h-[44px] items-start gap-3 text-base">
        <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-primary" />
        <span>{t('Remember this date on this device so I can come back to it', 'Recordar esta fecha en este dispositivo para volver a verla')}</span>
      </label>
      <Submit>{t('Start my countdown', 'Empezar mi cuenta atrás')}</Submit>
    </ToolShell>
  );
}
