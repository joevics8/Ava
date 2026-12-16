'use client';
import { useState } from 'react';
import { ABO_GROUPS, assessBlood, type Abo, type Rh } from '@/lib/tools/logic/blood-group';
import { Answer, Notice, SelectField, Submit, ToolShell, useT } from './ui';

export default function BloodGroupRhPregnancy() {
  const t = useT();
  const abo = ABO_GROUPS.map(g => ({ value: g, label: t(`Group ${g}`, `Grupo ${g}`) }));
  const rh = [{ value: '+' as Rh, label: t('Rh positive (+)', 'Rh positivo (+)') }, { value: '-' as Rh, label: t('Rh negative (-)', 'Rh negativo (-)') }];
  const [mA, setMA] = useState<Abo>('O'); const [mR, setMR] = useState<Rh>('-');
  const [fA, setFA] = useState<Abo>('A'); const [fR, setFR] = useState<Rh>('+');
  const [res, setRes] = useState<ReturnType<typeof assessBlood> | null>(null);
  const reset = () => setRes(null);

  return (
    <ToolShell
      onSubmit={() => setRes(assessBlood({ abo: mA, rh: mR }, { abo: fA, rh: fR }))}
      result={res && (
        <div>
          <Answer>{t('Possible baby blood groups: ', 'Grupos sanguíneos posibles del bebé: ')}{res.abo.flatMap(a => res.rh.map(r => `${a}${r}`)).join(', ')}</Answer>
          <p className="mt-2 text-sm text-muted-ink">{t('These are the groups that are possible, not percentages. Your exact odds depend on genes a blood group does not show.', 'Estos son los grupos posibles, no porcentajes. Las probabilidades exactas dependen de genes que el grupo sanguíneo no muestra.')}</p>
          {res.rhConcern === 'possible' && (
            <Notice tone="caution" title={t('Rh-negative mother, baby could be Rh positive', 'Madre Rh negativo, el bebé podría ser Rh positivo')}>
              {t('This can matter in pregnancy, mostly for later pregnancies. It is managed with a routine blood test and an anti-D injection given by your maternity team at set points. Tell your midwife or doctor your blood group at your first visit so they can plan it.', 'Esto puede tener importancia en el embarazo, sobre todo en embarazos posteriores. Se controla con un análisis de sangre de rutina y una inyección de anti-D que te pone tu equipo de maternidad en momentos concretos. Dile a tu matrona o médico tu grupo sanguíneo en la primera visita para que puedan planificarlo.')}
            </Notice>
          )}
          {res.rhConcern === 'none' && <Notice title={t('No Rh difference', 'Sin diferencia de Rh')}>{t('Both parents are Rh negative, so the baby will be Rh negative too. Rh incompatibility does not apply.', 'Ambos progenitores son Rh negativo, así que el bebé también será Rh negativo. La incompatibilidad Rh no se aplica.')}</Notice>}
          {res.rhConcern === 'not-applicable' && <Notice title={t('Rh is not a concern here', 'El Rh no es un problema aquí')}>{t('A mother who is Rh positive does not form antibodies against an Rh positive or negative baby.', 'Una madre Rh positivo no forma anticuerpos contra un bebé Rh positivo ni negativo.')}</Notice>}
          {res.aboNote && <Notice title={t('Group O mother', 'Madre de grupo O')}>{t('If the baby is group A, B or AB, mild newborn jaundice is slightly more likely. It is usually easy to treat.', 'Si el bebé es de grupo A, B o AB, es algo más probable que tenga una ictericia leve del recién nacido. Suele ser fácil de tratar.')}</Notice>}
        </div>
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label={t('Mother: ABO group', 'Madre: grupo ABO')} value={mA} onChange={v => { setMA(v); reset(); }} options={abo} />
        <SelectField label={t('Mother: Rh factor', 'Madre: factor Rh')} value={mR} onChange={v => { setMR(v); reset(); }} options={rh} />
        <SelectField label={t('Father: ABO group', 'Padre: grupo ABO')} value={fA} onChange={v => { setFA(v); reset(); }} options={abo} />
        <SelectField label={t('Father: Rh factor', 'Padre: factor Rh')} value={fR} onChange={v => { setFR(v); reset(); }} options={rh} />
      </div>
      <Submit>{t('Check blood groups', 'Comprobar grupos sanguíneos')}</Submit>
    </ToolShell>
  );
}
