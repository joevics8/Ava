'use client';
import { useState } from 'react';
import { assess, GENOTYPES, type Genotype } from '@/lib/tools/logic/genotype';
import { Answer, Notice, SelectField, Submit, ToolShell, useT } from './ui';

const LABEL: Record<Genotype, string> = { AA: 'AA', AS: 'AS (sickle cell trait)', AC: 'AC (HbC trait)', SS: 'SS (sickle cell disease)', SC: 'SC (HbSC disease)', CC: 'CC (HbC disease)' };
const NAME: Record<Genotype, string> = { AA: 'AA (no sickle or C gene)', AS: 'AS (carrier)', AC: 'AC (carrier)', SS: 'SS (sickle cell disease)', SC: 'SC (sickle cell disease)', CC: 'CC (HbC disease, usually mild)' };
const LABEL_ES: Record<Genotype, string> = { AA: 'AA', AS: 'AS (rasgo drepanocítico)', AC: 'AC (rasgo de hemoglobina C)', SS: 'SS (anemia falciforme)', SC: 'SC (enfermedad HbSC)', CC: 'CC (enfermedad de hemoglobina C)' };
const NAME_ES: Record<Genotype, string> = { AA: 'AA (sin gen falciforme ni C)', AS: 'AS (portador)', AC: 'AC (portador)', SS: 'SS (anemia falciforme)', SC: 'SC (enfermedad falciforme)', CC: 'CC (enfermedad de hemoglobina C, normalmente leve)' };

export default function GenotypeCompatibility() {
  const t = useT();
  const options = GENOTYPES.map(g => ({ value: g, label: t(LABEL[g], LABEL_ES[g]) }));
  const [a, setA] = useState<Genotype>('AS');
  const [b, setB] = useState<Genotype>('AS');
  const [result, setResult] = useState<ReturnType<typeof assess> | null>(null);

  return (
    <ToolShell
      onSubmit={() => setResult(assess(a, b))}
      result={result && (
        <div>
          <Answer>{result.sickleDisease > 0 ? t(`${result.sickleDisease}% chance of sickle cell disease in each child`, `${result.sickleDisease}% de probabilidad de anemia falciforme en cada hijo`) : result.hbcDisease > 0 ? t(`${result.hbcDisease}% chance of HbC disease in each child`, `${result.hbcDisease}% de probabilidad de enfermedad de hemoglobina C en cada hijo`) : t('No chance of sickle cell disease in a child', 'Ninguna probabilidad de anemia falciforme en un hijo')}</Answer>
          <ul className="mt-3 space-y-1">
            {GENOTYPES.filter(g => result.outcomes[g] > 0).map(g => (
              <li key={g}><span className="font-semibold">{result.outcomes[g]}%</span> <span className="text-muted-ink">{t('chance of ', 'de probabilidad de ')}{t(NAME[g], NAME_ES[g])}</span></li>
            ))}
          </ul>
          {result.level === 'disease-risk' && (
            <Notice tone="caution" title={t('Talk to a genetic counsellor or doctor', 'Habla con un asesor genético o con tu médico')}>
              {t('The percentages apply to every pregnancy separately: the same chance each time, regardless of earlier children. Counselling and prenatal testing can explain your options.', 'Los porcentajes se aplican a cada embarazo por separado: la misma probabilidad cada vez, sin importar los hijos anteriores. El asesoramiento genético y las pruebas prenatales pueden explicarte tus opciones.')}
            </Notice>
          )}
          {result.level === 'trait' && (
            <Notice title={t('Carriers are usually healthy', 'Los portadores suelen estar sanos')}>{t('A child with a trait (AS or AC) normally has no symptoms but can pass the gene on.', 'Un hijo con el rasgo (AS o AC) normalmente no tiene síntomas, pero puede transmitir el gen.')}</Notice>
          )}
        </div>
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label={t('Partner 1 genotype', 'Genotipo de la pareja 1')} value={a} onChange={v => { setA(v); setResult(null); }} options={options} />
        <SelectField label={t('Partner 2 genotype', 'Genotipo de la pareja 2')} value={b} onChange={v => { setB(v); setResult(null); }} options={options} />
      </div>
      <Submit>{t('Check compatibility', 'Comprobar compatibilidad')}</Submit>
    </ToolShell>
  );
}
