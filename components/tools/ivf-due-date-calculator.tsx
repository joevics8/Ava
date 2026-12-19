'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { ivfDueDate, type IvfAnchor, type IvfDueDate, type IvfMilestone } from '@/lib/tools/logic/ivf-due-date';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const MS_EN: Record<IvfMilestone['key'], string> = {
  tri2: 'Second trimester begins (week 13)', half: 'Halfway point (week 20)', tri3: 'Third trimester begins (week 27)',
  term: 'Early term begins (week 37)', due: 'Due date (week 40)',
};
const MS_ES: Record<IvfMilestone['key'], string> = {
  tri2: 'Empieza el segundo trimestre (semana 13)', half: 'Mitad del embarazo (semana 20)', tri3: 'Empieza el tercer trimestre (semana 27)',
  term: 'Embarazo a término temprano (semana 37)', due: 'Fecha probable de parto (semana 40)',
};

export default function IvfDueDateCalculator() {
  const t = useT();
  const lang = useLang();
  const [anchor, setAnchor] = useState<IvfAnchor>('day5');
  const [date, setDate] = useState('');
  const [res, setRes] = useState<IvfDueDate | null>(null);
  const [err, setErr] = useState('');

  function run() {
    setErr(''); setRes(null);
    const d = parseDate(date);
    if (!d) {
      setErr(anchor === 'retrieval'
        ? t('Enter your egg retrieval date.', 'Indica la fecha de la punción de óvulos.')
        : t('Enter your embryo transfer date.', 'Indica la fecha de la transferencia del embrión.'));
      return;
    }
    const r = ivfDueDate(anchor, d);
    if (!r.ok) {
      setErr(r.error === 'future'
        ? t('That date is in the future. For a planned transfer, come back after it happens or try a past date to see how the dates work.', 'Esa fecha es futura. Si la transferencia está programada, vuelve cuando haya ocurrido o prueba con una fecha pasada para ver cómo funciona.')
        : t('That is more than 42 weeks along. Please check the date, or ask your clinic.', 'Eso supera las 42 semanas. Revisa la fecha o consulta con tu clínica.'));
      return;
    }
    setRes(r.value);
  }

  const fd = (d: Date) => fmtDate(d, lang);
  const v = res;

  return (
    <ToolShell onSubmit={run} error={err}
      privacy={t('Private: calculated in your browser, nothing is saved.', 'Privado: se calcula en tu navegador y no se guarda nada.')}
      result={v && (
        <div>
          <Answer>{t(`Estimated due date: ${fd(v.due)}`, `Fecha probable de parto: ${fd(v.due)}`)}</Answer>
          <ul className="mt-3 space-y-1">
            <li><span className="text-muted-ink">{t('Today you are:', 'Hoy estás de:')}</span> <strong>{t(`${v.weeks} weeks ${v.days} days`, `${v.weeks} semanas y ${v.days} días`)}</strong></li>
            <li><span className="text-muted-ink">{t('Trimester:', 'Trimestre:')}</span> <strong>{v.trimester}</strong></li>
            <li><span className="text-muted-ink">{t('Days left:', 'Días que faltan:')}</span> <strong>{v.daysLeft >= 0 ? v.daysLeft : t(`${-v.daysLeft} past the due date`, `${-v.daysLeft} desde la fecha probable`)}</strong></li>
            <li><span className="text-muted-ink">{t('Equivalent last-period date:', 'Fecha de última regla equivalente:')}</span> <strong>{fd(v.equivalentLmp)}</strong></li>
          </ul>
          <div className="mt-3" role="img" aria-label={t(`${v.percent} percent of the way to 40 weeks`, `${v.percent} por ciento del camino hasta las 40 semanas`)}>
            <div className="h-3 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary" style={{ width: `${v.percent}%` }} />
            </div>
            <p className="mt-1 text-sm text-muted-ink">{v.percent}% {t('of the way to 40 weeks', 'del camino hasta las 40 semanas')}</p>
          </div>
          <h3 className="mt-4 font-semibold">{t('Milestones', 'Hitos')}</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {v.milestones.map(m => (
              <li key={m.key} className={m.reached ? 'text-muted-ink' : ''}>
                {m.reached ? '✓ ' : '○ '}{lang === 'es' ? MS_ES[m.key] : MS_EN[m.key]}: <strong>{fd(m.date)}</strong>
              </li>
            ))}
          </ul>
          <Notice title={t('Your clinic’s date wins', 'Manda la fecha de tu clínica')}>
            {t('This uses the standard offsets for IVF dating. Your clinic will tell you when to take a pregnancy test and which due date to follow. If their date differs, use theirs.', 'Se basa en los intervalos habituales para datar un embarazo por FIV. Tu clínica te dirá cuándo hacerte la prueba de embarazo y qué fecha de parto seguir. Si la suya es distinta, usa la suya.')}
          </Notice>
        </div>
      )}
    >
      <SelectField label={t('My date is', 'Mi fecha es')} value={anchor} onChange={v2 => { setAnchor(v2); setRes(null); }}
        options={[
          { value: 'day5', label: t('Day-5 embryo (blastocyst) transfer', 'Transferencia de embrión de día 5 (blastocisto)') },
          { value: 'day3', label: t('Day-3 embryo transfer', 'Transferencia de embrión de día 3') },
          { value: 'retrieval', label: t('Egg retrieval / fertilisation date (fresh IVF)', 'Punción de óvulos / fecundación (FIV en fresco)') },
        ]}
        hint={t('Not sure of the embryo age? Ask your clinic for the day and the due date they use.', '¿No sabes la edad del embrión? Pregunta a tu clínica el día y la fecha de parto que usan.')} />
      <DateField label={anchor === 'retrieval' ? t('Egg retrieval date', 'Fecha de la punción') : t('Embryo transfer date', 'Fecha de la transferencia')} value={date} onChange={setDate} />
      <Submit>{t('Calculate my due date', 'Calcular mi fecha de parto')}</Submit>
    </ToolShell>
  );
}
