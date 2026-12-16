'use client';
import { useState } from 'react';
import { AVOID_ES, EXTRA_MEAL_EXAMPLES_ES, FOOD_IDEAS_ES, kcalLabel, kcalLabelEs, NEEDS_ERROR_ES, NEEDS_TEXT_ES, NUTRIENTS_ES, pregnancyNeeds, type Fetuses, type NeedsResult } from '@/lib/tools/logic/pregnancy-needs';
import { Answer, Notice, NumberField, SelectField, Submit, ToolShell, useLang, useT } from './ui';

export default function PregnancyCalorieWaterCalculator() {
  const tr = useT();
  const [week, setWeek] = useState('');
  const [fetuses, setFetuses] = useState<Fetuses>('single');
  const [extra, setExtra] = useState<'no' | 'yes'>('no');
  const [error, setError] = useState('');
  const [result, setResult] = useState<NeedsResult | null>(null);
  const [extraUsed, setExtraUsed] = useState(false);

  function run() {
    setError('');
    const r = pregnancyNeeds({ week: week.trim() === '' ? NaN : Number(week), fetuses, extraFluidFactors: extra === 'yes' });
    if ('error' in r) { setResult(null); return setError(tr(r.error, NEEDS_ERROR_ES)); }
    setExtraUsed(extra === 'yes');
    setResult(r);
  }
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setResult(null); };

  return (
    <ToolShell onSubmit={run} error={error} result={result && <Output r={result} extraFluid={extraUsed} />}>
      <NumberField label={tr('Weeks pregnant', 'Semanas de embarazo')} value={week} onChange={reset(setWeek)} min={1} max={42} step={1} hint={tr('Whole weeks, from your dating scan or due date.', 'Semanas completas, según tu ecografía de datación o tu fecha de parto.')} />
      <SelectField label={tr('Pregnancy', 'Embarazo')} value={fetuses} onChange={reset(setFetuses)} options={[{ value: 'single', label: tr('One baby', 'Un bebé') }, { value: 'twins', label: tr('Twins', 'Gemelos') }]} />
      <SelectField label={tr('Vomiting, hot weather or very active?', '¿Vómitos, calor o mucha actividad?')} value={extra} onChange={reset(setExtra)} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: tr('Yes', 'Sí') }]} />
      <Submit>{tr('Show my daily needs', 'Ver mis necesidades diarias')}</Submit>
    </ToolShell>
  );
}

function Output({ r, extraFluid }: { r: NeedsResult; extraFluid: boolean }) {
  const tr = useT();
  const es = useLang() === 'es';
  const nutrients = es ? NUTRIENTS_ES : r.nutrients;
  const avoid = es ? AVOID_ES : r.avoid;
  const foodIdeas = es ? FOOD_IDEAS_ES : r.foodIdeas;
  const meals = es ? EXTRA_MEAL_EXAMPLES_ES[r.trimester] : r.mealIdeas;
  const notes = es ? [...NEEDS_TEXT_ES.notes, ...(extraFluid ? [NEEDS_TEXT_ES.extraFluidNote] : [])] : r.notes;
  const litres = (n: number) => (es ? n.toFixed(1).replace('.', ',') : n.toFixed(1));
  return (
    <div>
      <Answer>{es ? kcalLabelEs(r.extraKcal) : kcalLabel(r.extraKcal)}</Answer>
      <p className="mt-1 text-sm">{es
        ? `Semana ${r.week}, trimestre ${r.trimester}. La guía de EE. UU. indica ${r.extraKcal.us === 0 ? 'ninguna' : `unas ${r.extraKcal.us}`} calorías extra; la guía del Reino Unido es más baja. Tómalo como un techo, no como una meta.`
        : `Week ${r.week}, trimester ${r.trimester}. US guidance gives ${r.extraKcal.us === 0 ? 'none' : `about ${r.extraKcal.us}`} extra; UK guidance is lower. Treat it as a ceiling, not a target.`}</p>
      {r.twinNote && <Notice tone="caution">{es ? NEEDS_TEXT_ES.twinNote : r.twinNote}</Notice>}

      <h3 className="mt-5 font-display text-lg font-bold">{tr('What the extra looks like', 'Cómo se ve ese extra')}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{meals.map((m, i) => <li key={i}>{m}</li>)}</ul>
      <div className="mt-3 space-y-2 text-sm">
        {foodIdeas.map(f => <p key={f.group}><span className="font-semibold">{f.label}: </span>{f.examples}</p>)}
      </div>
      <p className="mt-2 text-xs text-muted-ink">{es ? NEEDS_TEXT_ES.foodNote : r.foodNote}</p>

      <h3 className="mt-5 font-display text-lg font-bold">{tr('Fluids', 'Líquidos')}</h3>
      <p className="mt-1 text-sm">{es
        ? <>Procura beber unos <strong>{litres(r.drinks.lowL)} a {litres(r.drinks.highL)} litros</strong> al día, aproximadamente {r.drinks.lowCups} a {r.drinks.highCups} tazas de 250 ml. {NEEDS_TEXT_ES.fluidNote}</>
        : <>Aim for about <strong>{r.drinks.lowL} to {r.drinks.highL.toFixed(1)} litres</strong> of drinks a day, roughly {r.drinks.lowCups} to {r.drinks.highCups} cups of 250 ml. {r.fluidNote}</>}</p>
      <p className="mt-1 text-xs text-muted-ink">{es ? NEEDS_TEXT_ES.totalWaterNote : r.totalWaterNote}</p>

      <h3 className="mt-5 font-display text-lg font-bold">{tr('Key nutrients', 'Nutrientes clave')}</h3>
      {r.folicAcidStillAdvised && <Notice tone="caution" title={tr('Folic acid', 'Ácido fólico')}>{tr('You are in the first 12 weeks, when folic acid matters most. If you are not taking 400 micrograms a day, start now and tell your midwife or doctor.', 'Estás en las primeras 12 semanas, cuando el ácido fólico es más importante. Si no tomas 400 microgramos al día, empieza ahora y díselo a tu matrona o a tu médico.')}</Notice>}
      <ul className="mt-2 space-y-3 text-sm">
        {nutrients.map(n => (
          <li key={n.name}>
            <p className="font-semibold">{n.name}: <span className="font-normal">{n.amount}</span></p>
            <p>{n.why} {n.sources}</p>
            {n.note && <p className="text-xs text-muted-ink">{n.note}</p>}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 font-display text-lg font-bold">{tr('Foods and drinks to avoid or limit', 'Alimentos y bebidas que evitar o limitar')}</h3>
      <ul className="mt-1 space-y-1 text-sm">{avoid.map(a => <li key={a.title}><span className="font-semibold">{a.title}. </span>{a.detail}</li>)}</ul>

      <Notice title={tr('When to ask for help', 'Cuándo pedir ayuda')}>{tr('Talk to your midwife or doctor if you cannot keep food or fluids down, have very dark urine or dizziness, feel faint, have lost weight, or have a medical condition such as diabetes or anaemia.', 'Habla con tu matrona o con tu médico si no consigues retener comida o líquidos, tienes la orina muy oscura o mareos, te sientes a punto de desmayarte, has perdido peso o tienes una enfermedad como diabetes o anemia.')}</Notice>
      <Notice><ul className="list-disc space-y-1 pl-5">{notes.map((n, i) => <li key={i}>{n}</li>)}</ul></Notice>
    </div>
  );
}
