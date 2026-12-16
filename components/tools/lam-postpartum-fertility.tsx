'use client';
import { useState } from 'react';
import { parseDate } from '@/lib/tools/calculators';
import { BREASTFEEDING_COMPATIBLE, checkLam, MAX_BABY_MONTHS, type Feeding, type LamResult } from '@/lib/tools/logic/lam';
import { Answer, DateField, Notice, SelectField, Submit, ToolShell, fmtDate, useLang, useT } from './ui';

const CRIT_ES: Record<string, string> = {
  'under-6-months': 'Tu bebé tiene menos de 6 meses',
  'exclusive-feeding': 'Solo das leche materna, de día y de noche, sin intervalos largos y sin biberones de fórmula ni alimentos de forma regular',
  'no-period': 'Tu regla no ha vuelto (el sangrado de las primeras 8 semanas tras el parto no cuenta)',
};
const METHOD_ES: Record<string, string> = {
  'Condoms': 'Preservativos',
  'Progestogen-only pill': 'Píldora solo de progestágeno',
  'Contraceptive implant': 'Implante anticonceptivo',
  'Contraceptive injection': 'Inyección anticonceptiva',
  'Copper IUD or hormonal IUS (coil)': 'DIU de cobre o DIU hormonal (SIU)',
};

export default function LamPostpartumFertility() {
  const t = useT();
  const lang = useLang();
  const [birth, setBirth] = useState('');
  const [feeding, setFeeding] = useState<Feeding>('exclusive');
  const [period, setPeriod] = useState<'no' | 'yes'>('no');
  const [error, setError] = useState('');
  const [r, setR] = useState<LamResult | null>(null);

  function run() {
    setError(''); setR(null);
    const birthDate = parseDate(birth);
    if (!birthDate) return setError(t('Please enter your baby\'s date of birth.', 'Indica la fecha de nacimiento de tu bebé.'));
    const res = checkLam({ birthDate, feeding, periodReturned: period === 'yes', today: new Date() });
    if (!res.valid) return setError(res.ageDays < 0 ? t('That date is in the future.', 'Esa fecha es futura.') : t(`This tool is for the first ${MAX_BABY_MONTHS} months after birth.`, `Esta herramienta es para los primeros ${MAX_BABY_MONTHS} meses tras el parto.`));
    setR(res);
  }
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setR(null); };

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={r && (
        <div>
          <Answer>{r.lamApplies ? t('You meet all 3 LAM conditions.', 'Cumples las 3 condiciones del MELA.') : t('LAM does not apply to you right now.', 'El MELA no se aplica a tu caso ahora mismo.')}</Answer>
          <ul className="mt-3 space-y-2">
            {r.criteria.map(c => (
              <li key={c.id} className="flex gap-2"><span aria-hidden="true">{c.met ? '✓' : '✗'}</span><span><span className="sr-only">{c.met ? t('Met: ', 'Cumplida: ') : t('Not met: ', 'No cumplida: ')}</span>{lang === 'es' ? (CRIT_ES[c.id] ?? c.label) : c.label}</span></li>
            ))}
          </ul>
          <p className="mt-3">
            {t(`Your baby is ${r.ageWeeks} weeks old.`, `Tu bebé tiene ${r.ageWeeks} semanas.`)} {r.lamApplies
              ? t('With all three conditions met and perfect use, LAM is about 98% effective. It stops working as soon as any one changes.', 'Con las tres condiciones cumplidas y un uso perfecto, el MELA es eficaz en torno al 98 %. Deja de funcionar en cuanto cambia cualquiera de ellas.')
              : t('LAM is only about 98% effective when all three conditions are met, so you need another method if you want to avoid pregnancy.', 'El MELA solo es eficaz en torno al 98 % cuando se cumplen las tres condiciones, así que necesitas otro método si quieres evitar un embarazo.')}
          </p>
          <Notice tone="caution" title={t('Fertility can return before your first period', 'La fertilidad puede volver antes de tu primera regla')}>
            {r.daysToContraception > 0
              ? t(`Pregnancy is very unlikely before day 21 after birth (${fmtDate(r.contraceptionByDate)}). Plan contraception to be in place by then.`, `Un embarazo es muy poco probable antes del día 21 tras el parto (${fmtDate(r.contraceptionByDate, 'es')}). Planifica tener un método anticonceptivo listo para entonces.`)
              : t(`Ovulation can happen from about 3 weeks after birth, and from ${fmtDate(r.contraceptionByDate)} you can become pregnant before your first period.`, `La ovulación puede producirse desde las 3 semanas tras el parto aproximadamente, y desde el ${fmtDate(r.contraceptionByDate, 'es')} puedes quedar embarazada antes de tu primera regla.`)}
            {' '}{t('If you are not breastfeeding fully, the risk starts earlier and is higher.', 'Si no das el pecho de forma exclusiva, el riesgo empieza antes y es mayor.')}
          </Notice>
          <Notice title={t('Methods usually suitable while breastfeeding', 'Métodos que suelen ser adecuados durante la lactancia')}>
            <ul className="list-disc space-y-1 pl-5">{BREASTFEEDING_COMPATIBLE.map(m => <li key={m}>{lang === 'es' ? (METHOD_ES[m] ?? m) : m}</li>)}</ul>
            <p className="mt-2">{t('Pills containing oestrogen (the combined pill) are usually avoided while breastfeeding. Ask a clinician which method suits you.', 'Las píldoras con estrógenos (la píldora combinada) suelen evitarse durante la lactancia. Pregunta a un profesional qué método te conviene.')}</p>
          </Notice>
        </div>
      )}
    >
      <DateField label={t('Your baby\'s date of birth', 'Fecha de nacimiento de tu bebé')} value={birth} onChange={reset(setBirth)} />
      <SelectField label={t('How are you feeding?', '¿Cómo alimentas a tu bebé?')} value={feeding} onChange={reset(setFeeding)}
        options={[
          { value: 'exclusive', label: t('Breast milk only, day and night, with no long gaps', 'Solo leche materna, de día y de noche, sin intervalos largos') },
          { value: 'mostly', label: t('Mostly breastfeeding, with some formula or food', 'Sobre todo lactancia, con algo de fórmula o alimentos') },
          { value: 'no', label: t('Not breastfeeding', 'No doy el pecho') },
        ]} />
      <SelectField label={t('Have your periods returned?', '¿Ha vuelto tu regla?')} value={period} onChange={reset(setPeriod)}
        options={[{ value: 'no', label: t('No periods since birth', 'Sin regla desde el parto') }, { value: 'yes', label: t('Yes, I have had a period', 'Sí, he tenido la regla') }]}
        hint={t('Bleeding in the first 8 weeks after birth is normal and does not count as a period.', 'El sangrado de las primeras 8 semanas tras el parto es normal y no cuenta como regla.')} />
      <Submit>{t('Check LAM', 'Comprobar el MELA')}</Submit>
    </ToolShell>
  );
}
