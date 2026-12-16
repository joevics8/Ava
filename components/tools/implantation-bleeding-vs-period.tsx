'use client';
import { useState } from 'react';
import { scoreQuiz, type Clots, type Colour, type Cramps, type Duration, type Flow, type QuizResult, type RedFlags, type Timing, NO_FLAGS } from '@/lib/tools/logic/implantation';
import { Answer, Notice, SelectField, Submit, ToolShell, useLang, useT } from './ui';

const FLAGS: { key: keyof RedFlags; label: string; es: string }[] = [
  { key: 'soaking', label: 'Soaking through a pad or more every hour for 2 hours or longer', es: 'Empapas una compresa o más cada hora durante 2 horas o más' },
  { key: 'oneSidedPain', label: 'Severe pain, especially on one side of the lower belly', es: 'Dolor intenso, sobre todo en un lado del bajo vientre' },
  { key: 'faint', label: 'Dizziness, feeling faint, or fainting', es: 'Mareo, sensación de desmayo o desmayo' },
  { key: 'shoulderTip', label: 'Pain at the tip of the shoulder', es: 'Dolor en la punta del hombro' },
];

const HEAD_ES: Record<QuizResult['verdict'], string> = {
  implantation: 'Se parece más a un manchado de implantación',
  period: 'Se parece más a una regla',
  mixed: 'Resultado mixto: es difícil saberlo con estas respuestas',
};

const REASON_ES: Record<string, string> = {
  'timing-early': 'Empezó unos 3 a 8 días antes de la fecha prevista de tu regla, que es cuando puede producirse la implantación (aproximadamente 6 a 12 días después de la ovulación).',
  'timing-near': 'Empezó a menos de 2 días de la fecha prevista de tu regla, lo que es más propio de una regla que se adelanta.',
  'timing-after': 'Empezó el día en que te tocaba la regla o después. La implantación suele ocurrir antes de ese momento.',
  'colour-light': 'La sangre de color rosa claro o marrón es típica de un manchado.',
  'colour-red': 'La sangre roja viva u oscura es más típica de una regla.',
  'flow-spotting': 'Unas pocas gotas, sin llegar a llenar una compresa, es lo habitual en el manchado de implantación.',
  'flow-heavy': 'Un flujo que requiere compresa o tampón es típico de una regla.',
  'dur-short': 'Un sangrado que dura de unas horas a unos dos días encaja con un manchado de implantación.',
  'dur-long': 'Un sangrado que dura tres días o más encaja mejor con una regla.',
  clots: 'Los coágulos son poco frecuentes en el manchado de implantación.',
  'cramps-mild': 'No tener calambres, o solo molestias leves y breves, encaja con la implantación.',
  'cramps-strong': 'Los cólicos de moderados a fuertes que van en aumento son más típicos de una regla.',
};

const HEAD: Record<QuizResult['verdict'], string> = {
  implantation: 'Looks more like implantation spotting',
  period: 'Looks more like a period',
  mixed: 'Mixed: it is hard to tell from these answers',
};

