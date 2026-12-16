import type { Tool } from '../types';

export const tool: Tool = {
  id: 'cycle-day-calculator',
  category: 'cycle',
  related: ['period-calculator', 'ovulation-calculator', 'irregular-cycle-predictor'],
  text: {
    en: {
      slug: 'cycle-day-calculator',
      title: 'Cycle Day Calculator: What Day Am I On?',
      h1: 'Cycle Day Calculator',
      description: 'Find out what day of your cycle it is, which phase you are in, how many days until your next period and what to expect. Free and private.',
      intro: 'Enter the first day of your last period and your usual cycle length. You get today\'s cycle day, your phase (menstrual, follicular, ovulation or luteal), the days until your next period and what is common in that phase. Nothing you enter is saved.',
      faqs: [
        { q: 'How do I know what day of my cycle I am on?', a: 'Day 1 is the first day of full period bleeding. Count that day as 1 and add one for each day after it. If your period started on the 1st and today is the 10th, you are on cycle day 10. This calculator does the counting for you.' },
        { q: 'Does spotting count as day 1?', a: 'Usually not. Light spotting before your period starts is not counted. Day 1 is the first day of real flow that needs a pad, tampon or cup. If bleeding starts late in the evening, many people count the next day as day 1.' },
        { q: 'What are the four phases of the menstrual cycle?', a: 'They are the menstrual phase (your period), the follicular phase (the build-up to ovulation), ovulation (an egg is released) and the luteal phase (after ovulation, until the next period). The first day of your period starts the next menstrual phase.' },
        { q: 'What cycle day do I ovulate on?', a: 'Ovulation happens about 14 days before your next period, so in a 28-day cycle that is around day 14 or 15. In a 35-day cycle it is closer to day 22. It varies between people and between cycles, so treat the date as an estimate.' },
        { q: 'How long is a normal menstrual cycle?', a: 'The NHS describes regular cycles of 21 to 35 days as normal, with an average of about 28 days. Cycles can differ by a few days from month to month. Teenagers and women approaching menopause often have more variation.' },
        { q: 'Why does it say my period is late?', a: 'Your cycle day has passed the length you entered. A few days late is common after stress, illness, travel or changes in sleep or weight. If you could be pregnant, test from the first day of a missed period. If you are not pregnant and your period is more than a week late, or this keeps happening, speak to a clinician.' },
        { q: 'Can I use my cycle day to avoid pregnancy?', a: 'No. This tool estimates your phase from your usual cycle length, which is not accurate enough to prevent pregnancy. Sperm can survive for days and ovulation can shift. Use a reliable method of contraception if you want to avoid pregnancy.' },
      ],
      cta: 'Ava, the Telegram bot, can track your cycle day and tell you when your next period is due.',
      article: `## What this cycle day calculator does

Your cycle day tells you where you are between one period and the next. Day 1 is the first day of your period, and the count carries on until the day before your next period starts. Knowing the number helps you make sense of symptoms such as cramps, bloating, spots, tender breasts or changes in discharge and mood.

This calculator works out three things from your last period and your usual cycle length: the day of the cycle you are on, the phase you are in, and how many days remain until your next period. It also shows an estimated ovulation date and a short list of what is common in your current phase.

## How to use it

1. Enter the first day of your last period. Count the first day of full flow, not light spotting.
2. Enter your usual cycle length. This is the number of days from day 1 of one period to the day before the next. If you do not know, 28 is the average, but check your last few periods if you can.
3. Enter your usual period length, which is how many days you normally bleed.
4. Leave the date blank to find today's cycle day, or pick another date to look backwards or forwards.

If the date you check is more than a few days past your expected period, the tool tells you the period is late and suggests restarting the count when it arrives. Always enter the most recent period, because the count starts again with each new one.

## A worked example

Say your last period started on 1 March, your cycle is usually 30 days and your period lasts 5 days. On 12 March you are on cycle day 12, in the follicular phase. Your next period is expected on 31 March, and ovulation is estimated around cycle day 17, which is 17 March. If 31 March comes and goes, the tool shows how many days late you are and keeps you in the luteal phase until your period starts.

## How the calculation works

The cycle day is simple counting: the number of days since your last period began, plus one.

The phases are an estimate built on one widely used rule. Ovulation tends to happen about 14 days before your next period starts. The luteal phase, which runs from ovulation to your next period, is the steadiest part of the cycle. The first half is what changes most. That is why a longer cycle usually means a later ovulation, not a longer luteal phase.

From that rule the calculator splits your cycle like this:

- **Menstrual phase:** from day 1 for as many days as your period lasts.
- **Follicular phase:** from the end of your period until just before ovulation. It technically starts on day 1, but is shown after the bleed.
- **Ovulation phase:** the day before, the day of and the day after estimated ovulation.
- **Luteal phase:** from after ovulation until your next period.

In a 28-day cycle with a 5-day period, that is days 1 to 5 menstrual, 6 to 13 follicular, 14 to 16 ovulation and 17 to 28 luteal. Ovulation lands on day 15, matching the site's ovulation calculator. Some sources say day 14, which is within the margin of error.

## What happens in each phase

**Menstrual phase.** The womb lining sheds as a period. Hormone levels are at their lowest, so cramps, tiredness and a low mood are common. Heat, gentle movement, rest and simple pain relief help many people.

**Follicular phase.** Oestrogen rises as an egg follicle grows in the ovary. Many people feel their energy and mood improve. Discharge changes from dry or sticky to creamier and then clearer.

**Ovulation.** An egg is released and this is your most fertile time. You may notice clear, stretchy discharge, a higher sex drive, mild one-sided twinges or a little spotting. Ovulation happens once, and the egg lives for about a day, but sperm can survive for several days, so the fertile window is longer than the day itself.

**Luteal phase.** Progesterone rises, then falls if you are not pregnant. In the last week or so, premenstrual symptoms such as bloating, tender breasts, cravings, poor sleep and irritability are common. Your period usually starts 10 to 16 days after ovulation.

## A note on cycle syncing

You may see advice to eat, exercise or work differently in each phase. Hormones do change through the month, and some people feel better matching their activity to their energy. But good evidence that phase-based diets or workouts improve health is limited. Treat these ideas as optional and personal, not rules.

## How accurate is it?

The day count is exact if you enter the right date. The phase and ovulation dates are estimates. They assume your cycle is as regular as the number you entered, and that you ovulate 14 days before your next period. Real cycles move.

- Stress, illness, travel, shift work, breastfeeding, a recent pregnancy or stopping hormonal contraception can shift ovulation by days or weeks.
- If your cycle length varies by more than a few days, expect the phase boundaries to be less precise. The irregular cycle predictor can give a wider range.
- If you use hormonal contraception, you do not ovulate in the usual way, so the phases do not apply.

This tool cannot confirm that you ovulated. Ovulation tests, cervical mucus changes and a rise in waking temperature can give more evidence, and a progesterone blood test can confirm it.

## What counts as a normal cycle

The NHS describes regular cycles of 21 to 35 days as normal, with an average near 28 days. Periods commonly last 3 to 7 days. It is normal for the length to vary by a few days from cycle to cycle. In the first few years after periods start, and in the years before menopause, cycles are often less predictable.

## When to see a doctor

Speak to a doctor, nurse or pharmacist if you notice any of these:

- Periods that come less than 21 days or more than 35 days apart, most of the time.
- No period for three months or more, and you are not pregnant.
- Bleeding for more than 7 days, or very heavy bleeding that soaks through a pad or tampon every hour or two.
- Bleeding between periods or after sex.
- Severe pain that stops you doing normal things or does not settle with usual pain relief.
- A period that is late when you could be pregnant. Do a pregnancy test first.
- Not having started periods by age 16.

Seek urgent care for sudden severe pelvic pain, fainting, or heavy bleeding with dizziness, especially if you might be pregnant.

## Wherever you live

Pregnancy tests and basic pain relief are available at most pharmacies, and many clinics offer free or low-cost cycle and fertility advice. If you cannot get to a clinic easily, keep a simple note of the first day of each period in your phone or a diary. A few months of dates make this calculator far more accurate, and give a doctor useful information if you ever need to ask about your cycle.

Iron-rich food such as beans, green leafy vegetables, liver and fish can help if your periods are heavy. If you feel very tired or breathless, ask about a blood test for anaemia.`,
    },
    es: {
      slug: 'calculadora-del-ciclo-menstrual',
      title: 'Calculadora del Ciclo Menstrual: ¿Qué Día Es?',
      h1: 'Calculadora del ciclo menstrual',
      description: 'Calcula en qué día del ciclo estás, en qué fase te encuentras, cuántos días faltan para tu próxima regla y qué es habitual en cada fase. Gratis y privado.',
      intro: 'Indica el primer día de tu última regla y la duración habitual de tu ciclo. Obtendrás tu día del ciclo, la fase (menstrual, folicular, ovulación o lútea), los días que faltan para la próxima regla y lo que suele ser habitual en esa fase. Nada de lo que escribes se guarda.',
      faqs: [
        { q: '¿Cómo sé en qué día del ciclo estoy?', a: 'El día 1 es el primer día de sangrado completo de tu regla. Cuenta ese día como 1 y suma uno por cada día siguiente. Si tu regla empezó el día 1 del mes y hoy es el 10, estás en el día 10 del ciclo. La calculadora hace esa cuenta por ti.' },
        { q: '¿El manchado cuenta como día 1?', a: 'Normalmente no. El manchado leve previo a la regla no se cuenta. El día 1 es el primer día de flujo real que necesita compresa, tampón o copa. Si el sangrado empieza muy tarde por la noche, mucha gente cuenta el día siguiente como día 1.' },
        { q: '¿Cuáles son las fases del ciclo menstrual?', a: 'Son la fase menstrual (la regla), la fase folicular (la preparación para la ovulación), la ovulación (se libera un óvulo) y la fase lútea (desde la ovulación hasta la siguiente regla). El primer día de la regla inicia la siguiente fase menstrual.' },
        { q: '¿En qué día del ciclo ovulo?', a: 'La ovulación ocurre unos 14 días antes de la siguiente regla, así que en un ciclo de 28 días cae hacia el día 14 o 15. En un ciclo de 35 días queda más cerca del día 22. Varía entre personas y entre ciclos, por lo que la fecha es solo una estimación.' },
        { q: '¿Cuánto dura un ciclo menstrual normal?', a: 'Se consideran regulares los ciclos de 21 a 35 días, con un promedio de unos 28. La duración puede cambiar unos días de un mes a otro. En la adolescencia y en los años previos a la menopausia suele haber más variación.' },
        { q: '¿Por qué dice que mi regla está retrasada?', a: 'Porque tu día del ciclo ya supera la duración que indicaste. Unos días de retraso son frecuentes tras el estrés, una enfermedad, un viaje o cambios en el sueño o el peso. Si podrías estar embarazada, hazte una prueba desde el primer día de retraso. Si no lo estás y el retraso supera una semana, o se repite, consulta con un profesional sanitario.' },
        { q: '¿Puedo usar el día del ciclo para evitar un embarazo?', a: 'No. Esta herramienta estima tu fase a partir de la duración habitual de tu ciclo, algo que no es lo bastante preciso para prevenir un embarazo. Los espermatozoides sobreviven días y la ovulación puede moverse. Si quieres evitar un embarazo, usa un método anticonceptivo fiable.' },
      ],
      cta: 'Ava, el bot de Telegram, puede llevar la cuenta de tu día del ciclo y avisarte de cuándo te toca la próxima regla.',
      article: `## Qué hace esta calculadora del ciclo menstrual

Saber en qué día del ciclo estás te ayuda a entender lo que notas en el cuerpo: cólicos, hinchazón, granitos, pechos sensibles, cambios en el flujo o en el ánimo. El día 1 es el primer día de tu regla, y la cuenta sigue hasta el día anterior a que empiece la siguiente.

Si te preguntas "en qué día del ciclo estoy", esta calculadora del ciclo menstrual lo resuelve con tres datos: el primer día de tu última regla, la duración habitual de tu ciclo y cuántos días suele durar tu sangrado. Con eso te muestra el día del ciclo, la fase en la que te encuentras, los días que faltan para la próxima regla, una fecha estimada de ovulación y una lista breve de lo que suele ser habitual en esa fase.

## Cómo usarla

1. Indica el primer día de tu última regla. Cuenta el primer día de sangrado completo, no el manchado leve previo.
2. Indica la duración habitual de tu ciclo: los días desde el día 1 de una regla hasta el día anterior a la siguiente. Si no la conoces, 28 es el promedio, pero conviene mirar tus últimas reglas.
3. Indica cuántos días suele durar tu regla.
4. Deja la fecha en blanco para saber el día del ciclo de hoy, o elige otra fecha.

Introduce siempre la regla más reciente, porque la cuenta vuelve a empezar con cada nueva. Si ya pasó el día previsto, la herramienta te avisa del retraso.

## Un ejemplo con números

Imagina que tu última regla empezó el 1 de marzo, que tus ciclos duran 30 días y que sangras 5 días.

- El 12 de marzo estás en el día 12 del ciclo: del 1 al 12 hay 11 días de diferencia, más 1.
- La ovulación se estima 14 días antes de la siguiente regla. La próxima regla se espera el 31 de marzo (1 de marzo más 30 días), así que la ovulación cae en el día 17 del ciclo, es decir, el 17 de marzo.
- Las fases quedan así: menstrual del día 1 al 5, folicular del 6 al 15, ovulación del 16 al 18 y lútea del 19 al 30. El día 12 estás en la fase folicular.
- Si el 31 de marzo pasa y no te baja, la herramienta cuenta los días de retraso y te mantiene en la fase lútea hasta que empiece el sangrado.

## Cómo se hace el cálculo

El día del ciclo es una cuenta sencilla: los días transcurridos desde que empezó tu última regla, más uno.

Las fases son una estimación basada en una regla muy usada: la ovulación suele ocurrir unos 14 días antes de la siguiente regla. La fase lútea, que va de la ovulación a la regla, es la parte más estable del ciclo; lo que más cambia es la primera mitad. Por eso un ciclo largo suele significar una ovulación más tardía, y no una fase lútea más larga.

A partir de esa regla, la calculadora reparte tu ciclo así:

- **Fase menstrual:** desde el día 1, durante los días que dura tu regla.
- **Fase folicular:** desde que termina la regla hasta justo antes de la ovulación. En sentido estricto empieza el día 1, pero aquí se muestra después del sangrado.
- **Fase de ovulación:** el día anterior, el día de la ovulación estimada y el día posterior.
- **Fase lútea:** desde después de la ovulación hasta la siguiente regla.

En un ciclo de 28 días con una regla de 5 días resulta: menstrual del 1 al 5, folicular del 6 al 13, ovulación del 14 al 16 y lútea del 17 al 28, con la ovulación estimada el día 15.

## Qué ocurre en cada fase del ciclo menstrual

Este es el resumen de las fases del ciclo menstrual.

**Fase menstrual.** El endometrio, el revestimiento del útero, se desprende en forma de regla. Los estrógenos y la progesterona están en su nivel más bajo, por lo que son frecuentes el cansancio, los cólicos y el ánimo bajo. El calor local, el movimiento suave y el descanso ayudan a muchas personas.

**Fase folicular.** Los estrógenos suben mientras crece un folículo en el ovario. Mucha gente nota más energía y mejor ánimo. El flujo pasa de seco o pegajoso a más cremoso y después a más transparente.

**Ovulación.** Se libera un óvulo y es tu momento de mayor fertilidad. Puedes notar flujo transparente y elástico, más deseo sexual, molestias leves en un lado del bajo vientre o un poco de manchado. El óvulo vive aproximadamente un día, pero los espermatozoides pueden sobrevivir varios días, así que la ventana fértil es más larga que el día de la ovulación.

**Fase lútea.** La progesterona sube y, si no hay embarazo, vuelve a bajar. En la última semana son frecuentes los síntomas premenstruales: hinchazón, pechos sensibles, antojos, sueño de peor calidad e irritabilidad. La regla suele llegar de 10 a 16 días después de la ovulación.

## Qué es un ciclo normal

Se consideran regulares los ciclos de 21 a 35 días, con un promedio cercano a 28. La regla suele durar de 3 a 7 días. Es normal que la duración varíe unos días de un mes a otro. En los primeros años tras la primera regla y en los años previos a la menopausia, los ciclos suelen ser menos predecibles.

## Errores y mitos frecuentes

- **Contar el manchado como día 1.** El día 1 es el primer día de flujo real que necesita compresa, tampón o copa. Si el sangrado empieza ya tarde por la noche, mucha gente cuenta el día siguiente como día 1.
- **Pensar que la ovulación es siempre el día 14.** Ocurre unos 14 días antes de la siguiente regla, así que en un ciclo de 35 días queda cerca del día 22.
- **Usar el día del ciclo como método anticonceptivo.** No es lo bastante fiable para evitar un embarazo: la ovulación puede adelantarse o retrasarse y los espermatozoides sobreviven días.
- **Creer que un retraso de unos días siempre significa algo grave.** El estrés, una enfermedad, un viaje o cambios en el sueño o el peso pueden retrasar la regla.

## Qué precisión tiene

El conteo de días es exacto si introduces bien la fecha. Las fases y la fecha de ovulación son estimaciones: suponen que tu ciclo es tan regular como el número que escribiste y que ovulas 14 días antes de la regla.

- El estrés, las enfermedades, los viajes, el trabajo por turnos, la lactancia, un embarazo reciente o dejar un anticonceptivo hormonal pueden mover la ovulación días o semanas.
- Si la duración de tu ciclo varía más de unos pocos días, los límites de cada fase serán menos precisos.
- Si usas anticoncepción hormonal, no ovulas de la forma habitual, por lo que las fases no se aplican.

La herramienta no puede confirmar que hayas ovulado. Los test de ovulación o la temperatura basal pueden aportar más pistas.

## Cuándo consultar con un profesional

Habla con tu médico, tu matrona, tu ginecólogo o tu farmacéutico si notas alguna de estas situaciones:

- Reglas que, casi siempre, llegan con menos de 21 días o con más de 35 días de separación.
- Ausencia de regla durante tres meses o más sin estar embarazada.
- Sangrado de más de 7 días, o tan abundante que empapa una compresa o un tampón cada una o dos horas.
- Sangrado entre reglas o tras las relaciones sexuales.
- Dolor intenso que te impide hacer tu vida normal o que no mejora con los analgésicos habituales.
- Retraso de la regla cuando podrías estar embarazada: hazte primero una prueba de embarazo.
- No haber tenido la primera regla a los 16 años.

Busca atención urgente si aparece dolor pélvico intenso y repentino, desmayo, o sangrado abundante con mareo, sobre todo si podrías estar embarazada.

## Límites de la herramienta

Esta calculadora ofrece información general basada en promedios. No diagnostica, no confirma una ovulación ni un embarazo, no sustituye una consulta y no sirve para evitar embarazos. Si llevas un registro de las fechas de tus últimas reglas, los cálculos serán más ajustados y, además, tendrás datos útiles para cualquier consulta médica.

Un consejo práctico: apunta en el móvil el primer día de cada regla. Con tres o cuatro meses de fechas calcularás tu duración real de ciclo en lugar de suponer 28 días.

## Privacidad

Las fechas y los datos que escribes se quedan en tu navegador mientras usas la página. No se guardan, no se envían a ningún servidor y no forman parte de la dirección web. Cuando cierras la página, desaparecen.`,
    },
  },
};
