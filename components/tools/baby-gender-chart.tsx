'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { buildChart, checkDates, conceptionFromLmp, lunarSupported, type GenderChart } from '@/lib/tools/logic/gender-chart';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

function localToday(): string {
  const n = new Date();
  const p = (x: number) => String(x).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

type Mode = 'conception' | 'lmp';

export default function BabyGenderChart() {
  const t = useT();
  const lang = useLang();
  const [birth, setBirth] = useState('');
  const [mode, setMode] = useState<Mode>('conception');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [out, setOut] = useState<GenderChart | null>(null);

  function run() {
    setError('');
    setOut(null);
    if (!lunarSupported()) return setError(t('This browser cannot work out Chinese calendar dates. Please try an up-to-date Chrome, Safari, Edge or Firefox.', 'Este navegador no puede calcular fechas del calendario chino. Prueba con una versión actual de Chrome, Safari, Edge o Firefox.'));
    const b = parseDate(birth);
    if (!b) return setError(t('Please enter your date of birth.', 'Indica tu fecha de nacimiento.'));
    const entered = parseDate(date);
    if (!entered) return setError(mode === 'conception' ? t('Please enter the date you conceived.', 'Indica la fecha en que concebiste.') : t('Please enter the first day of your last period.', 'Indica el primer día de tu última regla.'));
    const conception = mode === 'lmp' ? conceptionFromLmp(entered) : entered;
    const check = checkDates(b, conception, parseDate(localToday()) as Date);
    if (check === 'birth-in-future') return setError(t('Your date of birth is in the future. Please check it.', 'Tu fecha de nacimiento es futura. Revísala.'));
    if (check === 'too-young' || check === 'too-old') return setError(t('Please check your date of birth and the conception date: they give an age outside the usual range for this chart.', 'Revisa tu fecha de nacimiento y la de concepción: dan una edad fuera del rango habitual de este calendario.'));
    if (check === 'conception-too-far') return setError(t('That date is more than two years away. Please pick a nearer date.', 'Esa fecha está a más de dos años. Elige una más cercana.'));
    const chart = buildChart(b, conception);
    if (!chart) return setError(t('Something went wrong working out the dates. Please check them and try again.', 'Algo salió mal al calcular las fechas. Revísalas e inténtalo de nuevo.'));
    setOut(chart);
  }

  const emoji = (g: 'boy' | 'girl') => (g === 'boy' ? '💙' : '💗');

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={out && (
        <div>
          <Answer>{t('The chart says: ', 'El calendario dice: ')}{out.guess === 'boy' ? t('a boy', 'un niño') : t('a girl', 'una niña')} {emoji(out.guess)}</Answer>
          <p className="mt-2">
            {t('Your lunar age at conception is ', 'Tu edad lunar en la concepción es ')}<strong>{out.age}</strong>{t(' and the lunar month is ', ' y el mes lunar es ')}<strong>{out.lunar.month}{out.leapNote ? t(' (a leap month)', ' (un mes bisiesto)') : ''}</strong>.
            {' '}{out.age} + {out.lunar.month} = {out.sum}, {out.sum % 2 === 0 ? t('which is even, so the chart points to a girl', 'que es par, así que el calendario apunta a una niña') : t('which is odd, so the chart points to a boy', 'que es impar, así que el calendario apunta a un niño')}.
          </p>
          <Notice tone="info" title={t('For fun only', 'Solo por diversión')}>
            {t('The Chinese gender chart is folklore. Checked against real births it is right about half the time, the same as a coin toss. Only a blood screening test (from about 10 weeks) or a scan at 18 to 22 weeks can show your baby\u2019s sex.', 'El calendario chino es folclore. Al compararlo con nacimientos reales acierta más o menos la mitad de las veces, igual que lanzar una moneda. Solo un análisis de sangre (desde las 10 semanas aproximadamente) o una ecografía entre las semanas 18 y 22 pueden indicar el sexo de tu bebé.')}
          </Notice>
          {out.leapNote && <Notice tone="caution" title={t('Leap month', 'Mes bisiesto')}>{t('Your conception date falls in a leap month. Charts treat these differently, so this answer is even less settled than usual.', 'Tu fecha de concepción cae en un mes bisiesto. Los calendarios lo tratan de forma distinta, así que este resultado es aún menos fiable de lo habitual.')}</Notice>}
          <h3 className="mt-4 font-semibold">{t('The next 12 lunar months', 'Los próximos 12 meses lunares')}</h3>
          <ul className="mt-2 space-y-2">
            {out.rows.map(r => (
              <li key={r.start.toISOString()} className={`rounded-xl border p-3 ${r.current ? 'border-primary bg-primary/5' : 'border-line'}`}>
                <p className="font-semibold">{fmtDate(r.start, lang)} {t('to', 'al')} {fmtDate(r.end, lang)}{r.current ? t(' (your date)', ' (tu fecha)') : ''}</p>
                <p className="text-sm">{t('Lunar month', 'Mes lunar')} {r.month}{r.leap ? t(' (leap)', ' (bisiesto)') : ''} · {t('lunar age', 'edad lunar')} {r.age} · {r.guess === 'boy' ? t('boy', 'niño') : t('girl', 'niña')} {emoji(r.guess)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    >
      <DateField label={t('Your date of birth', 'Tu fecha de nacimiento')} value={birth} onChange={setBirth} />
      <SelectField label={t('I know', 'Conozco')} value={mode} onChange={setMode}
        options={[{ value: 'conception', label: t('The date I conceived', 'La fecha en que concebí') }, { value: 'lmp', label: t('The first day of my last period', 'El primer día de mi última regla') }]} />
      <DateField label={mode === 'conception' ? t('Conception date', 'Fecha de concepción') : t('First day of last period', 'Primer día de la última regla')} value={date} onChange={setDate}
        hint={mode === 'lmp' ? t('We add 14 days to estimate when you conceived.', 'Sumamos 14 días para estimar cuándo concebiste.') : undefined} />
      <Submit>{t('Show the chart', 'Ver el calendario')}</Submit>
    </ToolShell>
  );
}
