'use client';
import { useState } from 'react';
import {
  assessPerimenopause, validAge, FLAGS, SYMPTOMS, MIN_AGE, MAX_AGE,
  type AdviceKey, type AgeKey, type CaveatKey, type FlagId, type Pattern, type PerimenopauseResult, type PeriodStatus, type SymptomId,
} from '@/lib/tools/logic/perimenopause';
import { Answer, Notice, NumberField, SelectField, Submit, ToolShell, useLang, useT } from './ui';

const PERIODS_ES: Record<PeriodStatus, string> = {
  regular: 'Siguen siendo regulares, como siempre',
  changed: 'Han cambiado: intervalos más cortos o más largos, o sangrado más ligero o más abundante',
  skipping: 'Se me saltan reglas (intervalos de unos 2 meses o más)',
  'stopped-under-12': 'Sin regla desde hace 3 a 11 meses',
  'stopped-12-plus': 'Sin regla desde hace 12 meses o más',
  'not-applicable': 'No sirve de guía: anticoncepción hormonal o DIU hormonal, histerectomía, embarazo o lactancia',
};

const SYMPTOMS_ES: Record<SymptomId, { label: string; short: string }> = {
  'hot-flushes': { label: 'Sofocos (oleadas repentinas de calor, cara o cuello enrojecidos)', short: 'Sofocos' },
  'night-sweats': { label: 'Sudores nocturnos que te despiertan o empapan la cama', short: 'Sudores nocturnos que te despiertan o empapan la cama' },
  'vaginal-dryness': { label: 'Sequedad vaginal, picor o molestias en las relaciones sexuales', short: 'Sequedad vaginal, picor o molestias en las relaciones sexuales' },
  sleep: { label: 'Dificultad para dormirte o para seguir dormida', short: 'Dificultad para dormirte o para seguir dormida' },
  mood: { label: 'Estado de ánimo bajo, ansiedad o irritabilidad que son nuevos para ti', short: 'Estado de ánimo bajo, ansiedad o irritabilidad que son nuevos para ti' },
  'brain-fog': { label: 'Niebla mental o mala memoria', short: 'Niebla mental o mala memoria' },
  joints: { label: 'Dolor en articulaciones o músculos', short: 'Dolor en articulaciones o músculos' },
  urinary: { label: 'Más urgencia al orinar, escapes o infecciones de orina', short: 'Más urgencia al orinar, escapes o infecciones de orina' },
  libido: { label: 'Menos deseo sexual', short: 'Menos deseo sexual' },
  headaches: { label: 'Dolores de cabeza o migrañas más frecuentes', short: 'Dolores de cabeza o migrañas más frecuentes' },
};

const FLAGS_ES: Record<FlagId, { label: string; why: string }> = {
  'self-harm': { label: 'Te sientes sin esperanza o tienes pensamientos de hacerte daño', why: 'Los cambios de ánimo pueden estar ligados a los cambios hormonales, pero estos sentimientos necesitan apoyo hoy mismo, sea cual sea la causa.' },
  'chest-pain': { label: 'Dolor en el pecho, desmayos o latidos muy rápidos con falta de aire', why: 'Las palpitaciones pueden aparecer en la perimenopausia, pero el dolor en el pecho, los desmayos o la falta de aire necesitan una revisión urgente.' },
  'bleeding-after-12-months': { label: 'Cualquier sangrado vaginal tras 12 meses o más sin regla', why: 'El sangrado después de la menopausia no se explica por la perimenopausia. Suele no ser grave, pero siempre debe revisarse.' },
  'very-heavy-bleeding': { label: 'Sangrado muy abundante (empapar una compresa o tampón cada una o dos horas, o expulsar coágulos grandes)', why: 'La regla puede volverse más abundante en la perimenopausia, pero un sangrado muy abundante puede causar anemia y tener otras causas, como miomas o pólipos.' },
  'bleeding-between': { label: 'Sangrado entre reglas o después de las relaciones sexuales', why: 'El manchado entre reglas o tras el sexo no es una parte normal de este cambio y conviene revisarlo.' },
  'long-periods': { label: 'Reglas que duran más de 7 días', why: 'Conviene revisar los sangrados largos, porque miomas, pólipos y problemas de tiroides pueden causarlos.' },
  'short-cycles': { label: 'Reglas con menos de 21 días de separación', why: 'Conviene revisar los ciclos que se mantienen por debajo de 3 semanas, aunque los ciclos más cortos pueden ser un cambio temprano.' },
  'thyroid-overactive': { label: 'Latidos acelerados o fuertes, temblor, sensación constante de calor o pérdida de peso sin explicación', why: 'Un tiroides hiperactivo puede parecerse mucho a la perimenopausia, y un simple análisis de sangre permite distinguirlos.' },
  'thyroid-underactive': { label: 'Cansancio constante con sensación de frío, estreñimiento, piel seca o caída del cabello', why: 'El tiroides hipoactivo es frecuente en la mediana edad y puede causar cansancio, cambios de ánimo y cambios en la regla.' },
  'pelvic-pain': { label: 'Dolor pélvico o hinchazón que no se pasa', why: 'La hinchazón o el dolor pélvico persistentes no se explican por la perimenopausia y deben revisarse.' },
  'could-be-pregnant': { label: 'Retraso o falta de regla y podrías estar embarazada', why: 'Aún puedes quedarte embarazada mientras la regla es irregular. Una prueba de embarazo es el primer paso.' },
};

