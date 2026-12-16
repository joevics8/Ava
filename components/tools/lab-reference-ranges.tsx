'use client';
import { useState } from 'react';
import { TESTS, assessLab, type Category, type LabResult, type Pregnancy, type Sex, type TestId, type Unit } from '@/lib/tools/logic/lab-ranges';
import { Answer, NumberField, Notice, SelectField, Submit, ToolShell, useLang, useT } from './ui';

const TONE: Record<Category, 'info' | 'caution' | 'urgent'> = { normal: 'info', info: 'info', attention: 'caution', concern: 'caution', urgent: 'urgent' };

export default function LabReferenceRanges() {
  const t = useT();
  const lang = useLang();
  const dec = (x: string) => (lang === 'es' ? x.replace(/(\d)\.(\d)/g, '$1,$2') : x);
  const [test, setTest] = useState<TestId>('hb');
  const [unit, setUnit] = useState<Unit>('g/dL');
  const [value, setValue] = useState('');
  const [sex, setSex] = useState<Sex>('female');
  const [pregnancy, setPregnancy] = useState<Pregnancy>('no');
  const [error, setError] = useState('');
  const [r, setR] = useState<LabResult | null>(null);

  const current = TESTS.find(x => x.id === test)!;
  const usesSex = test === 'hb' || test === 'pcv';

  function pickTest(id: TestId) {
    setTest(id); setUnit(TESTS.find(x => x.id === id)!.units[0]); setR(null); setError('');
  }

  function run() {
    setError(''); setR(null);
    const n = Number(value.trim().replace(',', '.'));
    if (value.trim() === '' || !Number.isFinite(n)) return setError(t('Enter your result as a number.', 'Indica tu resultado como un número.'));
    const out = assessLab({ test, value: n, unit, sex, pregnancy: usesSex && sex === 'female' ? pregnancy : 'no', lang });
    if ('error' in out) return setError(out.error);
    setR(out);
  }

  return (
    <ToolShell
      onSubmit={run}
      error={error}
      result={r && (
        <div>
          <Answer>{r.headline}</Answer>
          <p className="mt-1 text-sm text-muted-ink">{dec(r.alsoShown)}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{r.details.map(d => <li key={d}>{d}</li>)}</ul>
          <Notice tone={TONE[r.category]} title={t('Range used', 'Rango utilizado')}>{dec(r.rangeText)}. {t('Reference ranges differ between laboratories, ages and methods. Use the range printed on your own report first.', 'Los rangos de referencia cambian según el laboratorio, la edad y el método. Usa primero el rango impreso en tu propio informe.')}</Notice>
          <Notice tone="caution" title={t('One result is not a diagnosis', 'Un resultado no es un diagnóstico')}>{t('Bring the result to a clinician, who will read it alongside your symptoms and other tests.', 'Lleva el resultado a un profesional, que lo interpretará junto con tus síntomas y otras pruebas.')}</Notice>
        </div>
      )}
    >
      <SelectField label={t('Which test?', '¿Qué prueba?')} value={test} onChange={pickTest} options={TESTS.map(x => ({ value: x.id, label: lang === 'es' ? x.labelEs : x.label }))} />
      <div className="grid grid-cols-2 items-end gap-4">
        <NumberField label={t('Your result', 'Tu resultado')} value={value} onChange={v => { setValue(v); setR(null); }} step={0.01} min={0} />
        <SelectField label={t('Unit', 'Unidad')} value={unit} onChange={v => { setUnit(v); setR(null); }} options={current.units.map(u => ({ value: u, label: u }))} />
      </div>
      {usesSex && (
        <SelectField label={t('Sex at birth', 'Sexo al nacer')} value={sex} onChange={v => { setSex(v); setR(null); if (v === 'male') setPregnancy('no'); }} options={[{ value: 'female', label: t('Female', 'Mujer') }, { value: 'male', label: t('Male', 'Hombre') }]} />
      )}
      {usesSex && sex === 'female' && (
        <SelectField label={t('Pregnant?', '¿Embarazada?')} value={pregnancy} onChange={v => { setPregnancy(v); setR(null); }} options={[
          { value: 'no', label: t('Not pregnant', 'No embarazada') },
          { value: 'first-third', label: t('Pregnant: first or third trimester', 'Embarazada: primer o tercer trimestre') },
          { value: 'second', label: t('Pregnant: second trimester', 'Embarazada: segundo trimestre') },
        ]} />
      )}
      <Submit>{t('Explain my result', 'Explicar mi resultado')}</Submit>
    </ToolShell>
  );
}
