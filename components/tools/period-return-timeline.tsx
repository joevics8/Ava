'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { periodReturnWindow, SCENARIOS, type ReturnWindow, type Scenario } from '@/lib/tools/logic/period-return';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const SCENARIOS_ES: Record<Scenario, { label: string; dateLabel: string; summary: string; notes: string[] }> = {
  'birth-not-breastfeeding': {
    label: 'Después de tener un bebé, sin dar el pecho', dateLabel: 'Fecha del parto',
    summary: 'La regla suele volver entre 6 y 12 semanas después del parto.',
    notes: ['El sangrado de las primeras semanas tras el parto (loquios) no es una regla.', 'Puedes ovular, y quedarte embarazada, a partir de unas 3 semanas después del parto, antes de tu primera regla.'],
  },
  'birth-breastfeeding': {
    label: 'Después de tener un bebé, dando el pecho', dateLabel: 'Fecha del parto',
    summary: 'Varía mucho. Si das solo leche materna, de día y de noche, es frecuente que la regla no aparezca durante varios meses. Suele volver cuando se espacian las tomas o empiezan los sólidos.',
    notes: ['La fertilidad puede volver antes de tu primera regla, así que no te fíes solo de que "todavía no me ha bajado" como anticoncepción.', 'La regla puede volver antes, por ejemplo cuando las tomas son menos frecuentes, o después del año en algunas personas.', 'Consulta con un profesional si estás preocupada, o si dejaste de dar el pecho hace más de 3 meses y sigues sin regla.'],
  },
  'miscarriage-or-abortion': {
    label: 'Después de un aborto espontáneo o una interrupción del embarazo', dateLabel: 'Fecha del aborto o del procedimiento',
    summary: 'La primera regla suele llegar entre 4 y 6 semanas después.',
    notes: ['La ovulación puede producirse en unas 2 semanas, así que puedes quedarte embarazada antes de tu primera regla.', 'Acude a urgencias el mismo día si tienes sangrado abundante (empapar una compresa cada hora durante 2 horas), dolor intenso, fiebre o flujo con mal olor.'],
  },
  'stop-combined-pill': {
    label: 'Después de dejar la píldora combinada', dateLabel: 'Fecha en que tomaste la última píldora',
    summary: 'La regla natural suele volver en 1 a 3 meses, aunque en algunas personas tarda más.',
    notes: ['Puede aparecer un sangrado por deprivación a los pocos días de dejarla. No es lo mismo que una regla natural.', 'Puedes ovular, y quedarte embarazada, en el primer ciclo tras dejarla.', 'Es frecuente tener ciclos irregulares al principio, y suelen estabilizarse.'],
  },
  'stop-injection': {
    label: 'Después de dejar la inyección anticonceptiva', dateLabel: 'Fecha de tu última inyección',
    summary: 'La regla puede tardar varios meses en volver. De media son unos 10 meses desde la última inyección, y puede tardar hasta un año o más.',
    notes: ['Cuenta desde la fecha de tu última inyección, no desde el momento en que debía dejar de hacer efecto.', 'Puedes ovular antes de tu primera regla, así que usa anticoncepción si no quieres quedarte embarazada.', 'Si quieres un embarazo, díselo a un profesional. Podrá orientarte sobre los plazos.'],
  },
  'remove-implant-or-iud': {
    label: 'Después de retirar un implante o un DIU (hormonal o de cobre)', dateLabel: 'Fecha en que te lo retiraron',
    summary: 'La fertilidad suele volver pronto. La regla suele volver entre unas semanas y 3 meses después.',
    notes: ['Puedes quedarte embarazada de inmediato, así que usa anticoncepción si no lo deseas.', 'Si usabas un método hormonal, los primeros ciclos pueden ser irregulares.', 'El DIU de cobre no elimina la regla, así que tu ciclo habitual simplemente continúa.'],
  },
};

export default function PeriodReturnTimeline() {
  const t = useT();
  const lang = useLang();
  const es = lang === 'es';
  const fd = (d: Date) => fmtDate(d, lang);
  const [scenario, setScenario] = useState<Scenario>('birth-not-breastfeeding');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [w, setW] = useState<ReturnWindow | null>(null);
  const info = SCENARIOS[scenario];
  const tx = (s: Scenario) => SCENARIOS_ES[s];

  function run() {
    setError(''); setW(null);
    const event = parseDate(date);
    if (!event) return setError(t('Please enter a valid date.', 'Indica una fecha válida.'));
    const r = periodReturnWindow(scenario, event, new Date());
    if (!r) return setError(t('That date is in the future.', 'Esa fecha es futura.'));
    setW(r);
  }

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={w && (
        <div>
          <Answer>{w.info.wide ? t('This varies widely.', 'Esto varía mucho.') : t(`Typically ${fd(w.start)} to ${fd(w.end)}`, `Lo habitual: del ${fd(w.start)} al ${fd(w.end)}`)}</Answer>
          <p className="mt-2">{es ? tx(w.info.id).summary : w.info.summary}</p>
          <ul className="mt-3 space-y-1">
            <li><span className="text-muted-ink">{t('Typical range:', 'Rango habitual:')}</span> <strong>{fd(w.start)} {t('to', 'al')} {fd(w.end)}</strong></li>
            {w.typical && <li><span className="text-muted-ink">{t('On average:', 'De media:')}</span> <strong>{t('around', 'hacia el')} {fd(w.typical)}</strong></li>}
            {w.askFrom && <li><span className="text-muted-ink">{t('If no period by:', 'Si no ha bajado para el:')}</span> <strong>{fd(w.askFrom)}{t(', ask a clinician', ', consulta a un profesional')}</strong></li>}
          </ul>
          <p className="mt-3 text-sm text-muted-ink">
            {w.phase === 'before'
              ? t('You are before the usual range, so no period yet is expected.', 'Aún no has llegado al rango habitual, así que es normal que todavía no haya vuelto la regla.')
              : w.phase === 'within'
                ? t('You are inside the usual range now.', 'Ahora estás dentro del rango habitual.')
                : t('You are past the usual range. This is common to see in some people, but consider asking a clinician.', 'Has pasado el rango habitual. En algunas personas es frecuente, pero conviene consultar a un profesional.')}
          </p>
          <Notice tone="caution" title={t('Good to know', 'Conviene saber')}><ul className="list-disc space-y-1 pl-5">{(es ? tx(w.info.id).notes : w.info.notes).map((n, i) => <li key={i}>{n}</li>)}</ul></Notice>
          <Notice title={t('Pregnancy before the first period', 'Embarazo antes de la primera regla')}>{t('You can ovulate, and become pregnant, before your first period returns. Use contraception if you want to avoid pregnancy, and take a test if you could be pregnant.', 'Puedes ovular, y quedarte embarazada, antes de que vuelva tu primera regla. Usa anticoncepción si quieres evitar el embarazo y hazte una prueba si crees que podrías estar embarazada.')}</Notice>
        </div>
      )}
    >
      <SelectField label={t('Which situation?', '¿Qué situación es la tuya?')} value={scenario} onChange={v => { setScenario(v); setW(null); }}
        options={(Object.keys(SCENARIOS) as Scenario[]).map(k => ({ value: k, label: es ? tx(k).label : SCENARIOS[k].label }))} />
      <DateField label={es ? tx(scenario).dateLabel : info.dateLabel} value={date} onChange={v => { setDate(v); setW(null); }} />
      <Submit>{t('Estimate when it returns', 'Estimar cuándo vuelve')}</Submit>
    </ToolShell>
  );
}