const HEADLINE_ES: Record<Pattern, string> = {
  close: 'Tus respuestas se parecen mucho a la transición a la menopausia',
  partial: 'Tus respuestas se parecen en parte a la transición a la menopausia',
  low: 'Tus respuestas no se parecen mucho a la transición a la menopausia',
  'menopause-reached': 'Estar 12 meses o más sin regla encaja con la definición de menopausia',
};
const SUMMARY_ES: Record<Pattern, string> = {
  close: 'En tus respuestas aparecen varios rasgos que suelen darse juntos en la perimenopausia. Es una coincidencia de patrón, no un diagnóstico, y solo un médico puede decir qué causa tus síntomas.',
  partial: 'Algunos rasgos encajan, pero no hay patrón suficiente para decir mucho. Es frecuente que otras causas den los mismos síntomas, así que conviene anotar tu ciclo y tus síntomas durante unos meses.',
  low: 'Aparecen pocos rasgos habituales o ninguno. Es tranquilizador, pero no descarta nada. Muchas otras cosas pueden causar los síntomas que tengas, y la perimenopausia puede empezar de forma gradual.',
  'menopause-reached': 'La menopausia se confirma tras 12 meses seguidos sin regla, cuando no hay otro motivo como embarazo, anticoncepción hormonal o cirugía. A partir de ahora, cualquier sangrado debe revisarlo un médico.',
};
const AGE_ES: Record<AgeKey, string> = {
  'under-40': 'La menopausia antes de los 40 años se llama menopausia prematura o insuficiencia ovárica prematura. Es poco frecuente, y a tu edad estos síntomas suelen deberse más a otra cosa, así que conviene revisarlos.',
  '40-44': 'La menopausia entre los 40 y los 45 años se llama menopausia precoz. Una perimenopausia tan temprana es menos común, pero ocurre, y conviene comentarla con un médico.',
  '45-55': 'La menopausia suele llegar entre los 45 y los 55 años, y la edad media ronda los 51. La perimenopausia suele empezar en la década de los 40 y dura varios años, unos 4 de media, aunque en algunas mujeres es mucho más larga.',
  'over-55': 'La mayoría de las mujeres llegan a la menopausia hacia mediados de los 50. Los cambios persistentes en la regla después de esa edad son menos típicos y conviene comentarlos con un médico.',
};
const CAVEAT_ES: Record<CaveatKey, string> = {
  'not-applicable': 'La anticoncepción hormonal, un DIU hormonal, una histerectomía, el embarazo o la lactancia pueden ocultar los cambios en la regla o causar síntomas parecidos, así que tu regla no sirve de guía. Un médico puede ayudarte a averiguar qué ocurre.',
  contraception: 'Aún puedes quedarte embarazada mientras la regla es irregular. Sigue usando anticoncepción hasta que un médico te diga que puedes dejarla (normalmente 2 años después de la última regla si tienes menos de 50 años, o 1 año si tienes más de 50).',
  'pregnancy-test': 'Hazte una prueba de embarazo antes de atribuir los síntomas a la perimenopausia.',
};
const ADVICE_ES: Record<AdviceKey, string> = {
  none: 'Nada de lo que indicas sugiere que debas correr. Si los síntomas, los cambios en la regla o tu estado de ánimo empiezan a preocuparte o a afectar tu día a día, pide una cita de rutina.',
  routine: 'Plantéate una cita de rutina, sobre todo si los síntomas alteran tu sueño, tu ánimo, tu trabajo o tus relaciones. Existen tratamientos, incluida la terapia hormonal y opciones sin hormonas, y no tienes que esperar a que la regla desaparezca.',
  'soon-under-40': 'Una regla que se salta o desaparece antes de los 40 necesita una revisión adecuada. Pide cita en los próximos días o semanas en lugar de esperar.',
  soon: 'Pide cita con un médico pronto, en lugar de esperar a ver cómo evolucionan las cosas. Estos rasgos no se explican solo por la perimenopausia, y la mayoría de las causas tienen tratamiento.',
  urgent: 'Has marcado algo que necesita ayuda hoy. Contacta ahora con un médico, un servicio de urgencias o una línea de emergencias, o díselo a alguien de confianza. Si estás en peligro inmediato, llama al número de emergencias de tu país.',
};

