'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import {
  buildTimeline, colourCheck, colourCheckKey, NO_FLAGS, validDeliveryDate, warningLevel,
  type Colour, type ColourNoteKey, type DeliveryType, type LochiaTimeline, type WarningFlags,
} from '@/lib/tools/logic/lochia';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const FLAG_LABELS: { key: keyof WarningFlags; label: string; es: string }[] = [
  { key: 'soakingPad', label: 'Soaking a pad every hour', es: 'Empapo una compresa cada hora' },
  { key: 'bigClots', label: 'Clots bigger than a golf ball', es: 'Coágulos más grandes que una pelota de golf' },
  { key: 'foulSmell', label: 'Foul-smelling discharge', es: 'Flujo con mal olor' },
  { key: 'fever', label: 'Fever, chills or feeling flu-like', es: 'Fiebre, escalofríos o sensación de gripe' },
  { key: 'heavierOrRed', label: 'Bleeding getting heavier, or going back to bright red after easing', es: 'El sangrado aumenta o vuelve a ser rojo vivo después de haber disminuido' },
  { key: 'dizzy', label: 'Dizzy, faint or a racing heartbeat', es: 'Mareo, desmayo o latidos muy rápidos' },
];

const STAGE_ES: Record<string, { name: string; colour: string; flow: string; clots: string }> = {
  rubra: { name: 'Loquios rubra', colour: 'Rojo oscuro o vivo', flow: 'Es el más abundante: como una regla fuerte, con compresa gruesa que cambias cada pocas horas.', clots: 'Los coágulos pequeños (menores que una moneda) pueden ser normales.' },
  serosa: { name: 'Loquios serosos', colour: 'De rosado a marrón', flow: 'Más ligero, fino y acuoso. Moderado y en descenso.', clots: 'Pocos o ninguno.' },
  alba: { name: 'Loquios alba', colour: 'Blanco amarillento o crema', flow: 'Flujo ligero o manchado. Suele bastar un salvaslip.', clots: 'Ninguno.' },
  tail: { name: 'Restos ligeros', colour: 'Crema, pálido o algo marrón', flow: 'Solo un manchado muy ligero. Algunas personas aún tienen restos hasta las 8 semanas aproximadamente.', clots: 'Ninguno.' },
};

const COLOUR_ES: Record<ColourNoteKey, string> = {
  'red-week': 'Un sangrado rojo pasada la primera semana conviene comentarlo con tu matrona o médico ese mismo día o al siguiente. Puede indicar que el útero cicatriza despacio o que hay una infección.',
  'red-late': 'La sangre roja viva después del día 4 es algo más tardía de lo habitual. Descansa y llama a tu matrona si no disminuye o si aumenta.',
  'yellow-early': 'Un flujo amarillento tan pronto es poco habitual. Coméntaselo a tu matrona.',
};

