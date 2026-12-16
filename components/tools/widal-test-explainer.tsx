'use client';
import { useState } from 'react';
import { TITRES, interpretWidal, parseFeverDays, titreLabel, type WidalResult } from '@/lib/tools/logic/widal';
import { Answer, Field, Notice, SelectField, Submit, ToolShell, inputCls, useLang, useT } from './ui';

const options = TITRES.map(t => ({ value: String(t), label: titreLabel(t) }));

export default function WidalTestExplainer() {
  const t = useT();
  const lang = useLang();
  const [o, setO] = useState('20');
  const [h, setH] = useState('20');
  const [fever, setFever] = useState('');
  const [error, setError] = useState('');
  const [r, setR] = useState<WidalResult | null>(null);

  function run() {
    setError(''); setR(null);
    const days = parseFeverDays(fever, lang);
    if (days.error) return setError(days.error);
    setR(interpretWidal(Number(o), Number(h), days.value, lang));
  }

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={r && (
        <div>
          <Answer>{r.headline}</Answer>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{r.points.map(p => <li key={p}>{p}</li>)}</ul>
          <Notice tone="caution" title={t('Do not treat yourself because of this number', 'No te automediques por este número')}>
            {t('Taking leftover or shop-bought antibiotics without a clinician can hide the illness, make the culture test unreliable and add to antibiotic resistance, which is a serious problem with typhoid.', 'Tomar antibióticos sobrantes o comprados sin receta y sin un profesional puede ocultar la enfermedad, volver poco fiable el cultivo y aumentar la resistencia a los antibióticos, un problema grave en la fiebre tifoidea.')}
          </Notice>
          {(r.longFever || r.band === 'raised') && (
            <Notice tone="caution" title={t('See a clinician soon', 'Consulta pronto a un profesional')}>
              {t('A fever lasting more than 3 days, or a raised result, should be reviewed in person. Ask whether a blood culture is needed.', 'Una fiebre de más de 3 días, o un resultado elevado, debe valorarse en persona. Pregunta si hace falta un hemocultivo.')}
            </Notice>
          )}
          <Notice tone="urgent" title={t('Get urgent care if you have', 'Busca atención urgente si tienes')}>
            {t('Severe tummy pain, confusion or unusual drowsiness, repeated vomiting or being unable to keep fluids down, signs of dehydration (very dry mouth, little or no urine, dizziness), or blood in your stool or black stools.', 'Dolor abdominal intenso, confusión o somnolencia fuera de lo normal, vómitos repetidos o imposibilidad de retener líquidos, signos de deshidratación (boca muy seca, orina escasa o nula, mareo), o sangre en las heces o heces negras.')}
          </Notice>
        </div>
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label={t('O titre (TO)', 'Título O (TO)')} value={o} onChange={v => { setO(v); setR(null); }} options={options} />
        <SelectField label={t('H titre (TH)', 'Título H (TH)')} value={h} onChange={v => { setH(v); setR(null); }} options={options} />
      </div>
      <Field label={t('Days of fever so far (optional)', 'Días de fiebre hasta ahora (opcional)')} hint={t('Leave blank if you do not have a fever or are not sure.', 'Déjalo en blanco si no tienes fiebre o no estás seguro.')}>
        {id => <input id={id} type="text" inputMode="numeric" autoComplete="off" value={fever} onChange={e => { setFever(e.target.value); setR(null); }} className={inputCls} />}
      </Field>
      <Submit>{t('Explain my result', 'Explicar mi resultado')}</Submit>
    </ToolShell>
  );
}