const PERIODS: { value: PeriodStatus; label: string }[] = [
  { value: 'regular', label: 'Still regular, much as usual' },
  { value: 'changed', label: 'Changed: shorter or longer gaps, or lighter or heavier' },
  { value: 'skipping', label: 'Skipping periods (gaps of about 2 months or more)' },
  { value: 'stopped-under-12', label: 'No period for 3 to 11 months' },
  { value: 'stopped-12-plus', label: 'No period for 12 months or more' },
  { value: 'not-applicable', label: 'Not a guide: hormonal contraception or coil, hysterectomy, pregnant or breastfeeding' },
];

function Checks<T extends string>({ legend, items, value, onChange }: {
  legend: string; items: { id: T; label: string }[]; value: T[]; onChange: (v: T[]) => void;
}) {
  const toggle = (id: T) => onChange(value.includes(id) ? value.filter(v => v !== id) : [...value, id]);
  return (
    <fieldset className="text-sm">
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 space-y-1">
        {items.map(i => (
          <label key={i.id} className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-2.5 font-normal">
            <input type="checkbox" checked={value.includes(i.id)} onChange={() => toggle(i.id)} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" />
            <span>{i.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function PerimenopauseSymptomChecker() {
  const t = useT();
  const lang = useLang();
  const es = lang === 'es';
  const [age, setAge] = useState('');
  const [periods, setPeriods] = useState<PeriodStatus>('regular');
  const [symptoms, setSymptoms] = useState<SymptomId[]>([]);
  const [flags, setFlags] = useState<FlagId[]>([]);
  const [error, setError] = useState('');
  const [res, setRes] = useState<PerimenopauseResult | null>(null);

  function run() {
    const n = Number(age);
    if (!age.trim() || !validAge(n)) { setRes(null); return setError(t(`Please enter your age as a whole number between ${MIN_AGE} and ${MAX_AGE}.`, `Indica tu edad como un número entero entre ${MIN_AGE} y ${MAX_AGE}.`)); }
    setError('');
    setRes(assessPerimenopause({ age: n, periods, symptoms, flags }));
  }
  const clear = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRes(null); };
  // Spanish "what fits" list, built from the same inputs the logic used.
  const fitsEs = (r: PerimenopauseResult): string[] => {
    const out: string[] = [];
    if (periods === 'changed') out.push('Tu regla ha cambiado de ritmo o de cantidad');
    if (periods === 'skipping') out.push('Se te saltan reglas');
    if (periods === 'stopped-under-12') out.push('Tu regla lleva entre 3 y 11 meses sin aparecer');
    if (periods === 'stopped-12-plus') out.push('Llevas 12 meses o más sin regla');
    const n = Number(age);
    if (n >= 40 && n <= 55) out.push(`Tu edad (${n}) entra en el rango habitual de la transición a la menopausia`);
    SYMPTOMS.filter(s => symptoms.includes(s.id)).forEach(s => out.push(SYMPTOMS_ES[s.id].short));
    return r.fits.length ? out : [];
  };
  const tone = res?.urgency === 'urgent' ? 'urgent' : res?.urgency === 'soon' ? 'caution' : 'info';

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={res && (
        <div>
          <Answer>{es ? HEADLINE_ES[res.pattern] : res.headline}</Answer>
          <p className="mt-2 text-sm">{es ? SUMMARY_ES[res.pattern] : res.summary}</p>
          <p className="mt-2 text-sm">{es ? AGE_ES[res.ageKey] : res.agePoints}</p>
          {res.fits.length > 0 && (
            <div className="mt-3 text-sm">
              <p className="font-semibold">{t('What fits the pattern', 'Lo que encaja con el patrón')}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">{(es ? fitsEs(res) : res.fits).map(f => <li key={f}>{f}</li>)}</ul>
            </div>
          )}
          {res.notExplained.length > 0 && (
            <Notice tone="caution" title={t('Not explained by perimenopause', 'No se explica por la perimenopausia')}>
              <ul className="list-disc space-y-2 pl-5">{res.notExplained.map(n => <li key={n.id}><span className="font-semibold">{es ? FLAGS_ES[n.id].label : n.label}.</span> {es ? FLAGS_ES[n.id].why : n.why}</li>)}</ul>
            </Notice>
          )}
          <Notice tone={tone} title={res.urgency === 'urgent' ? t('Get help today', 'Busca ayuda hoy') : res.urgency === 'soon' ? t('See a doctor soon', 'Consulta a un médico pronto') : t('When to see a doctor', 'Cuándo consultar a un médico')}>{es ? ADVICE_ES[res.adviceKey] : res.doctorAdvice}</Notice>
          {res.caveats.map((c, i) => <p key={c} className="mt-3 text-sm">{es ? CAVEAT_ES[res.caveatKeys[i]] : c}</p>)}
          <p className="mt-3 text-sm text-muted-ink">{t('This is a pattern check, not a diagnosis. Blood tests are not usually needed to recognise perimenopause over 45 and can be misleading because hormones swing from week to week.', 'Esto es una comprobación de patrón, no un diagnóstico. Normalmente no hacen falta análisis de sangre para reconocer la perimenopausia a partir de los 45 años, y pueden confundir porque las hormonas oscilan de una semana a otra.')}</p>
        </div>
      )}
    >
      <NumberField label={t('Your age', 'Tu edad')} unit={t('years', 'años')} value={age} onChange={clear(setAge)} min={MIN_AGE} max={MAX_AGE} step={1} />
      <SelectField label={t('Your periods in the last year', 'Tu regla en el último año')} value={periods} onChange={clear(setPeriods)} options={PERIODS.map(p => ({ ...p, label: es ? PERIODS_ES[p.value] : p.label }))} />
      <Checks legend={t('In the last 3 months, have you noticed any of these more than usual?', 'En los últimos 3 meses, ¿has notado alguno de estos síntomas más de lo habitual?')} items={SYMPTOMS.map(s => ({ id: s.id, label: es ? SYMPTOMS_ES[s.id].label : s.label }))} value={symptoms} onChange={clear(setSymptoms)} />
      <Checks legend={t('Has any of this happened? (tick all that apply)', '¿Ha ocurrido algo de esto? (marca todo lo que corresponda)')} items={FLAGS.map(f => ({ id: f.id, label: es ? FLAGS_ES[f.id].label : f.label }))} value={flags} onChange={clear(setFlags)} />
      <Submit>{t('Check my pattern', 'Revisar mi patrón')}</Submit>
    </ToolShell>
  );
}
