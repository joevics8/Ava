'use client';
import { useState } from 'react';
import {
  discardBy, fmtDateTime, formatDuration, formatDurationEs, HANDLING_RULES, HANDLING_RULES_ES, hoursLeft, parseDateTime, PLACE_LABELS, PLACE_LABELS_ES, ruleTextEs, STATE_LABELS, STATE_LABELS_ES, TIME_LABELS, TIME_LABELS_ES,
  type DiscardResult, type MilkPlace, type MilkState,
} from '@/lib/tools/logic/milk-storage';
import { Answer, Field, Notice, SelectField, Submit, ToolShell, inputCls, useLang, useT } from './ui';

const STATE_KEYS = Object.keys(STATE_LABELS) as MilkState[];
const PLACE_KEYS = Object.keys(PLACE_LABELS) as MilkPlace[];

function nowLocal(): string {
  const n = new Date();
  const p = (x: number) => String(x).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}T${p(n.getHours())}:${p(n.getMinutes())}`;
}

export default function BreastMilkStorageGuide() {
  const t = useT();
  const lang = useLang();
  const es = lang === 'es';
  const STATES = STATE_KEYS.map(v => ({ value: v, label: es ? STATE_LABELS_ES[v] : STATE_LABELS[v] }));
  const PLACES = PLACE_KEYS.map(v => ({ value: v, label: es ? PLACE_LABELS_ES[v] : PLACE_LABELS[v] }));
  const [state, setState] = useState<MilkState>('fresh');
  const [place, setPlace] = useState<MilkPlace>('fridge');
  const [hot, setHot] = useState(false);
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const [res, setRes] = useState<{ r: DiscardResult; left: number | null } | null>(null);

  function run() {
    setError('');
    setRes(null);
    let start = null as Date | null;
    if (time) {
      start = parseDateTime(time);
      if (!start) return setError(t('Please enter a valid date and time.', 'Indica una fecha y una hora válidas.'));
      const now = parseDateTime(nowLocal()) as Date;
      if (start.getTime() > now.getTime() + 60 * 1000) return setError(t('That time is in the future. Please enter when the milk was expressed, thawed, warmed or last fed.', 'Esa hora es futura. Indica cuándo se extrajo, descongeló o calentó la leche, o cuándo terminó la última toma.'));
    }
    const r = discardBy(state, place, start ?? new Date(0), hot);
    const left = r.discardBy && start ? hoursLeft(r.discardBy, parseDateTime(nowLocal()) as Date) : null;
    setRes({ r: start ? r : { ...r, discardBy: null }, left });
  }
  const clear = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRes(null); };
  const txt = res ? (es ? ruleTextEs(state, place, hot) : null) : null;
  const showHot = place === 'room' && state === 'fresh';

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={res && (
        <div>
          {res.r.rule.allowed ? (
            <>
              <Answer>{es ? `Segura hasta ${formatDurationEs(res.r.rule)}.` : `Safe for up to ${formatDuration(res.r.rule)}.`}</Answer>
              <p className="mt-2">{es && txt ? `Se cuenta desde: ${txt.from}. ${txt.range}.` : `Counted from the ${res.r.rule.from}. ${res.r.rule.range}.`}</p>
              {res.r.discardBy && <p className="mt-3 text-lg font-semibold">{t('Use or discard by', 'Úsala o deséchala antes de')} {fmtDateTime(res.r.discardBy, lang)}</p>}
              {res.left !== null && res.left <= 0 && <Notice tone="urgent" title={t('Past the safe time', 'Pasó el tiempo seguro')}>{t('This milk is past the time limit. Please discard it.', 'Esta leche ha superado el límite de tiempo. Deséchala.')}</Notice>}
              {res.left !== null && res.left > 0 && res.left < 1 && <Notice tone="caution" title={t('Almost out of time', 'Casi sin tiempo')}>{t('Less than an hour left. Use it soon.', 'Queda menos de una hora. Úsala pronto.')}</Notice>}
            </>
          ) : (
            <>
              <Answer>{t('Do not store this milk this way.', 'No guardes esta leche de esta forma.')}</Answer>
              <p className="mt-2">{es && txt ? txt.note : res.r.rule.note}</p>
            </>
          )}
          {res.r.rule.note && res.r.rule.allowed && <p className="mt-3 text-sm">{es && txt ? txt.note : res.r.rule.note}</p>}
          <p className="mt-3 text-sm text-muted-ink">{t('We use the most cautious figure from CDC, NHS, La Leche League and the Academy of Breastfeeding Medicine. Guidance varies slightly between them.', 'Usamos la cifra más prudente de los CDC, el NHS, La Leche League y la Academy of Breastfeeding Medicine. Las guías varían un poco entre ellas.')}</p>
          <Notice tone="info" title={t('Thawing, warming and refreezing', 'Descongelar, calentar y volver a congelar')}>
            <ul className="list-disc space-y-1 pl-5">{(es ? HANDLING_RULES_ES : HANDLING_RULES).map((h, i) => <li key={i}>{h}</li>)}</ul>
          </Notice>
          <Notice tone="caution" title={t('Hot weather and power cuts', 'Calor y cortes de luz')}>
            {t('Above about 25C, milk spoils faster, so refrigerate or cool it sooner. If the power goes off, keep the fridge and freezer doors shut: a full freezer keeps milk frozen for about 48 hours (24 if half full) and a fridge for about 4 hours. For longer, use a cooler with frozen ice packs. If you are unsure whether milk is safe, throw it away. If your baby is unwell after a feed, with vomiting, diarrhoea or a fever, see a doctor.', 'Por encima de unos 25 °C la leche se estropea antes, así que refrigérala o enfríala cuanto antes. Si se va la luz, mantén cerradas las puertas de la nevera y del congelador: un congelador lleno mantiene la leche congelada unas 48 horas (24 si está medio lleno) y una nevera, unas 4 horas. Para más tiempo, usa una nevera portátil con bloques de hielo congelados. Si no estás segura de que la leche sea segura, tírala. Si tu bebé se encuentra mal después de una toma, con vómitos, diarrea o fiebre, acude al médico.')}
          </Notice>
        </div>
      )}
    >
      <SelectField label={t('State of the milk', 'Estado de la leche')} value={state} onChange={clear(setState)} options={STATES} />
      <SelectField label={t('Where is it stored?', '¿Dónde está guardada?')} value={place} onChange={clear(setPlace)} options={PLACES} />
      {showHot && (
        <SelectField label={t('Is the room hotter than 25C?', '¿La habitación está a más de 25 °C?')} value={hot ? 'yes' : 'no'} onChange={v => { setHot(v === 'yes'); setRes(null); }}
          options={[{ value: 'no', label: t('No, 25C or cooler', 'No, 25 °C o menos') }, { value: 'yes', label: t('Yes, warm or hot room', 'Sí, habitación cálida o calurosa') }]}
          hint={t('Common in warm climates, or when there is no air conditioning.', 'Frecuente en climas cálidos o si no hay aire acondicionado.')} />
      )}
      <Field label={`${es ? TIME_LABELS_ES[state] : TIME_LABELS[state]} ${t('(optional)', '(opcional)')}`} hint={t('Add it to get a discard-by time.', 'Añádela para obtener una hora límite de uso.')}>
        {id => <input id={id} type="datetime-local" value={time} onChange={e => { setTime(e.target.value); setRes(null); }} className={inputCls} />}
      </Field>
      <Submit>{t('Show how long it is safe', 'Ver cuánto tiempo es segura')}</Submit>
    </ToolShell>
  );
}