export default function ImplantationQuiz() {
  const t = useT();
  const lang = useLang();
  const [timing, setTiming] = useState<Timing>('days-8-to-3');
  const [colour, setColour] = useState<Colour>('pink-brown');
  const [flow, setFlow] = useState<Flow>('spotting');
  const [duration, setDuration] = useState<Duration>('short');
  const [clots, setClots] = useState<Clots>('no');
  const [cramps, setCramps] = useState<Cramps>('none-mild');
  const [flags, setFlags] = useState<RedFlags>(NO_FLAGS);
  const [result, setResult] = useState<QuizResult | null>(null);

  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setResult(null); };

  return (
    <ToolShell
      onSubmit={() => setResult(scoreQuiz({ timing, colour, flow, duration, clots, cramps }, flags))}
      result={result && (
        <div>
          {result.urgent && (
            <Notice tone="urgent" title={t('Get urgent medical help now', 'Busca atención médica urgente ahora')}>
              {t('Heavy bleeding, severe or one-sided pain, dizziness or shoulder-tip pain can be signs of an ectopic pregnancy or miscarriage. Go to an emergency department or call your local emergency number. Do not wait for a test.', 'Un sangrado abundante, un dolor intenso o en un solo lado, mareos o dolor en la punta del hombro pueden ser señales de un embarazo ectópico o de un aborto espontáneo. Acude a urgencias o llama al número de emergencias de tu país. No esperes a hacerte una prueba.')}
            </Notice>
          )}
          <div className={result.urgent ? 'mt-4' : ''}>
            <Answer>{lang === 'es' ? HEAD_ES[result.verdict] : HEAD[result.verdict]}</Answer>
            <p className="mt-2 text-sm text-muted-ink">
              {t(`Points toward implantation: ${result.implantationScore}. Points toward a period: ${result.periodScore}. This only compares typical patterns, and many people have an overlap.`, `Puntos hacia implantación: ${result.implantationScore}. Puntos hacia regla: ${result.periodScore}. Solo se comparan patrones típicos y muchas personas se salen de ellos.`)}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {result.reasons.map((r, i) => (
                <li key={i}>
                  <span className="font-semibold">{r.side === 'implantation' ? t('Implantation: ', 'Implantación: ') : t('Period: ', 'Regla: ')}</span>{lang === 'es' ? (REASON_ES[r.key] ?? r.text) : r.text}
                </li>
              ))}
            </ul>
          </div>
          <Notice title={t('Only a pregnancy test can tell', 'Solo una prueba de embarazo puede confirmarlo')}>
            {t('A home test is most reliable from the first day of a missed period. Testing earlier can read negative while hormone levels are still low. If it is negative and your period does not arrive, test again in 3 to 7 days. If you are pregnant and bleeding, see a clinician.', 'Una prueba casera es más fiable a partir del primer día de retraso. Si la haces antes, puede salir negativa mientras las hormonas aún están bajas. Si sale negativa y la regla no llega, repítela en 3 a 7 días. Si estás embarazada y sangras, consulta con un profesional sanitario.')}
          </Notice>
          <Notice tone="caution" title={t('See a clinician if', 'Consulta con un profesional si')}>
            {t('Spotting keeps happening between periods, the bleeding is heavier than you expect, or it comes with pain, a bad smell or a fever.', 'El manchado se repite entre reglas, el sangrado es más abundante de lo que esperas o viene con dolor, mal olor o fiebre.')}
          </Notice>
        </div>
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label={t('When did the bleeding start?', '¿Cuándo empezó el sangrado?')} value={timing} onChange={reset(setTiming)} options={[
          { value: 'days-8-to-3', label: t('3 to 8 days before my period was due', 'De 3 a 8 días antes de que me tocara la regla') },
          { value: 'days-2-to-0', label: t('Within 2 days of my period being due', 'A menos de 2 días de que me tocara la regla') },
          { value: 'after-due', label: t('On or after the day my period was due', 'El día en que me tocaba la regla o después') },
          { value: 'unsure', label: t('I am not sure', 'No estoy segura') },
        ]} />
        <SelectField label={t('What colour is it?', '¿De qué color es?')} value={colour} onChange={reset(setColour)} options={[
          { value: 'pink-brown', label: t('Light pink or brown', 'Rosa claro o marrón') },
          { value: 'red', label: t('Bright red or dark red', 'Rojo vivo o rojo oscuro') },
        ]} />
        <SelectField label={t('How much is there?', '¿Cuánto sangrado hay?')} value={flow} onChange={reset(setFlow)} options={[
          { value: 'spotting', label: t('A few spots, not enough for a pad', 'Unas gotas, no llega para una compresa') },
          { value: 'light', label: t('Light flow, a liner or light pad', 'Flujo ligero, salvaslip o compresa fina') },
          { value: 'heavy', label: t('Regular flow, I need a pad or tampon', 'Flujo normal, necesito compresa o tampón') },
        ]} />
        <SelectField label={t('How long has it lasted?', '¿Cuánto ha durado?')} value={duration} onChange={reset(setDuration)} options={[
          { value: 'short', label: t('A few hours to about 2 days', 'De unas horas a unos 2 días') },
          { value: 'long', label: t('3 days or more (or still going)', '3 días o más (o sigue)') },
        ]} />
        <SelectField label={t('Any clots?', '¿Hay coágulos?')} value={clots} onChange={reset(setClots)} options={[
          { value: 'no', label: t('No clots', 'Sin coágulos') },
          { value: 'yes', label: t('Yes, there are clots', 'Sí, hay coágulos') },
        ]} />
        <SelectField label={t('Any cramps?', '¿Hay calambres o cólicos?')} value={cramps} onChange={reset(setCramps)} options={[
          { value: 'none-mild', label: t('None, or mild brief twinges', 'Ninguno, o molestias leves y breves') },
          { value: 'strong', label: t('Moderate to strong period-type cramps', 'Cólicos de regla de moderados a fuertes') },
        ]} />
      </div>
      <fieldset className="rounded-xl border border-line bg-white p-3">
        <legend className="px-1 text-sm font-semibold">{t('Do you have any of these now?', '¿Tienes ahora alguno de estos signos?')}</legend>
        <div className="mt-1 space-y-2">
          {FLAGS.map(f => (
            <label key={f.key} className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1 h-4 w-4" checked={flags[f.key]} onChange={e => { setFlags({ ...flags, [f.key]: e.target.checked }); setResult(null); }} />
              <span>{t(f.label, f.es)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Submit>{t('See what it looks like', 'Ver a qué se parece')}</Submit>
    </ToolShell>
  );
}
