import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-weeks-to-months',
  category: 'pregnancy',
  related: ['due-date-calculator', 'pregnancy-test-timing', 'ovulation-calculator'],
  text: {
    en: {
      slug: 'pregnancy-weeks-to-months-calculator',
      title: 'Pregnancy Weeks to Months Calculator',
      h1: 'Pregnancy Weeks to Months Calculator',
      description: 'Convert weeks of pregnancy to months. Enter your weeks and days or your last period date to see your month, trimester and time left to 40 weeks.',
      intro: 'Pregnancy is counted in weeks, but most people think in months. Enter your weeks, or your last period date, to see where you are.',
      faqs: [
        { q: 'How many months is 20 weeks pregnant?', a: '20 weeks is about 4 months and 3 weeks, so you are in your fifth month. It is the halfway point of a 40-week pregnancy.' },
        { q: 'Why does a pregnancy take 9 months if it is 40 weeks?', a: 'Calendar months average about 4.35 weeks. Forty weeks divided by 4.35 is 9.2, which is 9 months and about 1 week. Pregnancy is counted from the last period, so it covers a little over 9 months from conception.' },
        { q: 'How many weeks is each trimester?', a: 'The first trimester runs from week 1 to the end of week 12, the second from week 13 to the end of week 26, and the third from week 27 until birth.' },
        { q: 'Which month am I in at 36 weeks?', a: '36 weeks is 8 months and 1 week, so you are in your ninth month. A baby born from 37 weeks is called early term or term depending on the exact week.' },
      ],
      cta: 'Ava keeps your pregnancy dates in one place and answers questions week by week.',
      article: `## Weeks or months?

Doctors and midwives count pregnancy in weeks, starting from the first day of your last period. A full-term pregnancy lasts 40 weeks, or 280 days. Friends, relatives, employers, forms and apps often ask for months instead, and the two systems do not line up neatly. That mismatch is the reason so many people end up asking, "Am I seven months or eight months pregnant?" and getting different answers from different people.

This calculator converts between the two. You can enter weeks and days of pregnancy directly, or enter the first day of your last period and let the tool work out the weeks from today's date. It shows how many months you have completed, any extra weeks, which month you are in, which trimester you are in and how long is left until 40 weeks.

## Why 40 weeks is nine months and a week

A calendar month is not exactly four weeks. Months have between 28 and 31 days, and on average a month is about 30.4 days, or about 4.35 weeks. To change weeks into months, the tool counts the days of pregnancy and divides by 30.4. At 40 weeks, which is 280 days, that gives about 9.2 months, which is 9 months and about 1 week.

People often say pregnancy lasts nine months, and that is roughly true. The reason it feels like ten months if you count in four-week blocks is that 40 weeks divided by four gives ten blocks. Neither count is wrong. They just use different units.

Another detail: pregnancy is dated from the first day of your last period, which is about two weeks before conception. So at "4 weeks pregnant" you have only just missed a period, and the baby is about two weeks old from conception. This is why the count in weeks always looks two weeks ahead of the baby's true age.

## How the calculator works

The tool turns your input into a total number of days. Then it:

1. Divides by 30.4 to get an exact number of months.
2. Takes the whole months as the completed months and turns what is left into extra weeks.
3. Adds one to find the month you are currently in, up to month 9.
4. Finds the trimester: the first trimester runs to the end of week 12, the second from week 13 to week 26, and the third from week 27 to birth.
5. Counts the weeks and days remaining until 40 weeks.
6. Flags if you are at 40 weeks or more, and again at 42 weeks or more.

## A worked example

Suppose you are 20 weeks and 0 days pregnant. That is 140 days. Divided by 30.4, it gives about 4.6 months, so you have completed 4 months with about 2 and a half extra weeks, and you are in your fifth month. You are in the second trimester, and there are 20 weeks left until 40 weeks. This is the halfway point of the pregnancy.

Another example is 36 weeks and 0 days, which is 252 days. That is about 8.3 months, so you have completed 8 months and a little over a week, and you are in your ninth month, in the third trimester, with 4 weeks left.

## Quick guide

- Weeks 1 to 4: month 1
- Weeks 5 to 8: month 2
- Weeks 9 to 13: month 3
- Weeks 14 to 17: month 4
- Weeks 18 to 21: month 5, with week 20 as the halfway point
- Weeks 22 to 26: month 6
- Weeks 27 to 30: month 7
- Weeks 31 to 35: month 8
- Weeks 36 to 40: month 9

These are approximations. Different websites divide the weeks in slightly different ways, so if your midwife's numbers differ slightly from the tool, follow your midwife.

## Common weeks-to-months conversions

People most often search for a handful of weeks. Using the same method as the calculator (days divided by 30.4), here is how they come out:

- 12 weeks: about 2.8 months, so nearly 3 months
- 20 weeks: about 4.6 months, or 140 days
- 24 weeks: about 5.5 months
- 28 weeks: about 6.4 months, or 6 months and 2 weeks
- 30 weeks: about 6.9 months, or nearly 7 months
- 32 weeks: about 7.4 months
- 36 weeks: about 8.3 months
- 39 weeks: about 9 months, just short of full term
- 40 weeks: about 9.2 months, or 9 months and 1 week

If you only know your days, divide them by 7 to get weeks first. For example, 140 days pregnant is exactly 20 weeks. If you know your due date, you can count back 40 weeks to find the start date, and the tool will do the rest.

## Trimesters

Trimesters divide the pregnancy into three stages. The first runs to the end of week 12, the second covers weeks 13 to 26 and the third runs from week 27 until birth. Care is often planned around them: early scans and blood tests in the first, the detailed anatomy scan in the middle and monitoring of growth and position near the end. The tool shows your trimester next to the month.

## Talking about your pregnancy with other people

Because everyday conversation uses months and clinics use weeks, it helps to know which to use where.

- **At appointments and in your notes,** use weeks and days. Scans, blood tests and screening are timed by gestational week, so a single week matters.
- **At work and with family,** months are usually fine. You can say you are in your fifth month, or about halfway.
- **On forms and for leave,** check what is asked. Employers and benefit offices often ask for the due date or the expected week of birth instead of months.
- **For baby classes and courses,** the organiser will usually give a week range, such as 28 to 34 weeks.
- **For travel,** airlines have rules by week, so convert months to weeks before you book and ask your clinician if travel is wise.

If two people give you different months for the same week, check the week. The week is the fixed number, and the month is only a way of describing it.

## Why your dates may change

If your cycles are longer or shorter than 28 days, or you are not sure when your last period began, your weeks may differ from your true stage. Many clinics check the dating with an early ultrasound and adjust the due date if the scan and the dates differ by more than a few days. When that happens, use the weeks given to you by your clinic and enter them directly into the tool.

Also remember that only a small share of babies arrive exactly on the due date. A normal birth can happen between 37 and 42 weeks, so the date is a guide and not a deadline.

## Common mistakes and myths

- **Counting four weeks as a month.** A month is about 4.35 weeks, so counting four-week blocks puts you one month ahead.
- **Starting the count at conception.** Pregnancy weeks are counted from the last period.
- **Treating the due date as a fixed day.** It is an estimate.
- **Mixing weeks from different sources.** Use the number your clinic gives you.
- **Thinking month 9 means you are overdue.** Month 9 runs from about week 36 to week 40.
- **Ignoring the trimester.** Many tests and checks are planned by trimester.

## When to talk to a clinician

Seek urgent care for heavy bleeding, severe or constant pain, fluid leaking from the vagina, a severe headache with blurred vision, or a big change in your baby's movements. If you go beyond 40 weeks, talk to your midwife or doctor about the plan, and at 42 weeks or more you should be under close care.

## Limits of this tool

This tool converts dates only. It does not estimate a due date from a scan, it does not check your health or your baby's growth and it is not a substitute for antenatal care.

## Your privacy

The dates you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'calculadora-de-semanas-a-meses-de-embarazo',
      title: 'Calculadora de Semanas a Meses de Embarazo',
      h1: 'Calculadora de Semanas a Meses de Embarazo',
      description: 'Convierte las semanas de embarazo a meses. Indica tus semanas o la fecha de tu última regla y verás tu mes, tu trimestre y cuánto falta para el parto.',
      intro: 'El embarazo se cuenta en semanas, pero casi todo el mundo piensa en meses. Indica tus semanas, o la fecha de tu última regla, para ver en qué punto estás.',
      faqs: [
        { q: '¿Cuántos meses son 20 semanas de embarazo?', a: '20 semanas son unos 4 meses y 3 semanas, así que estás en el quinto mes. Es el punto medio de un embarazo de 40 semanas.' },
        { q: '¿Por qué el embarazo dura nueve meses si son 40 semanas?', a: 'Un mes del calendario tiene de media unas 4,35 semanas. Cuarenta semanas entre 4,35 dan 9,2, es decir, nueve meses y una semana aproximadamente. Si cuentas en bloques de cuatro semanas, salen diez, y por eso a veces parece que son diez meses.' },
        { q: '¿Cuántas semanas tiene cada trimestre?', a: 'El primer trimestre va de la semana 1 al final de la semana 12, el segundo de la semana 13 a la 26 y el tercero desde la semana 27 hasta el parto.' },
        { q: '¿En qué mes estoy a las 36 semanas?', a: '36 semanas son 8 meses y 1 semana, así que estás en el noveno mes. Un bebé nacido a partir de las 37 semanas se considera a término.' },
        { q: '¿Cuántos meses son 39 semanas y 30 semanas?', a: '39 semanas son unos 9 meses, justo antes del término completo, y 30 semanas son unos 6,9 meses, casi 7 meses.' },
      ],
      cta: 'Ava guarda las fechas de tu embarazo en un solo lugar y responde tus dudas semana a semana.',
      article: `## Semanas o meses

Los médicos y las matronas cuentan el embarazo en semanas, empezando por el primer día de la última regla. Un embarazo a término dura 40 semanas, es decir, 280 días. Las amistades, la familia y el trabajo, en cambio, suelen preguntar de cuántos meses estás. Esta calculadora de semanas a meses de embarazo hace la conversión por ti. Puedes escribir directamente tus semanas y días, o indicar el primer día de tu última regla y dejar que la herramienta calcule las semanas a partir de la fecha de hoy.

Verás cuántos meses has cumplido, cuántas semanas sobran, en qué mes estás, en qué trimestre te encuentras y cuánto falta para las 40 semanas.

## Por qué 40 semanas son nueve meses y una semana

Un mes del calendario no equivale exactamente a cuatro semanas. Los meses tienen entre 28 y 31 días y, de media, unos 30,4 días, o sea, unas 4,35 semanas. Para pasar de semanas a meses, la herramienta cuenta los días de embarazo y los divide entre 30,4. A las 40 semanas, que son 280 días, sale alrededor de 9,2 meses: nueve meses y aproximadamente una semana.

Mucha gente dice que el embarazo dura nueve meses, y es más o menos cierto. La razón por la que a veces parece que dura diez es que, si se cuenta en bloques de cuatro semanas, 40 semanas son diez bloques. Ninguna de las dos cuentas es errónea: simplemente usan unidades distintas.

Hay otro detalle importante. El embarazo se data desde el primer día de la última regla, unas dos semanas antes de la concepción. Por eso, cuando estás de cuatro semanas, acabas de tener el primer retraso y el bebé tiene unas dos semanas desde la concepción. El recuento en semanas siempre va dos semanas por delante de la edad real del bebé.

## Cómo funciona la calculadora

La herramienta convierte tus datos en un número total de días. Después:

1. Divide entre 30,4 para obtener los meses exactos.
2. Toma los meses completos y convierte lo que sobra en semanas.
3. Suma uno para saber en qué mes estás, hasta el mes 9.
4. Determina el trimestre: el primero llega hasta el final de la semana 12, el segundo va de la semana 13 a la 26 y el tercero desde la semana 27 hasta el parto.
5. Cuenta las semanas y los días que faltan para las 40 semanas.
6. Te avisa si has llegado a las 40 semanas y de nuevo si llegas a las 42 o más.

## Ejemplos prácticos

Supón que estás de 20 semanas y 0 días. Son 140 días. Divididos entre 30,4 dan unos 4,6 meses: has cumplido 4 meses y sobran unas dos semanas y media, y estás en el quinto mes. Te encuentras en el segundo trimestre y te quedan 20 semanas. Es el punto medio del embarazo.

Otro ejemplo: 36 semanas y 0 días son 252 días, es decir, unos 8,3 meses. Has cumplido 8 meses y algo más de una semana, estás en el noveno mes, en el tercer trimestre, y te faltan 4 semanas.

## Conversiones más buscadas

Estas son las equivalencias que más se consultan, calculadas con el mismo método (días entre 30,4):

- 12 semanas: unos 2,8 meses, casi 3 meses.
- 20 semanas: unos 4,6 meses, o 140 días.
- 24 semanas: unos 5,5 meses.
- 28 semanas: unos 6,4 meses, es decir, 6 meses y 2 semanas.
- 30 semanas: unos 6,9 meses, casi 7 meses.
- 32 semanas: unos 7,4 meses.
- 36 semanas: unos 8,3 meses.
- 39 semanas: unos 9 meses, justo antes del término completo.
- 40 semanas: unos 9,2 meses, es decir, 9 meses y 1 semana.

Si solo conoces los días, divídelos entre 7 para obtener las semanas. Por ejemplo, 140 días de embarazo son exactamente 20 semanas. Si conoces tu fecha probable de parto, puedes restar 40 semanas para encontrar la fecha de inicio.

## Guía rápida

- Semanas 1 a 4: mes 1
- Semanas 5 a 8: mes 2
- Semanas 9 a 13: mes 3
- Semanas 14 a 17: mes 4
- Semanas 18 a 21: mes 5, con la semana 20 como punto medio
- Semanas 22 a 26: mes 6
- Semanas 27 a 30: mes 7
- Semanas 31 a 35: mes 8
- Semanas 36 a 40: mes 9

Son aproximaciones. Cada página y cada profesional reparte las semanas de forma algo distinta, así que si tu matrona o tu médico te da otras cifras, sigue las suyas.

## Los trimestres

Los trimestres dividen el embarazo en tres etapas. El primero llega hasta el final de la semana 12, el segundo abarca de la semana 13 a la 26 y el tercero va de la semana 27 hasta el nacimiento. La atención se organiza a menudo en torno a ellos: análisis y ecografía temprana en el primero, ecografía morfológica a mitad del embarazo y control del crecimiento y de la posición del bebé al final. La herramienta muestra tu trimestre junto al mes.

## Cómo hablar de tu embarazo con otras personas

Para quienes no cuentan en semanas, decir que estás de "ocho meses" es más cómodo. Lo útil es saber que, al decir "estoy de siete meses", estás hablando de entre las semanas 27 y 30 aproximadamente. Si necesitas dar una fecha exacta, por ejemplo a tu trabajo o en una consulta, usa las semanas. Si hablas con familia o amistades, los meses bastan.

## Por qué pueden cambiar tus fechas

Las semanas que calculas desde tu última regla pueden diferir de las que te dé la ecografía. Es frecuente que la ecografía del primer trimestre ajuste la fecha unos días, sobre todo si tus ciclos no duran 28 días o si no recuerdas bien la fecha de tu última regla. Cuando eso ocurre, tu equipo médico adopta una fecha de referencia nueva, y ese es el dato que debes usar en adelante. La calculadora te sirve para orientarte, y tu profesional te da la fecha definitiva.

## Errores y mitos frecuentes

- Pensar que cada mes tiene exactamente cuatro semanas. Un mes tiene unas 4,35 semanas.
- Creer que 40 semanas son nueve meses justos. Son nueve meses y una semana aproximadamente.
- Contar desde el día de la relación sexual en lugar de desde la última regla.
- Dar por hecho que estar de nueve meses significa estar a punto de dar a luz. Se considera embarazo a término desde las 37 semanas, y el parto puede ocurrir entre las semanas 37 y 42.
- Comparar tus semanas con las de otra persona sin tener en cuenta que cada una puede datar el embarazo de forma distinta.

## Cuándo hablar con un profesional

Pide cita con una matrona o un médico en cuanto tengas una prueba de embarazo positiva, para confirmar las semanas y empezar el control prenatal. Busca atención urgente si tienes sangrado abundante, dolor intenso en el abdomen, fiebre alta, dolor de cabeza fuerte con alteraciones de la vista, pérdida repentina de líquido o notas que el bebé se mueve mucho menos de lo habitual. Si llegas a las 40 semanas o más, tu equipo te indicará cómo seguir.

## Límites de esta herramienta

La calculadora hace una conversión matemática de tus semanas a meses. No confirma el embarazo, no mide al bebé y no sustituye la atención prenatal. La información es general y de bienestar, no un consejo médico.

## Tu privacidad

Las semanas, los días o la fecha que escribes se quedan en tu dispositivo mientras usas la página. No se guardan, no se envían a ningún servidor y no aparecen en la dirección de la página.`,
    },
  },
};
