'use client';
import { useState } from 'react';
import { assessEmergencyContraception, ecTextEs, hoursBetween, type EcResult } from '@/lib/tools/logic/emergency-contraception';
import { Answer, Field, Notice, NumberField, SelectField, Submit, ToolShell, inputCls, useLang, useT } from './ui';

export default function EmergencyContraceptionWindow() {
  const t = useT();
  const lang = useLang();
  const [mode, setMode] = useState<'hours' | 'when'>('hours');
  const [hours, setHours] = useState('');
  const [when, setWhen] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<EcResult | null>(null);

  function run() {
    setError(''); setResult(null);
    let h: number;
    if (mode === 'hours') h = Number(hours);
    else {
      const ms = Date.parse(when);
      if (!when || Number.isNaN(ms)) return setError(t('Please enter the date and time.', 'Indica la fecha y la hora.'));
      h = hoursBetween(ms, Date.now());
    }
    if (!Number.isFinite(h) || h < 0 || (mode === 'hours' && hours.trim() === '')) return setError(mode === 'hours' ? t('Enter how many hours ago it happened (0 or more).', 'Indica hace cuántas horas ocurrió (0 o más).') : t('That time is in the future.', 'Esa hora es futura.'));
    setResult(assessEmergencyContraception({ hoursSince: h, weightKg: weight ? Number(weight) : null, bmi: bmi ? Number(bmi) : null }));
  }

  const es = result && lang === 'es' ? ecTextEs(result) : null;

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={result && (
        <div>
          <Answer>{es ? es.headline : result.headline}</Answer>
          <ul className="mt-4 space-y-3">
            {result.options.map((o, idx) => (
              <li key={o.id} className={`rounded-xl border p-3 ${o.available ? 'border-primary bg-white' : 'border-line bg-white/60 opacity-70'}`}>
                <p className="font-semibold">{es ? es.options[idx].name : o.name} <span className="font-normal text-muted-ink">· {o.available ? t(`about ${Math.floor(o.hoursLeft)} hours left`, `quedan unas ${Math.floor(o.hoursLeft)} horas`) : t(`past its ${o.windowHours}-hour window`, `fuera de su plazo de ${o.windowHours} horas`)}</span></p>
                <p className="text-sm text-muted-ink">{es ? es.options[idx].effectiveness : o.effectiveness}</p>
                {o.available && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{(es ? es.options[idx].notes : o.notes).map((n, i) => <li key={i}>{n}</li>)}</ul>}
              </li>
            ))}
          </ul>
          <Notice tone="caution" title={t('Good to know', 'Conviene saber')}>
            <ul className="list-disc space-y-1 pl-5">{(es ? es.general : result.general).map((g, i) => <li key={i}>{g}</li>)}</ul>
          </Notice>
          <Notice title={t('Where to get it', 'Dónde conseguirla')}>{t('A pharmacy, sexual health clinic, GP or family planning service. The copper IUD needs a clinician to fit it.', 'En una farmacia, un centro de salud sexual, con tu médico de cabecera o en planificación familiar. El DIU de cobre lo tiene que colocar un profesional sanitario.')}</Notice>
        </div>
      )}
    >
      <SelectField label={t('How do you want to enter the time?', '¿Cómo quieres indicar el tiempo?')} value={mode} onChange={v => { setMode(v); setResult(null); }}
        options={[{ value: 'hours', label: t('I know how many hours ago', 'Sé cuántas horas han pasado') }, { value: 'when', label: t('I know the date and time', 'Sé la fecha y la hora') }]} />
      {mode === 'hours'
        ? <NumberField label={t('Hours since sex without a condom (or a condom failure)', 'Horas desde la relación sin preservativo (o un fallo del preservativo)')} value={hours} onChange={setHours} min={0} step={1} unit={t('hours', 'horas')} hint={t('24 hours is 1 day. 5 days is 120 hours.', '24 horas es 1 día. 5 días son 120 horas.')} />
        : <Field label={t('Date and time it happened', 'Fecha y hora en que ocurrió')}>{id => <input id={id} type="datetime-local" value={when} onChange={e => setWhen(e.target.value)} className={inputCls} />}</Field>}
      <div className="grid grid-cols-2 items-end gap-4">
        <NumberField label={t('Weight (optional)', 'Peso (opcional)')} value={weight} onChange={setWeight} min={20} max={300} step={0.1} unit="kg" />
        <NumberField label={t('Or BMI (optional)', 'O IMC (opcional)')} value={bmi} onChange={setBmi} min={10} max={80} step={0.1} />
      </div>
      <p className="text-xs text-muted-ink">{t('Weight can change which pill works best. Leave both blank if you prefer.', 'El peso puede influir en qué pastilla funciona mejor. Puedes dejar ambos campos vacíos si lo prefieres.')}</p>
      <Submit>{t('Show my options', 'Ver mis opciones')}</Submit>
    </ToolShell>
  );
}
