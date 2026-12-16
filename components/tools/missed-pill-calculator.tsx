'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { adviseMissedPill, missedPillTextEs, POP_WINDOW_HOURS, type Lateness, type MissedPillAdvice, type PackWeek, type MissedPillInput, type PillType } from '@/lib/tools/logic/missed-pill';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const PILLS: { value: PillType; label: string; es: string }[] = [
  { value: 'combined', label: 'Combined pill (oestrogen and progestogen)', es: 'Píldora combinada (estrógeno y progestágeno)' },
  { value: 'pop-3h', label: 'Progestogen-only pill, traditional (3-hour window)', es: 'Píldora solo de progestágeno, tradicional (margen de 3 horas)' },
  { value: 'pop-12h', label: 'Progestogen-only pill, desogestrel (12-hour window)', es: 'Píldora solo de progestágeno, desogestrel (margen de 12 horas)' },
  { value: 'pop-24h', label: 'Progestogen-only pill, drospirenone (24-hour window)', es: 'Píldora solo de progestágeno, drospirenona (margen de 24 horas)' },
];

export default function MissedPillCalculator() {
  const t = useT();
  const lang = useLang();
  const [pill, setPill] = useState<PillType>('combined');
  const [lateness, setLateness] = useState<Lateness>('one-missed');
  const [week, setWeek] = useState<'1' | '2' | '3'>('1');
  const [packDays, setPackDays] = useState<'21' | '28'>('28');
  const [sex, setSex] = useState<'no' | 'yes'>('no');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [advice, setAdvice] = useState<MissedPillAdvice | null>(null);
  const [inputUsed, setInputUsed] = useState<MissedPillInput | null>(null);

  const combined = pill === 'combined';
  const hours = combined ? 24 : POP_WINDOW_HOURS[pill as Exclude<PillType, 'combined'>];
  const latenessOptions: { value: Lateness; label: string }[] = combined
    ? [
        { value: 'within-window', label: t('Less than 24 hours late', 'Menos de 24 horas de retraso') },
        { value: 'one-missed', label: t('One pill missed (24 to 48 hours late)', 'Una pastilla olvidada (entre 24 y 48 horas de retraso)') },
        { value: 'two-plus-missed', label: t('Two or more pills missed (48 hours or more late)', 'Dos o más pastillas olvidadas (48 horas o más de retraso)') },
      ]
    : [
        { value: 'within-window', label: t(`Less than ${hours} hours late`, `Menos de ${hours} horas de retraso`) },
        { value: 'one-missed', label: t(`More than ${hours} hours late, or one or more pills missed`, `Más de ${hours} horas de retraso, o una o más pastillas olvidadas`) },
      ];
  const effLateness: Lateness = !combined && lateness === 'two-plus-missed' ? 'one-missed' : lateness;

  function run() {
    setError('');
    let takeDate: Date | null = null;
    if (date) { takeDate = parseDate(date); if (!takeDate) { setAdvice(null); return setError(t('Please enter a valid date.', 'Indica una fecha válida.')); } }
    const input: MissedPillInput = {
      pill, lateness: effLateness, week: Number(week) as PackWeek, packDays: Number(packDays) as 21 | 28,
      unprotectedSex: sex === 'yes', takeDate,
    };
    setAdvice(adviseMissedPill(input));
    setInputUsed(input);
  }
  const view = advice && inputUsed && lang === 'es' ? missedPillTextEs(inputUsed, advice) : advice;
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setAdvice(null); };

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={advice && view && (
        <div>
          <Answer>{view.headline}</Answer>
          <ol className="mt-3 list-decimal space-y-2 pl-5">{view.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {advice.protectedFrom && <p className="mt-3 font-semibold">{t(`You can rely on your pill again from ${fmtDate(advice.protectedFrom)}.`, `Puedes volver a confiar en tu píldora desde el ${fmtDate(advice.protectedFrom, 'es')}.`)}</p>}
          <Notice tone={advice.emergency === 'ask' ? 'urgent' : 'info'} title={advice.emergency === 'ask' ? t('Ask about emergency contraception', 'Consulta sobre anticoncepción de emergencia') : t('Emergency contraception', 'Anticoncepción de emergencia')}>{view.emergencyText}</Notice>
          {view.pregnancyTestNote && <p className="mt-3 text-sm">{view.pregnancyTestNote}</p>}
          <Notice tone="caution" title={t('If you are unsure', 'Si tienes dudas')}>{t('Use condoms and ask a pharmacist or clinician. Severe vomiting or diarrhoea, and some medicines, can also make pills less reliable.', 'Usa preservativo y consulta con un farmacéutico o un profesional sanitario. Los vómitos o la diarrea intensos y algunos medicamentos también pueden hacer que las pastillas sean menos fiables.')}</Notice>
        </div>
      )}
    >
      <SelectField label={t('Which pill do you take?', '¿Qué píldora tomas?')} value={pill} onChange={reset(v => { setPill(v); setLateness('one-missed'); })} options={PILLS.map(p => ({ value: p.value, label: t(p.label, p.es) }))} />
      <SelectField label={t('How late or how many missed?', '¿Cuánto retraso o cuántas olvidadas?')} value={effLateness} onChange={reset(setLateness)} options={latenessOptions}
        hint={combined ? t('A pill counts as missed when it is more than 24 hours late, which means 48 hours or more since your last pill.', 'Una pastilla cuenta como olvidada cuando se retrasa más de 24 horas, es decir, 48 horas o más desde tu última pastilla.') : undefined} />
      {combined && effLateness === 'two-plus-missed' && (
        <>
          <SelectField label={t('Which week of the pack were the missed pills in?', '¿En qué semana del envase estaban las pastillas olvidadas?')} value={week} onChange={reset(setWeek)}
            options={[{ value: '1', label: t('Week 1 (pills 1 to 7, including the first pill after the break)', 'Semana 1 (pastillas 1 a 7, incluida la primera tras el descanso)') }, { value: '2', label: t('Week 2 (pills 8 to 14)', 'Semana 2 (pastillas 8 a 14)') }, { value: '3', label: t('Week 3 (pills 15 to 21)', 'Semana 3 (pastillas 15 a 21)') }]} />
          {week === '3' && <SelectField label={t('Pack size', 'Tamaño del envase')} value={packDays} onChange={reset(setPackDays)} options={[{ value: '28', label: t('28-day pack (with inactive pills)', 'Envase de 28 días (con pastillas inactivas)') }, { value: '21', label: t('21-day pack (7-day break)', 'Envase de 21 días (descanso de 7 días)') }]} />}
        </>
      )}
      {effLateness !== 'within-window' && (
        <>
          <SelectField label={combined ? t('Sex without a condom in the pill-free break or the last 5 days?', '¿Relaciones sin preservativo en el descanso sin pastillas o en los últimos 5 días?') : t('Sex without a condom since the missed pill?', '¿Relaciones sin preservativo desde la pastilla olvidada?')} value={sex} onChange={reset(setSex)}
            options={[{ value: 'no', label: t('No', 'No') }, { value: 'yes', label: t('Yes', 'Sí') }]} />
          <DateField label={t('Date you take the missed pill (optional)', 'Fecha en que te tomas la pastilla olvidada (opcional)')} value={date} onChange={reset(setDate)} hint={t('Today if you are taking it now. Used to show when you are protected again.', 'Hoy, si te la tomas ahora. Sirve para mostrar cuándo vuelves a estar protegida.')} />
        </>
      )}
      <Submit>{t('Show what to do', 'Ver qué hacer')}</Submit>
    </ToolShell>
  );
}
