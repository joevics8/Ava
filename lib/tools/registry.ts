import { ENABLED_LANGS, Lang, toolPath } from '@/lib/site';

// One entry per tool. Copy lives here (data), pages are generic — adding a
// tool or a language is a data change, not a new page file. Translations must
// be written natively per language (not machine-pasted) before the language is
// added to ENABLED_LANGS.

export type { ToolId, ToolText, Tool } from './types';
import type { ToolId, ToolText, Tool } from './types';
import { NEW_TOOLS } from './defs';

/* (types live in ./types so tool definitions in ./defs can import them without a cycle) */
export const TOOLS: Tool[] = [
  {
    id: 'period-calculator',
    related: ['ovulation-calculator', 'due-date-calculator'],
    text: {
      en: {
        slug: 'period-calculator',
        title: 'Period Calculator: Predict Your Next 3 Periods',
        h1: 'Period Calculator',
        description: 'Enter your last period date and cycle length to see when your next 3 periods are likely to start. Free, private, no sign-up.',
        intro: 'Add the first day of your last period and your usual cycle length. You get your next three expected periods, each with a normal window of two days either side.',
        article: `## How the period calculator works

This calculator predicts when your next three periods are likely to start. You enter the first day of your last period and the usual length of your cycle. It adds the cycle length to that first day to find your next expected start date, then repeats the same step twice more for the following two periods. It also shows a window of two days either side of each date, because real cycles rarely run to the exact day.

Everything is worked out in your browser. The dates you type are not saved, not sent to a server and not placed in the web address.

## What counts as a cycle and a period

Your menstrual cycle is counted from the first day of one period to the day before the next period starts. Day one is the first day of real bleeding, not light spotting beforehand. If you spot on Monday and the flow begins on Tuesday, Tuesday is day one.

The period itself is the days of bleeding. For most people it lasts between two and seven days. The cycle is longer than the period because it also includes the time before ovulation and the time after it, when the body prepares for a possible pregnancy and then lets go of the lining if there is none.

## Normal cycle length

The cycle length people quote most often is 28 days, but that is an average, not a rule. Most adult cycles fall somewhere between 21 and 35 days. In the first few years after periods begin, longer cycles of up to about 45 days are common while the body settles into a pattern. Cycles also tend to shift again in the years before menopause.

It is normal for your own cycle to vary by a few days from month to month. A person with a 29-day average might have cycles of 27, 30 and 28 days in a row. This natural drift is why the calculator shows a window and not a single promise.

## How to find your own cycle length

The most useful number is your personal average, not the textbook figure. Here is a simple way to find it:

1. Write down the first day of your period for the last three to six months.
2. Count the days from each first day to the next first day.
3. Add the counts together and divide by the number of cycles.

If your cycles are 27, 30 and 29 days, the total is 86, and 86 divided by 3 is about 29. Use 29 in the calculator. Apps and paper calendars both work, as long as you record the first day each time.

If your cycles vary by more than about seven days, a single average is less reliable. In that case, run the calculator twice, once with your shortest cycle and once with your longest, to see the range your next period is likely to fall in.

## A worked example

Suppose your last period began on the 3rd of the month and your cycle is 28 days. The next period is expected 28 days later, on the 31st of that month, with a window from two days before to two days after. The period after that is expected another 28 days on. If your cycle is 32 days instead, the same start date points to a date four days later, and every following date moves with it. A few days of difference in cycle length shifts every later date, which is why an accurate cycle length matters more than anything else you enter.

## Why a period can come early or late

A period that arrives a few days off your prediction is usually nothing to worry about. Common reasons include:

- Stress, a big life change or poor sleep.
- Illness, especially one with a fever.
- Travel, time zone changes or shift work.
- Large changes in weight or a sudden jump in exercise.
- Starting, changing or stopping hormonal contraception.
- Breastfeeding, and the months after having a baby.
- Medical conditions such as polycystic ovary syndrome or thyroid problems.
- The years leading up to menopause.

Ovulation is the part of the cycle that changes most. If ovulation happens later than usual, the whole cycle runs longer, because the time between ovulation and the next period stays fairly steady, at roughly two weeks.

## If your period is late

A late period is worth a pregnancy test if there is any chance you could be pregnant. A home test is reliable from the first day of a missed period. If it is negative and your period still has not come, wait three to seven days and test again, since testing too early can miss a pregnancy. A positive result should be followed up with a doctor or midwife.

If you are not pregnant and your period is late, look at the list above for an obvious cause. One late period is rarely a concern. Missing several periods in a row, when pregnancy has been ruled out, is a reason to see a clinician.

## Using the dates for planning

Many people use period predictions for practical things: packing supplies for a trip, planning around a holiday or exam, timing a medical appointment or knowing when to expect mood and energy changes. The window is more useful than the single date. If a trip falls inside the window, carry supplies as if the period could start any day.

The same dates can help you notice patterns. Some people see headaches, breast tenderness, cramps or low mood in a regular spot in their cycle. A short note each day, kept for a few months, often shows a pattern that is hard to see in the moment.

## What this tool cannot do

This is a calendar estimate. It does not measure your hormones and it cannot tell you whether you are ovulating. It should not be used to prevent pregnancy. Sperm can survive for several days, and ovulation can move, so counting days is not a reliable method of contraception. If avoiding pregnancy matters to you, talk to a clinician or pharmacist about a method that suits you.

## When to talk to a doctor

Seek medical advice if:

- Your periods have stopped for three months or more and you are not pregnant.
- Your cycles are regularly shorter than 21 days or longer than 35 days.
- Bleeding lasts longer than seven days, or you soak through a pad or tampon every hour or two for several hours.
- You have severe pain that stops you from doing normal things.
- You bleed between periods or after sex.
- You have any bleeding after menopause.
- Your periods have not started by about age 15.

Go to emergency care for very heavy bleeding with dizziness or fainting, or for sudden severe pain on one side of the lower belly, especially if you might be pregnant.

## Keeping a better record

The more accurate your records, the better your predictions. Record the first day of each period, how heavy the flow was and any symptoms. Note anything unusual, such as illness, travel or a change in medication, because it can explain a shifted cycle. After three to six cycles you will know your own pattern far better than any average can tell you.

If you want reminders instead of doing the counting yourself, Ava on Telegram can learn your real cycle from the dates you share and message you before your period is due. The calculator here stays free and private either way.`,
        faqs: [
          { q: 'How is the next period date calculated?', a: 'We add your cycle length to the first day of your last period. The window is two days either side because cycles naturally vary by a few days.' },
          { q: 'What counts as a normal cycle length?', a: 'Most adult cycles fall between 21 and 35 days. A cycle that varies by a few days from month to month is common.' },
          { q: 'Is my data stored?', a: 'No. The calculation happens in your browser. Nothing you enter is saved or sent anywhere.' },
          { q: 'When is a period considered late?', a: 'Usually when it is more than a couple of days past your most likely date. Stress, illness, travel and sleep can all shift it. If you could be pregnant, a test is reliable from the first day of a missed period.' },
        ],
        cta: 'Want Ava to learn your real cycle and remind you before it starts?',
      },
      es: {
        slug: 'calculadora-de-periodo',
        title: 'Calculadora de Periodo: Predice tus Próximas 3 Reglas',
        h1: 'Calculadora de Periodo',
        description: 'Introduce la fecha de tu última regla y la duración de tu ciclo para ver cuándo vendrán tus próximas 3 reglas. Gratis, privada y sin registro.',
        intro: 'Indica el primer día de tu última regla y la duración habitual de tu ciclo. Verás tus próximas tres reglas previstas, cada una con una ventana normal de dos días antes y después.',
        article: `## Cómo funciona la calculadora de periodo

Esta calculadora de periodo te dice cuándo es probable que vengan tus próximas tres reglas. Solo necesitas dos datos: el primer día de tu última regla y la duración habitual de tu ciclo. La herramienta suma la duración del ciclo a ese primer día para obtener la fecha esperada de tu próxima regla, y repite el mismo paso dos veces más para las dos siguientes. Junto a cada fecha verás una ventana de dos días antes y dos días después, porque los ciclos reales casi nunca se cumplen al día exacto.

Todo el cálculo se hace en tu navegador. Las fechas que escribes no se guardan, no se envían a ningún servidor y no aparecen en la dirección de la página.

## Qué es un ciclo y qué es la regla

El ciclo menstrual se cuenta desde el primer día de una regla hasta el día anterior al comienzo de la siguiente. El día uno es el primer día de sangrado real, no el de un manchado leve previo. Si manchas el lunes y el flujo empieza de verdad el martes, el martes es el día uno.

La regla, también llamada menstruación, periodo o "la bajada", son los días de sangrado. En la mayoría de las personas dura entre dos y siete días. El ciclo es más largo que la regla porque incluye la fase previa a la ovulación y la posterior, durante las cuales el cuerpo prepara el útero para un posible embarazo y, si este no llega, elimina el revestimiento.

## Duración normal del ciclo

Se suele decir que el ciclo dura 28 días, pero es un promedio y no una norma. La mayoría de los ciclos de las personas adultas duran entre 21 y 35 días. En los primeros años después de la primera regla son frecuentes ciclos más largos, de hasta unos 45 días, mientras el cuerpo encuentra su ritmo. Años antes de la menopausia el patrón también suele cambiar de nuevo.

Es normal que tu propio ciclo varíe unos días de un mes a otro. Una persona con un promedio de 29 días puede tener ciclos de 27, 30 y 28 días seguidos. Por eso la calculadora muestra una ventana y no una promesa de fecha única.

## Ejemplo práctico

Imagina que tu última regla empezó el 1 de marzo y tu ciclo habitual es de 28 días. La calculadora suma 28 días y marca el 29 de marzo como fecha esperada de la próxima regla, con una ventana normal del 27 al 31 de marzo. Las dos siguientes caen alrededor del 26 de abril y del 24 de mayo.

Si tu ciclo fuera de 32 días, la primera fecha pasaría al 2 de abril, y las siguientes se desplazarían igual. Un cambio de pocos días en la duración del ciclo mueve todas las fechas posteriores, y por eso conviene que el dato de partida sea realista. Si no estás segura, mira las duraciones de tus últimos tres o cuatro ciclos y usa el promedio.

## Cómo averiguar la duración de tu ciclo

Anota el primer día de sangrado de varias reglas seguidas, ya sea en un calendario de papel, en las notas del móvil o con una aplicación. Después resta las fechas: los días que pasan entre el inicio de una regla y el inicio de la siguiente son la duración de ese ciclo. Con tres o cuatro ciclos ya tienes una idea fiable de tu promedio, y con seis o más tienes además una idea de cuánto varías.

Si aún no has llevado ese registro, prueba con 28 días como punto de partida y ajusta después con datos reales. La calculadora te dará una fecha aproximada, y tus propios registros la irán afinando.

## Por qué la regla se adelanta o se retrasa

Una regla que llega unos días antes o después de lo previsto suele tener una causa corriente. Estas son las más habituales:

- Estrés intenso o cambios importantes en la rutina.
- Dormir poco, cambiar de turno o viajar entre zonas horarias.
- Cambios de peso rápidos o un aumento fuerte del ejercicio.
- Enfermedades, fiebre o algunos medicamentos.
- Empezar o dejar un método anticonceptivo hormonal.
- Embarazo, posparto y lactancia.
- Los años previos a la menopausia.

Ninguno de estos factores se puede conocer de antemano, y la calculadora no los incluye. Por eso conviene ver sus fechas como una guía para planificar y no como un dato médico.

## Ciclos irregulares

Si la duración de tu ciclo cambia mucho, por ejemplo de 24 a 40 días, la calculadora de periodo te dará una fecha menos fiable, porque se apoya en un único número. En ese caso es mejor anotar varios ciclos y trabajar con un rango. Un ciclo irregular puede deberse a la edad, al estrés, a ciertas condiciones hormonales o a otros motivos, y a veces es simplemente tu patrón normal. Si te preocupa, o si los cambios son nuevos para ti, coméntalo con un profesional sanitario.

## Cómo registrar tu ciclo

Un buen registro es la mejor herramienta de predicción. Además del primer día de cada regla, puedes anotar cuántos días dura el sangrado, si el flujo es ligero, moderado o abundante, y cualquier síntoma que se repita: dolor, hinchazón, cambios de ánimo, dolor de cabeza o manchado entre reglas. Con el tiempo verás patrones y podrás explicar tu ciclo con precisión si acudes a una consulta.

## Errores y mitos frecuentes

- Pensar que todos los ciclos duran 28 días. Es un promedio, y tu ciclo puede ser más corto o más largo y aun así ser normal.
- Contar desde el último día de sangrado. El ciclo se cuenta desde el primer día.
- Contar un manchado leve como día uno. Cuenta el primer día de sangrado real.
- Creer que una regla puntual retrasada significa embarazo o una enfermedad. Muchas veces es una variación normal.
- Usar la fecha de la calculadora para decidir cuándo es seguro mantener relaciones sin protección. Un calendario no evita el embarazo ni las infecciones de transmisión sexual.

## Si tu regla se retrasa

Un par de días de diferencia entra dentro de lo normal. Si pasan más de una o dos semanas de tu fecha más probable y podrías estar embarazada, una prueba de embarazo casera es fiable desde el primer día de retraso. Si sale negativa y la regla no llega, repítela pasados tres a siete días. Si los retrasos se repiten, o si dejas de tener la regla durante varios meses sin estar embarazada, consulta con tu médica o médico.

## Cuándo consultar con un profesional

Pide cita si ocurre alguna de estas situaciones:

- Tu regla dura más de siete días o te obliga a cambiar la protección cada hora durante varias horas.
- Tus ciclos son más cortos de 21 días o más largos de 35 de forma repetida.
- Pasan tres meses sin regla y no estás embarazada.
- Sientes un dolor tan fuerte que no te deja hacer tu vida normal.
- Sangras entre reglas o después de mantener relaciones con frecuencia.
- Has pasado la menopausia y vuelves a sangrar.

Busca atención urgente si el sangrado es muy abundante, si te mareas o desmayas, o si tienes dolor intenso en el abdomen junto con un posible embarazo.

## Límites de esta herramienta

La calculadora de periodo es una estimación basada en el calendario. No mide tus hormonas, no confirma la ovulación y no puede saber si un mes concreto será distinto. No sirve para diagnosticar ninguna condición ni como método anticonceptivo. Es información general de bienestar y no sustituye la valoración de un profesional sanitario.

## Tu privacidad

Los datos que introduces se quedan en tu dispositivo mientras usas la herramienta. No pedimos tu nombre ni tu correo para hacer el cálculo, y no se colocan en la dirección de la página, de modo que no quedan en el historial compartido ni en los registros. Si quieres que alguien te avise antes de que empiece tu regla, puedes pedírselo a Ava en Telegram.`,
        faqs: [
          { q: '¿Cómo se calcula la fecha de la próxima regla?', a: 'Sumamos la duración de tu ciclo al primer día de tu última regla. La ventana es de dos días antes y después porque los ciclos varían de forma natural.' },
          { q: '¿Qué duración de ciclo es normal?', a: 'La mayoría de los ciclos adultos duran entre 21 y 35 días. Es habitual que varíe unos días de un mes a otro.' },
          { q: '¿Se guardan mis datos?', a: 'No. El cálculo se hace en tu navegador. Nada de lo que escribes se guarda ni se envía.' },
          { q: '¿Cuándo se considera que la regla se retrasa?', a: 'Normalmente cuando pasan más de un par de días de tu fecha más probable. El estrés, la enfermedad, los viajes o el sueño pueden desplazarla. Si podrías estar embarazada, una prueba es fiable desde el primer día de retraso.' },
        ],
        cta: '¿Quieres que Ava aprenda tu ciclo real y te avise antes de que empiece?',
      },
    },
  },
  {
    id: 'ovulation-calculator',
    related: ['period-calculator', 'due-date-calculator'],
    text: {
      en: {
        slug: 'ovulation-calculator',
        title: 'Ovulation Calculator: Find Your Fertile Window',
        h1: 'Ovulation Calculator',
        description: 'Estimate your ovulation day and 7-day fertile window from your last period and cycle length. Free, private and based on standard medical guidance.',
        intro: 'Ovulation usually happens about 14 days before your next period. Your fertile window is the five days before ovulation, ovulation day, and the day after.',
        article: `## How the ovulation calculator works

This calculator estimates the day you are most likely to ovulate and your fertile window for the cycle. You enter the first day of your last period and the usual length of your cycle. It finds your next expected period, counts back 14 days to estimate ovulation, and then marks the days around it when pregnancy is most likely.

The calculation runs in your browser. Nothing you enter is saved or sent anywhere.

## What ovulation is

Ovulation is the moment an ovary releases a mature egg. The egg travels into the fallopian tube, where it can be fertilised by sperm for roughly 12 to 24 hours. If it is not fertilised, it breaks down and the womb lining is shed about two weeks later as a period.

Ovulation happens once per cycle in most cycles. Some cycles have no ovulation at all, which is more common when cycles are very irregular, after childbirth, while breastfeeding and in the years before menopause.

## The fertile window

Pregnancy is possible on more days than the day of ovulation itself. Sperm can survive in the body for up to five days, while the egg survives for about a day. So the fertile window is the five days before ovulation, ovulation day and the day after. The calculator shows this as a seven-day window.

The days just before ovulation, and ovulation day itself, are the most fertile. The last days of the window carry a much lower chance, because the egg is close to the end of its life.

## Why the calculator counts back 14 days

The time between ovulation and the next period, called the luteal phase, is fairly steady for most people, at around 12 to 16 days and often close to 14. The time before ovulation is the part that varies. So ovulation is found by counting backwards from the next period, not forwards from the last one.

That is why a longer or shorter cycle moves the date. A person with a 35-day cycle does not ovulate on day 14. Their ovulation comes much later, because the extra days are added before it, not after.

## Worked examples

- **28-day cycle:** the next period is due 28 days after your last one began. Counting back 14 days puts ovulation on day 15, with day one as the first day of your last period. The fertile window runs from about day 10 to day 16.
- **35-day cycle:** ovulation is estimated 14 days before the next period, which puts it around day 22. The fertile window is roughly day 17 to day 23.
- **24-day cycle:** ovulation is estimated around day 11, and the fertile window starts as early as day 6. For people who bleed for six or seven days, the window can begin before the period has even finished.

If your cycle varies a lot, try the calculator with your shortest and longest cycle. The overlap of the two windows shows the days that are fertile in almost any case.

## How accurate is it

A calendar estimate is a good starting point, not a measurement. Stress, illness, travel and changes in sleep can all delay ovulation within a cycle, and the calculator cannot see that. It works best when your cycles are regular and you know your average length. It works poorly when cycles are irregular, after stopping hormonal contraception, after a pregnancy or in the years before menopause.

## Signs that ovulation is close

You can combine the calculator with your body's signals to narrow the dates:

- **Cervical mucus:** it often becomes clear, slippery and stretchy, like raw egg white, in the days before ovulation.
- **Ovulation test kits:** these urine tests detect the rise in luteinising hormone that comes about a day or two before the egg is released. A positive result suggests ovulation is near, not that it has happened.
- **Basal body temperature:** your resting temperature rises slightly after ovulation and stays higher until your period. It confirms ovulation after the fact, so it helps you learn your pattern over several cycles.
- **Mild one-sided pelvic pain:** some people feel a brief twinge around ovulation.
- **Increased desire:** some notice a change in sex drive around this time.

None of these signs is perfect on its own, and not everyone notices them.

## Common mistakes with ovulation dates

A few habits make the estimate less useful than it could be:

- **Using the wrong first day.** Count from the first day of full bleeding, not from the end of the period and not from earlier spotting.
- **Assuming day 14 for everyone.** Day 14 only works for a 28-day cycle. Use your own cycle length.
- **Trusting one cycle.** If your cycle length was unusually long or short this month, use your average instead of that single number.
- **Waiting for a positive test before having sex.** The most fertile days come before the egg is released, so waiting for the surge can mean missing part of the window.
- **Treating the estimate as proof.** A date on a screen does not show that an egg was released. Body signs, test kits and temperature charts can add evidence over time.

## If you are trying to get pregnant

Having sex regularly, every day or two through the fertile window, gives the best chance, and there is no need to time it to a single day. Sex before ovulation is just as important as sex on the day, because sperm can wait for the egg.

It also helps to take folic acid before you conceive and through the early weeks of pregnancy. Many health services advise 400 micrograms a day, and some people are advised a higher dose, so ask a pharmacist or doctor. Avoiding alcohol and smoking, and checking that any medicines are safe in pregnancy, are sensible steps too.

If you have been trying for a year without success, see a doctor. If you are 35 or older, or you know of a condition that affects fertility, such as very irregular periods, endometriosis or a past pelvic infection, it is reasonable to ask for help after about six months.

## If you are trying to avoid pregnancy

Do not use this calculator as contraception. Cycles can change from month to month, and sperm can survive for days, so a window worked out from a calendar can be wrong. People who rely on fertility awareness for contraception use trained methods that combine several signs, and even then they need to follow the method very carefully. For dependable protection, speak to a clinician or pharmacist about the options. If you have had unprotected sex and want to prevent pregnancy, emergency contraception works best the sooner it is taken, so seek advice quickly.

## Using the results with a pregnancy test

The calculator also shows the day your next period is due. A home pregnancy test is reliable from the first day of a missed period. If you test earlier, you may get a false negative. If the test is negative but your period still has not arrived, test again after three to seven days.

## When to see a doctor

Speak to a clinician if your periods are very irregular or have stopped for three months or more, if you have severe period pain or pain during sex, if you have bleeding between periods, or if you have concerns about getting pregnant. Seek urgent care for sudden severe pain on one side of your lower belly or heavy bleeding, especially if you might be pregnant.

If you would like help tracking your cycle, Ava on Telegram can learn your pattern from your dates and message you when your fertile window is near.`,
        faqs: [
          { q: 'How accurate is an ovulation calculator?', a: 'It is an estimate from calendar maths. Ovulation can shift with stress, illness or irregular cycles, so treat the dates as a guide, not a measurement.' },
          { q: 'Why is the fertile window longer than one day?', a: 'Sperm can survive for up to five days, and an egg survives about a day, so pregnancy is possible from roughly five days before ovulation until the day after.' },
          { q: 'Can I use this to avoid pregnancy?', a: 'Calendar estimates alone are not a reliable method of contraception. Talk to a clinician about methods that suit you.' },
          { q: 'When can I take a pregnancy test?', a: 'A home test is reliable from the first day of a missed period. If it is negative and your period is still late, retest in 3 to 7 days.' },
        ],
        cta: 'Want Ava to track this for you and message you when your window opens?',
      },
      es: {
        slug: 'calculadora-de-ovulacion',
        title: 'Calculadora de Ovulación y Días Fértiles',
        h1: 'Calculadora de Ovulación',
        description: 'Calculadora de ovulación gratis: calcula tu día de ovulación, tus días fértiles y tu calendario de ovulación con la fecha de tu última regla.',
        intro: 'La ovulación suele producirse unos 14 días antes de tu próxima regla. Tu ventana fértil son los cinco días anteriores a la ovulación, el día de la ovulación y el día siguiente.',
        article: `## Cómo funciona la calculadora de ovulación

Esta calculadora de ovulación estima el día en que probablemente ovulas y tu ventana fértil, es decir, los días en los que un embarazo es posible. Le indicas el primer día de tu última regla y la duración habitual de tu ciclo. La herramienta calcula cuándo vendrá tu próxima regla y resta 14 días para situar la ovulación. Después marca como ventana fértil los cinco días anteriores a la ovulación, el día de la ovulación y el día siguiente: siete días en total.

El cálculo se hace en tu navegador. Las fechas que escribes no se guardan ni se envían a ningún servidor.

## Por qué se resta 14 días y no se cuenta desde el día 14

Muchas personas creen que la ovulación ocurre siempre el día 14 del ciclo. Eso solo se acerca a la realidad en un ciclo de unos 28 días. Lo que se mantiene bastante estable es la fase que va desde la ovulación hasta la siguiente regla, que dura unos 12 a 16 días y suele rondar los 14. La parte que cambia de una persona a otra, y de un mes a otro, es la fase anterior a la ovulación. Por eso se calcula hacia atrás desde la próxima regla, y no hacia delante desde la última.

## Por qué la ventana fértil dura siete días

Los espermatozoides pueden sobrevivir en el aparato reproductor hasta cinco días, y el óvulo permanece disponible solo alrededor de un día después de salir del ovario. Un embarazo es posible, por tanto, si hay relaciones en los cinco días anteriores a la ovulación, el propio día de la ovulación o el día siguiente. Los días de mayor probabilidad son los dos o tres últimos antes de la ovulación y el día de la ovulación.

## Ejemplos prácticos

Con una última regla que empezó el 1 de marzo y un ciclo de 28 días, la próxima regla se espera el 29 de marzo. Restamos 14 días y la ovulación cae el 15 de marzo. La ventana fértil va del 10 al 16 de marzo.

Con un ciclo de 32 días, la próxima regla sería el 2 de abril, la ovulación el 19 de marzo y la ventana fértil del 14 al 20 de marzo. Con un ciclo de 24 días, la próxima regla sería el 25 de marzo, la ovulación el 11 de marzo y la ventana del 6 al 12 de marzo.

Fíjate en que la ovulación se desplaza varios días según la duración del ciclo: el 11, el 15 o el 19 de marzo en estos tres ejemplos. Por eso importa tanto usar tu duración real de ciclo.

## Cómo averiguar la duración de tu ciclo

Cuenta los días desde el primer día de sangrado de una regla hasta el día anterior al primer día de la siguiente. Hazlo con tres o cuatro ciclos y usa el promedio. Si tus ciclos son muy distintos entre sí, la calculadora te dará una estimación poco precisa y te conviene apoyarte en otras señales del cuerpo, que se describen a continuación.

## Señales del cuerpo que acompañan a la ovulación

La calculadora trabaja con el calendario, pero tu cuerpo da pistas que sirven para comprobar la estimación:

- Flujo cervical. Cerca de la ovulación se vuelve más abundante, transparente y elástico, parecido a la clara de huevo cruda.
- Temperatura basal. Sube ligeramente, unas décimas de grado, después de la ovulación y se mantiene alta hasta la regla. Confirma que ya ocurrió, pero no la anticipa.
- Dolor o molestia en un lado del bajo vientre. Algunas personas lo notan durante un día o dos.
- Aumento del deseo sexual, sensibilidad en los pechos o ligero manchado.
- Pruebas de ovulación. Detectan el aumento de la hormona luteinizante en la orina, que suele preceder a la ovulación en uno o dos días.

Ninguna de estas señales es perfecta. Las pruebas de ovulación pueden dar varios positivos en un mismo ciclo, y la temperatura basal se altera con el sueño, el alcohol o la enfermedad. Lo más útil es combinar varias.

## Si buscas un embarazo

Para quienes buscan un embarazo, lo habitual es mantener relaciones cada uno o dos días durante la ventana fértil, sin necesidad de acertar el día exacto de la ovulación. Así los espermatozoides ya están presentes cuando el óvulo sale. Con ovulación regular, muchas personas se quedan embarazadas en los primeros meses de intentarlo, pero es normal que lleve más tiempo.

Consulta con un profesional si llevas un año intentándolo sin éxito, o seis meses si tienes 35 años o más. También conviene hacerlo antes si tus ciclos son muy irregulares, si no tienes regla, si tienes dolor intenso con las reglas o si conoces algún problema de fertilidad.

## Si quieres evitar un embarazo

La calculadora de ovulación no es un método anticonceptivo fiable. Los espermatozoides pueden sobrevivir varios días, la ovulación puede adelantarse o retrasarse por el estrés, la enfermedad o los viajes, y un solo ciclo distinto basta para que la estimación falle. Si necesitas evitar el embarazo, métodos como el preservativo, los anticonceptivos hormonales o el dispositivo intrauterino son mucho más fiables. Una farmacéutica o un médico pueden orientarte según tu caso. Y recuerda que el calendario no protege contra las infecciones de transmisión sexual.

Si has mantenido relaciones sin protección y quieres evitar un embarazo, existe la anticoncepción de emergencia, que funciona mejor cuanto antes se toma. Pregunta en una farmacia o en tu centro de salud.

## Ciclos irregulares, cortos o largos

Si tu ciclo es irregular, la fecha de ovulación estimada puede equivocarse en una semana o más. En ciclos largos la ovulación ocurre más tarde, y en ciclos muy cortos puede coincidir con los últimos días de la regla. Una calculadora basada en un solo número no refleja bien esa variación. En esos casos, las pruebas de ovulación y el seguimiento del flujo cervical aportan información más directa, y un profesional puede estudiar la causa de la irregularidad.

## Calendario de ovulación y días fértiles

Cuando alguien busca un calendario de ovulación o una calculadora de días fértiles, en realidad quiere ver en un calendario tres fechas: el día probable de ovulación, el comienzo de la ventana fértil y la próxima regla. Esta herramienta te las da a partir de dos datos, la fecha de tu última regla y la duración de tu ciclo. Puedes repetir el cálculo con ciclos distintos para ver cómo se mueve la ventana, algo útil si tus ciclos no son siempre iguales. Anota las fechas en tu propio calendario o en el móvil: la herramienta no guarda nada.

## ¿Qué tan exacta es una calculadora de ovulación o de fertilidad?

Una calculadora de fertilidad o de ovulación basada en el calendario es una estimación, no una medición. Ninguna página puede saber qué día sale realmente el óvulo en tu cuerpo, y por eso conviene desconfiar de las que prometen una exactitud del cien por cien. Funciona mejor cuando tus ciclos son regulares y peor cuando varían mucho de un mes a otro. Si quieres más precisión, combina la estimación con una señal de tu cuerpo, como el flujo cervical o una prueba de ovulación, y con el seguimiento de varios ciclos seguidos.

## Cómo leer una prueba de ovulación y la relación T/C

Las pruebas de ovulación en tira miden la hormona luteinizante (LH) en la orina. Tienen dos líneas: la de control, que indica que la prueba ha funcionado, y la de prueba. Lo habitual es considerar el resultado positivo cuando la línea de prueba tiene la misma intensidad que la de control, o más. Algunas personas hablan de la relación T/C, es decir, la intensidad de la línea de prueba (T) frente a la de control (C). No existe un valor de T/C aceptado de forma universal, y cada marca de tiras se interpreta con sus propias instrucciones. Una línea tenue indica que la LH aún no ha subido lo suficiente, y conviene repetir la prueba al día siguiente. Un positivo suele preceder a la ovulación en uno o dos días, pero no confirma que haya habido ovulación.

## ¿Se puede elegir el sexo del bebé según el día de ovulación?

Es una de las búsquedas más frecuentes, por ejemplo la calculadora de ovulación para tener una niña. Existen métodos populares que aseguran que el día de las relaciones respecto a la ovulación influye en el sexo del bebé, pero no hay pruebas sólidas de que funcionen. El sexo lo determina el espermatozoide que fecunda el óvulo, y ninguna fecha del calendario lo cambia. Si te interesa el tema por una razón médica, como una enfermedad hereditaria ligada al sexo, habla con un especialista en genética.

## Errores y mitos frecuentes

- Creer que la ovulación siempre ocurre el día 14.
- Pensar que el día de la ovulación es el único día fértil.
- Confiar en la calculadora como anticonceptivo.
- Tomar un único positivo de una prueba de ovulación como prueba de que se ha ovulado, cuando puede haber una subida de hormona sin que salga el óvulo.
- Dar por hecho que un ciclo con regla es siempre ovulatorio. Algunos ciclos ocurren sin ovulación.
- Esperar a ver la temperatura basal alta para mantener relaciones, cuando esa subida llega después de la ovulación y ya es tarde.

## Cuándo consultar con un profesional

Consulta si tus ciclos son más cortos de 21 días o más largos de 35 de forma repetida, si pasas tres meses sin regla sin estar embarazada, si sangras mucho o de forma imprevista, o si sientes un dolor pélvico intenso. Si tienes un retraso y una prueba de embarazo positiva junto con dolor fuerte en un lado del vientre o sangrado, busca atención urgente, porque puede tratarse de un embarazo ectópico.

## Límites de esta herramienta

La calculadora de ovulación estima, no mide. No detecta hormonas, no confirma que hayas ovulado y no puede prever los cambios de un mes concreto. No diagnostica ninguna condición ni sustituye una consulta médica. La información es general y de bienestar.

## Tu privacidad

Los datos que introduces se quedan en tu navegador. No se guardan, no se envían y no aparecen en la dirección de la página. Si quieres que te avisen cuando se acerque tu ventana fértil, puedes pedírselo a Ava en Telegram.`,
        faqs: [
          { q: '¿Qué tan precisa es una calculadora de ovulación?', a: 'Es una estimación basada en el calendario. La ovulación puede cambiar con el estrés, la enfermedad o los ciclos irregulares, así que úsala como guía, no como medición.' },
          { q: '¿Por qué la ventana fértil dura más de un día?', a: 'Los espermatozoides pueden sobrevivir hasta cinco días y el óvulo cerca de un día, por eso el embarazo es posible desde unos cinco días antes de la ovulación hasta el día siguiente.' },
          { q: '¿Puedo usarla para evitar el embarazo?', a: 'Las estimaciones de calendario por sí solas no son un método anticonceptivo fiable. Consulta con un profesional qué método te conviene.' },
          { q: '¿Cómo saber mi día de ovulación?', a: 'Resta 14 días a la fecha esperada de tu próxima regla: esa es la ovulación estimada. Puedes comprobarlo con el flujo cervical, con una prueba de ovulación y con la temperatura basal, que sube después de ovular.' },
          { q: '¿Cuáles son mis días fértiles?', a: 'Son los cinco días anteriores a la ovulación, el día de la ovulación y el día siguiente: siete días en total. Los más fértiles son los dos o tres últimos antes de la ovulación.' },
          { q: '¿Cómo se lee la relación T/C de una prueba de ovulación?', a: 'Compara la línea de prueba (T) con la de control (C). Se suele considerar positivo cuando T es igual de oscura o más que C. Sigue siempre las instrucciones de tu marca de tiras.' },
          { q: '¿Una calculadora de ovulación sirve para elegir el sexo del bebé?', a: 'No. Ninguna fecha del calendario determina el sexo del bebé, y no hay pruebas sólidas de que los métodos populares funcionen.' },
          { q: '¿Cuándo puedo hacerme una prueba de embarazo?', a: 'Una prueba casera es fiable desde el primer día de retraso. Si sale negativa y la regla sigue sin llegar, repítela a los 3 a 7 días.' },
        ],
        cta: '¿Quieres que Ava lo siga por ti y te escriba cuando empiece tu ventana?',
      },
    },
  },
  {
    id: 'due-date-calculator',
    related: ['ovulation-calculator', 'period-calculator'],
    text: {
      en: {
        slug: 'due-date-calculator',
        title: 'Due Date Calculator: Estimate Your Baby’s Due Date',
        h1: 'Due Date Calculator',
        description: 'Enter the first day of your last period to estimate your due date, how many weeks pregnant you are, and when each trimester starts.',
        intro: 'This uses the standard method: your due date is 280 days (40 weeks) after the first day of your last period.',
        article: `## How the due date calculator works

This calculator estimates your baby's due date from the first day of your last menstrual period. It also shows how many weeks and days pregnant you are today and the dates when the second and third trimesters begin. The calculation runs in your browser. The date you enter is not saved or sent anywhere.

## The method: Naegele's rule

The standard method adds 280 days, which is 40 weeks, to the first day of your last period. You may also hear it described as adding one year, subtracting three months and adding seven days to that date. Both give the same result.

Pregnancy is counted from the last period and not from conception, even though conception happens about two weeks later. This is because the first day of the last period is a date most people know, while the day of conception is usually not. It means that at the time you conceive, you are already about two weeks pregnant by this count. Counted from conception, a full-term pregnancy lasts about 38 weeks.

## What the method assumes

Naegele's rule assumes a 28-day cycle with ovulation around day 14. If your cycles are longer or shorter, ovulation happens later or earlier, and the date shifts with it. A common adjustment is to add the number of days by which your cycle is longer than 28, or subtract the days by which it is shorter. For example, if your cycle is usually 32 days, your due date is about four days later than the standard calculation.

If you do not know the date of your last period, if your cycles are very irregular, or if you conceived soon after stopping hormonal contraception or while breastfeeding, the date from the last period may not be reliable. A dating scan is more useful in those cases.

## Dating scans

An ultrasound scan in the first trimester is the most accurate way to date a pregnancy, because early embryos grow at a very similar rate. The scan measures the length of the embryo or fetus, and the result gives an estimated gestational age.

If the scan date and the date from your last period are close, the original date is usually kept. If they differ by more than about a week in early pregnancy, clinicians commonly use the scan date instead. Whichever date your midwife or doctor gives you after a scan is the one to follow, and it may differ from this calculator.

## Reading weeks and days

Pregnancy is described in completed weeks and days. If you are told you are 12+3, you are 12 weeks and 3 days pregnant. The calculator shows this on the day you use it, so you can come back any time to see your current week.

## The trimesters

The calculator uses these ranges:

- **First trimester:** from the start of pregnancy until the end of week 13.
- **Second trimester:** from week 14 until the end of week 27.
- **Third trimester:** from week 28 until birth.

Different sources draw the lines a day or a week apart, so you may see slightly different dates elsewhere. They are rough guides to stages of pregnancy, not medical cut-offs.

## How likely is it that the baby arrives on the due date

A due date is the middle of a range, not a deadline. Only a small share of babies arrive on that exact day. Most are born within a couple of weeks either side. Clinicians describe the timing like this:

- **Early term:** 37 weeks to 38 weeks and 6 days.
- **Full term:** 39 weeks to 40 weeks and 6 days.
- **Late term:** 41 weeks to 41 weeks and 6 days.
- **Post-term:** 42 weeks or more.
- **Preterm:** before 37 weeks.

Timing varies widely from one pregnancy to the next. If you reach about 41 weeks, your midwife or doctor will usually talk to you about monitoring or induction.

## Why your due date may change

It is common for the date to move once, early on. A first-trimester scan may place you a few days ahead of or behind the date from your last period, and your care team will usually update the date to match the scan. After that, the date is normally kept for the rest of the pregnancy, even if the baby seems bigger or smaller in later scans, because babies grow at different rates and size alone does not show that the date was wrong. If you are ever unsure which date is the official one, ask your midwife or doctor and note it down.

## Using the date for planning

The due date is useful for practical planning even though most babies do not arrive on it. You can work out when to book antenatal appointments and scans, when your maternity leave or time off might begin, when to pack a hospital bag and when to finish preparing at home. Many people plan to be ready by about 36 weeks, since babies can arrive a little early, and treat the weeks after the due date as a flexible period instead of a deadline.

## Twins and other special cases

Twins and higher multiples are usually born earlier, often by around 36 to 37 weeks, so care teams plan around an earlier window. If you conceived with IVF, the dates are counted from the embryo transfer, and the clinic will give you the right date. In both cases, follow your care team's date and use this calculator only as a rough guide.

## What happens during pregnancy

The dates below are typical, and local schedules differ:

- Most people book their first antenatal appointment in the first trimester, ideally before about 10 weeks.
- A dating or early scan is often offered between about 8 and 14 weeks.
- A detailed anatomy scan is usually done around 18 to 22 weeks.
- Many people first feel the baby move between about 16 and 25 weeks.
- Routine checks of blood pressure and urine continue throughout, with more frequent visits late in pregnancy.

The exact schedule depends on where you live and on your health, so ask your midwife or doctor what to expect.

## Healthy habits early on

If you have just found out you are pregnant, a few basics help. Take folic acid daily, since many health services advise 400 micrograms through the first 12 weeks, and ask a pharmacist if you need a higher dose. Check that any prescribed or over-the-counter medicines are safe in pregnancy. Avoid alcohol and smoking. Eat a varied diet and keep up gentle activity if your doctor agrees. Tell your doctor about any existing health conditions early, so your care can be planned.

## When to seek urgent care

Get medical help quickly if you have heavy vaginal bleeding, severe or one-sided abdominal pain, fluid leaking from the vagina, a severe headache with vision changes, sudden swelling of the face or hands, a fever, or a marked drop in your baby's movements once you are used to feeling them. Do not wait for your next appointment.

## What this tool cannot do

This is an estimate for planning. It cannot confirm that you are pregnant, tell you whether your baby is healthy or replace the dating your midwife or doctor gives you. If you have not yet seen a clinician, the next step is to book antenatal care.

If you would like to keep your dates in one place and ask pregnancy questions any time, Ava on Telegram can help with general information. For anything that worries you, contact your midwife or doctor.`,
        faqs: [
          { q: 'How is the due date calculated?', a: 'We add 280 days to the first day of your last menstrual period (Naegele’s rule). It assumes a 28-day cycle with ovulation around day 14.' },
          { q: 'How many babies are born on their due date?', a: 'Only a small share. Most babies arrive within a couple of weeks either side of the estimate, and a scan can refine it.' },
          { q: 'What if my cycles are not 28 days?', a: 'Then the estimate may be off by days. An early ultrasound is the most accurate way to date a pregnancy.' },
          { q: 'Does this replace medical care?', a: 'No. It is an estimate for planning. See a midwife or doctor for confirmation and care.' },
        ],
        cta: 'Ava can answer pregnancy questions any time and keep your dates in one place.',
      },
      es: {
        slug: 'calculadora-fecha-de-parto',
        title: 'Calculadora de Fecha de Parto: Cuándo Nace tu Bebé',
        h1: 'Calculadora de Fecha de Parto',
        description: 'Introduce el primer día de tu última regla para estimar tu fecha probable de parto, tus semanas de embarazo y cuándo empieza cada trimestre.',
        intro: 'Usa el método estándar: tu fecha probable de parto es 280 días (40 semanas) después del primer día de tu última regla.',
        article: `## Cómo funciona la calculadora de fecha de parto

Esta calculadora de fecha de parto estima cuándo es probable que nazca tu bebé. Solo necesitas el primer día de tu última regla. La herramienta suma 280 días, es decir, 40 semanas, a esa fecha y te muestra la fecha probable de parto (FPP), cuántas semanas y días de embarazo tienes hoy, en qué trimestre estás y cuánto falta para las 40 semanas.

El cálculo se hace en tu navegador. La fecha que escribes no se guarda ni se envía a ningún servidor.

## Por qué se cuenta desde la última regla

Puede sorprender que el embarazo se date desde la última regla y no desde la concepción. La razón es práctica: casi nadie sabe el día exacto en que se produjo la fecundación, pero muchas personas recuerdan cuándo empezó su última regla. La ovulación y la concepción ocurren aproximadamente dos semanas después. Por eso, cuando dices que tienes cuatro semanas de embarazo, tu bebé tiene en realidad unas dos semanas desde la concepción. El recuento en semanas siempre parece adelantado dos semanas respecto a la edad real del bebé, y es la forma en que se cuenta en todo el mundo.

## La regla de Naegele

El método que usa la herramienta se conoce como regla de Naegele. Suma 280 días al primer día de la última regla, o bien suma siete días y resta tres meses. Parte de un ciclo de 28 días con ovulación hacia el día 14. Es el método más extendido porque es sencillo y funciona bien para la mayoría de las personas con ciclos regulares.

## Ejemplo práctico

Supón que tu última regla empezó el 10 de enero. Sumando 280 días llegamos al 17 de octubre, que sería tu fecha probable de parto en un año que no sea bisiesto. A las 20 semanas, que es la mitad del embarazo, estarías en torno al 30 de mayo. La calculadora te dice además que, a esa altura, estás en el segundo trimestre y que te quedan 20 semanas.

Si tu ciclo suele durar 32 días, la ovulación se produce más tarde que el día 14, y la fecha real de parto podría ser unos cuatro días posterior. Con un ciclo de 24 días, sería unos cuatro días anterior. Cuando un ciclo es muy distinto de 28 días, los profesionales ajustan la fecha, y una ecografía temprana ayuda a confirmarla.

## Semanas, meses y trimestres

El embarazo dura 40 semanas, que equivalen a unos nueve meses y una semana. Un mes no son exactamente cuatro semanas, sino unas 4,35, y por eso la cuenta en semanas y la cuenta en meses no coinciden a la perfección. Los trimestres se reparten así:

- Primer trimestre: hasta el final de la semana 12.
- Segundo trimestre: de la semana 13 a la 26.
- Tercer trimestre: de la semana 27 hasta el parto.

La atención prenatal se organiza en torno a ellos: análisis y ecografía temprana en el primero, ecografía morfológica en el segundo y control del crecimiento y de la posición del bebé hacia el final.

## Qué pasa si la ecografía da otra fecha

Es frecuente que la ecografía del primer trimestre sugiera una fecha diferente de la que sale de tu última regla. Esa ecografía mide el tamaño del embrión, que en las primeras semanas crece de forma muy uniforme, y por eso se considera el método más preciso para datar el embarazo. Si la diferencia con tu fecha por regla es de pocos días, normalmente se mantiene la fecha de la regla. Si es mayor, tu equipo médico suele adoptar la fecha de la ecografía. En ese caso, usa la fecha que te dé tu profesional y no la de la calculadora.

## Si no recuerdas tu última regla

Si no estás segura de la fecha, o si tus ciclos son muy irregulares, la calculadora de fecha de parto será menos precisa. Una ecografía temprana resolverá la duda. Mientras tanto puedes usar una fecha aproximada y recordar que el resultado es una orientación.

## Embarazo por fecundación in vitro

Con una fecundación in vitro (FIV) el día de la concepción se conoce con exactitud, y la fecha de parto se calcula a partir de la transferencia del embrión, no de la última regla. Como orientación, una transferencia de un embrión de cinco días corresponde a unos 261 días hasta el parto, y una de tres días, a unos 263. Tu clínica te dará la fecha exacta, y esa fecha es la que debes seguir. Esta calculadora está pensada para el cálculo por última regla, y no para sustituir la fecha de tu clínica.

## La fecha de parto es una estimación

Muy pocos bebés nacen exactamente en la fecha prevista. La mayoría llega dentro de un margen de un par de semanas. Se considera que el embarazo está a término a partir de las 37 semanas, y el parto puede producirse con normalidad entre las semanas 37 y 42. Por eso es útil pensar en la fecha como el centro de un periodo, y no como una cita. Primeros embarazos, antecedentes familiares y otros factores influyen, y ninguna calculadora puede preverlos.

## Por qué puede cambiar tu fecha

Tu fecha probable de parto puede modificarse por varias razones:

- La ecografía del primer trimestre da una edad gestacional diferente.
- Tus ciclos no son de 28 días.
- Recordaste mal la fecha de la última regla.
- Concebiste con tratamiento de fertilidad.
- Una ecografía posterior muestra un crecimiento distinto, aunque en ese caso lo habitual es vigilar al bebé y no cambiar la fecha.

## Errores y mitos frecuentes

- Contar desde el día de la relación sexual y no desde la última regla.
- Pensar que 40 semanas son exactamente nueve meses.
- Esperar que el parto llegue justo en la fecha prevista.
- Cambiar la fecha de la calculadora a mano para que salga el resultado deseado.
- Usar esta calculadora para decidir si es el momento de acudir al hospital. Para eso, sigue las indicaciones de tu equipo.

## Cuándo consultar con un profesional

Pide cita con una matrona o un médico en cuanto tengas una prueba de embarazo positiva, para confirmar la fecha y empezar el control prenatal. Busca atención urgente si tienes sangrado abundante, dolor intenso en el abdomen, fiebre alta, dolor de cabeza fuerte con alteraciones de la vista, pérdida repentina de líquido, o si notas que el bebé se mueve mucho menos de lo habitual. Si estás a punto de llegar a las 42 semanas, tu equipo médico te indicará cómo seguir.

## Límites de esta herramienta

La calculadora de fecha de parto es una estimación basada en el calendario. No confirma el embarazo, no mide al bebé y no puede detectar problemas. No sustituye la atención prenatal ni el consejo de tu profesional sanitario. La información es general y de bienestar.

## Tu privacidad

La fecha que introduces se queda en tu navegador. No se guarda, no se envía y no aparece en la dirección de la página. Si quieres que Ava guarde tus fechas y responda tus dudas sobre el embarazo en cualquier momento, puedes escribirle por Telegram.`,
        faqs: [
          { q: '¿Cómo se calcula la fecha de parto?', a: 'Sumamos 280 días al primer día de tu última menstruación (regla de Naegele). Supone un ciclo de 28 días con ovulación hacia el día 14.' },
          { q: '¿Cuántos bebés nacen en la fecha prevista?', a: 'Solo una pequeña parte. La mayoría llega en un margen de un par de semanas y una ecografía puede afinar la fecha.' },
          { q: '¿Y si mis ciclos no son de 28 días?', a: 'Entonces la estimación puede variar unos días. Una ecografía temprana es la forma más precisa de datar el embarazo.' },
          { q: '¿Sustituye a la atención médica?', a: 'No. Es una estimación para planificar. Consulta con una matrona o médico para confirmarla y recibir atención.' },
        ],
        cta: 'Ava resuelve tus dudas sobre el embarazo en cualquier momento y guarda tus fechas.',
      },
    },
  },
  ...NEW_TOOLS,
];

export const toolById = (id: ToolId) => TOOLS.find(t => t.id === id);

export function findTool(lang: Lang, slug: string): { tool: Tool; text: ToolText } | null {
  for (const tool of TOOLS) {
    const text = tool.text[lang];
    if (text && text.slug === slug) return { tool, text };
  }
  return null;
}

/** Tools that actually exist in a language (and the language is enabled). */
export function toolsFor(lang: Lang): { tool: Tool; text: ToolText }[] {
  if (!ENABLED_LANGS.includes(lang)) return [];
  return TOOLS.flatMap(tool => (tool.text[lang] ? [{ tool, text: tool.text[lang]! }] : []));
}

/** hreflang group: every enabled language this tool exists in → its path. */
export function toolAlternates(tool: Tool): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const lang of ENABLED_LANGS) {
    const t = tool.text[lang];
    if (t) out[lang] = toolPath(lang, t.slug);
  }
  return out;
}