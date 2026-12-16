'use client';
import { useState } from 'react';
import {
  assessWeightGain, BMI_LABEL, BMI_LABEL_ES, fmtKgLb, ftInToCm, lbToKg, round1,
  type Fetuses, type GainHeadlineKey, type GainNoteKey, type ValidationCode, type WeightGainResult,
} from '@/lib/tools/logic/pregnancy-weight-gain';
import { Answer, Notice, NumberField, SelectField, Submit, ToolShell, useLang, useT } from './ui';

type Units = 'metric' | 'imperial';

const ERROR_ES: Record<ValidationCode, string> = {
  missing: 'Rellena todas las casillas con un número.',
  height: 'Revisa tu estatura. Esta herramienta acepta de 120 a 220 cm (unos 3 pies 11 pulgadas a 7 pies 3 pulgadas).',
  start: 'Revisa tu peso antes del embarazo. Esta herramienta acepta de 30 a 250 kg (66 a 551 lb).',
  current: 'Revisa tu peso actual. Esta herramienta acepta de 30 a 300 kg (66 a 661 lb).',
  week: 'Indica semanas completas de embarazo, de 4 a 42.',
};

const HEADLINE_ES: Record<GainHeadlineKey, string> = {
  'no-twin-underweight': 'No hay un rango estándar para gemelos si empezaste con bajo peso',
  'on-track': 'Tu aumento parece ir según lo previsto',
  'slightly-low-early': 'Algo por debajo del rango habitual',
  'slightly-low': 'Algo por debajo del rango habitual',
  'slightly-high': 'Algo por encima del rango habitual',
  'low-early': 'Por debajo del rango habitual',
  low: 'Por debajo del rango habitual',
  high: 'Por encima del rango habitual',
};

const MESSAGE_ES: Record<GainHeadlineKey, string> = {
  'no-twin-underweight': 'Las guías no dan un rango de aumento de peso para gemelos cuando se empieza el embarazo con bajo peso. Tu equipo de salud te indicará un objetivo adecuado para ti.',
  'on-track': 'Tu aumento de peso hasta ahora está dentro del rango habitual para esta etapa del embarazo.',
  'slightly-low-early': 'El peso suele subir despacio, o incluso bajar, en el primer trimestre, sobre todo con náuseas. Normalmente no es motivo de preocupación. Coméntalo en tu próxima revisión.',
  'slightly-low': 'Estás algo por debajo del rango habitual. Las básculas varían en torno a un kilo, así que vuelve a pesarte dentro de una o dos semanas y coméntalo en tu próxima revisión prenatal.',
  'slightly-high': 'Estás algo por encima del rango habitual. Es frecuente y no es dañino en sí mismo. El peso varía, así que vuelve a pesarte dentro de una o dos semanas y coméntalo en tu próxima revisión prenatal.',
  'low-early': 'Perder peso o ganarlo despacio puede ocurrir con las náuseas del embarazo. Díselo a tu matrona o médico, sobre todo si no consigues retener alimentos o líquidos.',
  low: 'Tu aumento está por debajo del rango habitual para esta etapa. Cuéntaselo a tu matrona o médico, que podrá revisar cómo estáis tú y tu bebé y ofrecerte ayuda práctica.',
  high: 'Tu aumento está por encima del rango habitual para esta etapa. Coméntalo en tu próxima revisión prenatal. No empieces una dieta durante el embarazo. Tu equipo de salud puede hablar contigo sobre alimentación equilibrada y actividad física.',
};

const LIGHTER_ES = ' Pesas menos que antes del embarazo, así que ponte en contacto pronto con tu matrona o médico.';

const NOTE_ES: Record<GainNoteKey, string> = {
  bmi: 'El IMC es una medida aproximada. No tiene en cuenta el músculo, la complexión ni las diferencias étnicas, y los rangos del embarazo usan los mismos puntos de corte para todas las personas.',
  population: 'Son guías para la población general. Tu matrona o médico puede fijarte un objetivo distinto, por ejemplo si tienes diabetes, tensión alta o has tenido muchas náuseas.',
  'bmi-end': 'Tu IMC está en uno de los extremos del rango. Pide a tu matrona o médico un plan que se ajuste a ti.',
  twins: 'Los rangos para gemelos son provisionales. El aumento depende de cuándo se espera que nazcan tus bebés, así que pregunta a tu equipo de salud qué es lo adecuado para ti.',
  early: 'Muy al principio del embarazo, los cambios de peso dicen poco. Es habitual que el peso se mantenga o baje un poco en el primer trimestre.',
};

const num = (s: string) => (s.trim() === '' ? NaN : Number(s));