function localToday(): string {
  const n = new Date();
  const p = (x: number) => String(x).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

export default function LochiaTimeline() {
  const t = useT();
  const lang = useLang();
  const [delivery, setDelivery] = useState('');
  const [type, setType] = useState<DeliveryType>('vaginal');
  const [colour, setColour] = useState<Colour>('unsure');
  const [flags, setFlags] = useState<WarningFlags>(NO_FLAGS);
  const [error, setError] = useState('');
  const [out, setOut] = useState<{ t: LochiaTimeline; colourNote: string | null } | null>(null);

  function run() {
    setError('');
    setOut(null);
    const d = parseDate(delivery);
    if (!d) return setError(t('Please enter the date your baby was born.', 'Indica la fecha en que nació tu bebé.'));
    const today = parseDate(localToday()) as Date;
    const v = validDeliveryDate(d, today);
    if (v === 'future') return setError(t('That date is in the future. Please enter the date your baby was born.', 'Esa fecha es futura. Indica la fecha en que nació tu bebé.'));
    if (v === 'too-old') return setError(t('That was a long time ago. Bleeding after birth has usually finished by about 8 weeks. If you are still bleeding months later, please speak to a doctor.', 'Fue hace mucho tiempo. El sangrado posparto suele haber terminado hacia las 8 semanas. Si sigues sangrando meses después, habla con un médico.'));
    const tl = buildTimeline(d, type, today);
    if (!tl) return setError(t('Please check the date.', 'Revisa la fecha.'));
    const key = colourCheckKey(tl.day, colour);
    setOut({ t: tl, colourNote: key ? (lang === 'es' ? COLOUR_ES[key] : colourCheck(tl.day, colour)) : null });
  }
  const level = warningLevel(flags);
  const toggle = (k: keyof WarningFlags) => setFlags(f => ({ ...f, [k]: !f[k] }));

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={out && (
        <div>
          <Answer>{lang === 'es'
            ? (out.t.current
              ? `Día ${out.t.day} después del parto: normalmente ${STAGE_ES[out.t.current.key].name.toLowerCase()} (${STAGE_ES[out.t.current.key].colour.toLowerCase()}).`
              : `Día ${out.t.day} después del parto: el sangrado suele haber terminado o ser solo un manchado muy ligero.`)
            : out.t.headline}</Answer>
          <p className="mt-2">{lang === 'es'
            ? (type === 'caesarean'
              ? 'Después de una cesárea también sangras por el útero, normalmente con el mismo patrón y duración que tras un parto vaginal. Algunas personas notan que es algo más ligero. No uses tampones ni copa menstrual, y usa compresas de maternidad.'
              : 'Tras un parto vaginal el sangrado suele ser más abundante los primeros días. Dar el pecho o levantarte y moverte puede provocar un chorrito de sangre más roja.')
            : out.t.flowNote}</p>
          {out.colourNote && <Notice tone="caution" title={t('About the colour you chose', 'Sobre el color que elegiste')}>{out.colourNote}</Notice>}
          <h3 className="mt-4 font-semibold">{t('Your dates', 'Tus fechas')}</h3>
          <ul className="mt-2 space-y-2">
            {out.t.windows.map(w => (
              <li key={w.key} className={`rounded-xl border p-3 ${out.t.stage === w.key ? 'border-primary bg-primary/5' : 'border-line'}`}>
                <p className="font-semibold">{lang === 'es' ? STAGE_ES[w.key].name : w.name}{out.t.stage === w.key ? t(' (now)', ' (ahora)') : ''}</p>
                <p className="text-sm">{fmtDate(w.start, lang)} {t('to', 'al')} {fmtDate(w.end, lang)} · {lang === 'es' ? STAGE_ES[w.key].colour : w.colour}</p>
                <p className="text-sm text-muted-ink">{lang === 'es' ? `${STAGE_ES[w.key].flow} ${STAGE_ES[w.key].clots}` : `${w.flow} ${w.clots}`}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">{t(`Bleeding usually settles by about 6 weeks (${fmtDate(out.t.typicalEnd)}). Some people have light traces until about 8 weeks (${fmtDate(out.t.longestTypicalEnd)}). Each person is different.`, `El sangrado suele remitir hacia las 6 semanas (${fmtDate(out.t.typicalEnd, 'es')}). Algunas personas tienen restos ligeros hasta las 8 semanas aproximadamente (${fmtDate(out.t.longestTypicalEnd, 'es')}). Cada persona es distinta.`)}</p>
          {out.t.stage === 'beyond' && <Notice tone="caution" title={t('Still bleeding after 8 weeks?', '¿Sigues sangrando pasadas 8 semanas?')}>{t('Bleeding beyond about 8 weeks is worth mentioning to your doctor or midwife, even if it is light.', 'Conviene comentar con tu médico o matrona un sangrado que pasa de las 8 semanas, aunque sea ligero.')}</Notice>}
          {level === 'urgent' && <Notice tone="urgent" title={t('Get urgent care now', 'Busca atención urgente ahora')}>{t('What you have ticked can be a sign of heavy bleeding or infection after birth. Call your midwife, maternity unit or emergency number now, or go to the nearest emergency department. Do not wait to see if it settles.', 'Lo que has marcado puede ser señal de una hemorragia abundante o de una infección tras el parto. Llama ahora a tu matrona, a la unidad de maternidad o al número de emergencias, o acude a urgencias. No esperes a ver si mejora.')}</Notice>}
          {level === 'call' && <Notice tone="caution" title={t('Call your midwife or doctor today', 'Llama hoy a tu matrona o médico')}>{t('What you have ticked should be checked soon. Phone your midwife, GP or maternity unit today. If it gets worse or you feel unwell, seek urgent care.', 'Lo que has marcado debe revisarse pronto. Llama hoy a tu matrona, a tu médico de cabecera o a la unidad de maternidad. Si empeora o te encuentras mal, busca atención urgente.')}</Notice>}
          {level === 'none' && <Notice tone="info" title={t('Seek help straight away if', 'Busca ayuda de inmediato si')}>{t('You soak a pad every hour, pass clots bigger than a golf ball, have a foul smell, fever, dizziness, or bleeding that gets heavier or turns bright red again.', 'Empapas una compresa cada hora, expulsas coágulos más grandes que una pelota de golf, notas mal olor, tienes fiebre o mareos, o el sangrado aumenta o vuelve a ser rojo vivo.')}</Notice>}
        </div>
      )}
    >
      <DateField label={t('Date your baby was born', 'Fecha de nacimiento de tu bebé')} value={delivery} onChange={setDelivery} />
      <SelectField label={t('Type of birth', 'Tipo de parto')} value={type} onChange={setType}
        options={[{ value: 'vaginal', label: t('Vaginal birth', 'Parto vaginal') }, { value: 'caesarean', label: t('Caesarean (C-section)', 'Cesárea') }]} />
      <SelectField label={t('Colour of the bleeding today (optional)', 'Color del sangrado hoy (opcional)')} value={colour} onChange={setColour}
        options={[{ value: 'unsure', label: t('Skip this', 'Omitir') }, { value: 'red', label: t('Red (dark or bright)', 'Rojo (oscuro o vivo)') }, { value: 'brown', label: t('Pink or brown', 'Rosado o marrón') }, { value: 'yellow', label: t('Yellow or white', 'Amarillo o blanco') }]} />
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">{t('Are you noticing any of these? (optional)', '¿Notas alguno de estos signos? (opcional)')}</legend>
        {FLAG_LABELS.map(f => (
          <label key={f.key} className="flex min-h-[44px] items-start gap-3 text-base">
            <input type="checkbox" checked={flags[f.key]} onChange={() => toggle(f.key)} className="mt-1 h-5 w-5 shrink-0 accent-primary" />
            <span>{t(f.label, f.es)}</span>
          </label>
        ))}
      </fieldset>
      <Submit>{t('Show my bleeding timeline', 'Ver mi cronología del sangrado')}</Submit>
    </ToolShell>
  );
}
