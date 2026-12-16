'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { correctedAge, type CorrectedAgeResult, type PretermCategory } from '@/lib/tools/logic/corrected-age';
import { todayLocal } from '@/lib/tools/logic/pregnancy-dates';
import { fmtDate, Answer, DateField, NumberField, Notice, Submit, ToolShell, useLang, useT } from './ui';

type Span = { months: number; weeks: number; days: number };

const span = (a: Span) =>
  [a.months ? `${a.months} month${a.months === 1 ? '' : 's'}` : '', a.weeks ? `${a.weeks} week${a.weeks === 1 ? '' : 's'}` : '', a.days || (!a.months && !a.weeks) ? `${a.days} day${a.days === 1 ? '' : 's'}` : ''].filter(Boolean).join(', ');

const spanEs = (a: Span) =>
  [a.months ? `${a.months} ${a.months === 1 ? 'mes' : 'meses'}` : '', a.weeks ? `${a.weeks} ${a.weeks === 1 ? 'semana' : 'semanas'}` : '', a.days || (!a.months && !a.weeks) ? `${a.days} ${a.days === 1 ? 'día' : 'días'}` : ''].filter(Boolean).join(', ');

const CATEGORY_ES: Record<PretermCategory, string> = {
  'extremely preterm': 'prematuro extremo',
  'very preterm': 'muy prematuro',
  'moderately preterm': 'prematuro moderado',
  'late preterm': 'prematuro tardío',
  'early term': 'término temprano',
  'full term': 'a término',
  'late term': 'término tardío',
  'post term': 'postérmino',
};

export default function CorrectedAgeCalculator() {
  const t = useT();
  const lang = useLang();
  const sp = (a: Span) => (lang === 'es' ? spanEs(a) : span(a));
  const [dob, setDob] = useState(''); const [w, setW] = useState('32'); const [d, setD] = useState('0');
  const [res, setRes] = useState<CorrectedAgeResult | null>(null); const [err, setErr] = useState('');

  function run() {
    setErr(''); setRes(null);
    const birth = parseDate(dob);
    if (!birth) return setErr(t('Enter your baby’s date of birth.', 'Indica la fecha de nacimiento de tu bebé.'));
    const r = correctedAge(birth, Number(w), Number(d), todayLocal());
    if (!r) return setErr(t('Check the birth date (it cannot be in the future) and enter 22 to 42 weeks and 0 to 6 days.', 'Revisa la fecha de nacimiento (no puede ser futura) e indica de 22 a 42 semanas y de 0 a 6 días.'));
    setRes(r);
  }

  return (
    <ToolShell onSubmit={run} error={err}
      result={res && (
        <div>
          {!res.preterm ? (
            <><Answer>{t(`Born at ${Number(w)} weeks: no correction needed`, `Nacido a las ${Number(w)} semanas: no hace falta corregir`)}</Answer><p className="mt-2">{t(`Your baby’s age is ${sp(res.chronological)}. Corrected age only applies to babies born before 37 weeks.`, `La edad de tu bebé es ${sp(res.chronological)}. La edad corregida solo se aplica a bebés nacidos antes de las 37 semanas.`)}</p></>
          ) : res.beforeDueDate ? (
            <><Answer>{t('Corrected age: not born yet by due date', 'Edad corregida: aún no ha llegado a la fecha prevista de parto')}</Answer><p className="mt-2">{t(`Your baby’s due date was ${fmtDate(res.dueDate)}, in ${res.daysToDueDate} day${res.daysToDueDate === 1 ? '' : 's'}. Until then, the corrected age is counted as before term.`, `La fecha prevista de parto de tu bebé es el ${fmtDate(res.dueDate, 'es')}, dentro de ${res.daysToDueDate} ${res.daysToDueDate === 1 ? 'día' : 'días'}. Hasta entonces, la edad corregida se cuenta como anterior al término.`)}</p></>
          ) : (
            <><Answer>{t('Corrected age: ', 'Edad corregida: ')}{res.corrected && sp(res.corrected)}</Answer>
              <ul className="mt-3 space-y-1">
                <li><span className="text-muted-ink">{t('Age since birth:', 'Edad desde el nacimiento:')}</span> <strong>{sp(res.chronological)}</strong></li>
                <li><span className="text-muted-ink">{t('Born early by:', 'Nació antes de tiempo por:')}</span> <strong>{lang === 'es'
                  ? `${res.earlyWeeks} semanas${res.earlyExtraDays ? ` ${res.earlyExtraDays} días` : ''}`
                  : `${res.earlyWeeks} weeks${res.earlyExtraDays ? ` ${res.earlyExtraDays} days` : ''}`}</strong> ({lang === 'es' ? CATEGORY_ES[res.category] : res.category})</li>
                <li><span className="text-muted-ink">{t('Original due date:', 'Fecha prevista de parto original:')}</span> <strong>{fmtDate(res.dueDate, lang)}</strong></li>
              </ul></>
          )}
          {res.preterm && res.pastTwoYears && <Notice title={t('Over 2 years', 'Más de 2 años')}>{t('Most clinicians stop using corrected age at about 2 years. Ask your child’s doctor what they prefer.', 'La mayoría de los profesionales dejan de usar la edad corregida hacia los 2 años. Pregunta al pediatra de tu hijo qué prefiere.')}</Notice>}
          <Notice title={t('How to use this', 'Cómo usar este resultado')}>{t('Corrected age is a guide for comparing development, such as smiling, sitting and walking. It is not a test. Talk to your child’s clinician about any worries.', 'La edad corregida es una guía para comparar el desarrollo, como sonreír, sentarse o caminar. No es una prueba. Habla con el pediatra de tu hijo si tienes cualquier duda.')}</Notice>
        </div>
      )}
    >
      <DateField label={t('Baby’s date of birth', 'Fecha de nacimiento del bebé')} value={dob} onChange={setDob} />
      <div className="grid grid-cols-2 gap-4">
        <NumberField label={t('Weeks at birth', 'Semanas al nacer')} value={w} onChange={setW} min={22} max={42} step={1} />
        <NumberField label={t('Extra days', 'Días adicionales')} value={d} onChange={setD} min={0} max={6} step={1} />
      </div>
      <Submit>{t('Work out corrected age', 'Calcular la edad corregida')}</Submit>
    </ToolShell>
  );
}