export default function PregnancyWeightGainCalculator() {
  const t = useT();
  const lang = useLang();
  const [units, setUnits] = useState<Units>('metric');
  const [fetuses, setFetuses] = useState<Fetuses>('single');
  const [cm, setCm] = useState('');
  const [ft, setFt] = useState('');
  const [inch, setInch] = useState('');
  const [start, setStart] = useState('');
  const [now, setNow] = useState('');
  const [week, setWeek] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<WeightGainResult | null>(null);

  function run() {
    setError('');
    const metric = units === 'metric';
    const heightCm = metric ? num(cm) : ftInToCm(num(ft), inch.trim() === '' ? 0 : num(inch));
    const startKg = metric ? num(start) : lbToKg(num(start));
    const currentKg = metric ? num(now) : lbToKg(num(now));
    const r = assessWeightGain({ heightCm, startKg, currentKg, week: num(week), fetuses });
    if ('error' in r) { setResult(null); return setError(lang === 'es' ? ERROR_ES[r.code] : r.error); }
    setResult(r);
  }
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setResult(null); };
  const u = units === 'metric' ? 'kg' : 'lb';

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={result && <Output r={result} />}
    >
      <SelectField label={t('Units', 'Unidades')} value={units} onChange={reset(setUnits)} options={[{ value: 'metric', label: t('Metric (kg, cm)', 'Métrico (kg, cm)') }, { value: 'imperial', label: t('Imperial (lb, feet and inches)', 'Imperial (lb, pies y pulgadas)') }]} />
      <SelectField label={t('Pregnancy', 'Embarazo')} value={fetuses} onChange={reset(setFetuses)} options={[{ value: 'single', label: t('One baby', 'Un bebé') }, { value: 'twins', label: t('Twins', 'Gemelos') }]} />
      {units === 'metric' ? (
        <NumberField label={t('Height', 'Estatura')} unit="cm" value={cm} onChange={reset(setCm)} min={120} max={220} step={1} />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <NumberField label={t('Height', 'Estatura')} unit={t('feet', 'pies')} value={ft} onChange={reset(setFt)} min={3} max={7} step={1} />
          <NumberField label={t('Inches', 'Pulgadas')} value={inch} onChange={reset(setInch)} min={0} max={11} step={0.5} />
        </div>
      )}
      <NumberField label={t('Weight before pregnancy', 'Peso antes del embarazo')} unit={u} value={start} onChange={reset(setStart)} step={0.1} hint={t('Your weight just before you got pregnant, or at your first antenatal visit if you do not know.', 'Tu peso justo antes de quedarte embarazada o, si no lo sabes, el de tu primera revisión prenatal.')} />
      <NumberField label={t('Weight now', 'Peso actual')} unit={u} value={now} onChange={reset(setNow)} step={0.1} hint={t('Weigh at the same time of day, in light clothes.', 'Pésate a la misma hora del día y con ropa ligera.')} />
      <NumberField label={t('Weeks pregnant', 'Semanas de embarazo')} value={week} onChange={reset(setWeek)} min={4} max={42} step={1} hint={t('Whole weeks, from your dating scan or due date.', 'Semanas completas, según tu ecografía de datación o tu fecha probable de parto.')} />
      <Submit>{t('Check my weight gain', 'Revisar mi aumento de peso')}</Submit>
    </ToolShell>
  );
}

function Output({ r }: { r: WeightGainResult }) {
  const t = useT();
  const es = useLang() === 'es';
  const tone = r.status === 'low' || r.status === 'high' ? 'caution' : 'info';
  const sign = r.gainKg > 0 ? '+' : '';
  return (
    <div>
      <Answer>{es ? HEADLINE_ES[r.headlineKey] : r.headline}</Answer>
      <p className="mt-2">{es ? MESSAGE_ES[r.headlineKey] + (r.lighterThanBefore ? LIGHTER_ES : '') : r.message}</p>
      <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div><dt className="font-semibold">{t('Your gain so far', 'Tu aumento hasta ahora')}</dt><dd>{sign}{fmtKgLb(r.gainKg)}</dd></div>
        <div><dt className="font-semibold">{t(`Usual range by week ${r.week}`, `Rango habitual en la semana ${r.week}`)}</dt><dd>{r.expected ? `${fmtKgLb(r.expected.min)} ${t('to', 'a')} ${fmtKgLb(r.expected.max)}` : t('Not available', 'No disponible')}</dd></div>
        <div><dt className="font-semibold">{t('Total for the whole pregnancy', 'Total para todo el embarazo')}</dt><dd>{r.total ? `${fmtKgLb(r.total.min)} ${t('to', 'a')} ${fmtKgLb(r.total.max)}` : t('No standard range', 'Sin rango estándar')}</dd></div>
        <div><dt className="font-semibold">{t('Weekly rate after week 13', 'Ritmo semanal a partir de la semana 13')}</dt><dd>{r.weekly ? `${round1(r.weekly.min)} ${t('to', 'a')} ${round1(r.weekly.max)} ${t('kg a week', 'kg por semana')}` : t('Not set for twins', 'No definido para gemelos')}</dd></div>
        <div><dt className="font-semibold">{t('Starting BMI', 'IMC inicial')}</dt><dd>{r.bmi}, {es ? BMI_LABEL_ES[r.category] : BMI_LABEL[r.category]}</dd></div>
      </dl>
      <p className="mt-3 text-sm">{t('First trimester: about 0.5 to 2 kg (1 to 4 lb) in total is usual.', 'Primer trimestre: lo habitual es ganar en total de 0,5 a 2 kg (1 a 4 lb).')}</p>
      {r.mentionToClinician && <Notice tone={tone} title={t('Worth mentioning to your midwife or doctor', 'Conviene comentarlo con tu matrona o médico')}>{t('Tell them at your next visit, or sooner if you are vomiting a lot, feel unwell, or notice sudden swelling of your face or hands, or a very fast rise in weight.', 'Díselo en tu próxima visita, o antes si vomitas mucho, te encuentras mal, notas una hinchazón repentina de la cara o las manos, o un aumento de peso muy rápido.')}</Notice>}
      <Notice title={t('Keep in mind', 'Ten en cuenta')}>
        <ul className="list-disc space-y-1 pl-5">{(es ? r.noteKeys.map(k => NOTE_ES[k]) : r.notes).map((n, i) => <li key={i}>{n}</li>)}</ul>
      </Notice>
    </div>
  );
}
