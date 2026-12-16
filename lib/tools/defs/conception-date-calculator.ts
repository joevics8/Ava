import type { Tool } from '../types';

export const tool: Tool = {
  id: 'conception-date-calculator',
  category: 'pregnancy',
  related: ['due-date-calculator', 'ovulation-calculator', 'pregnancy-weeks-to-months', 'implantation-bleeding-vs-period'],
  text: {
    en: {
      slug: 'conception-date-calculator',
      title: 'Conception Date Calculator: When Did I Conceive?',
      h1: 'Conception Date Calculator',
      description: 'Estimate when you conceived from your due date, last period or ultrasound scan. See the likely range, the fertile window and how accurate it is.',
      intro: 'Choose your due date, the first day of your last period or your scan dating, and get the most likely conception date with a realistic range. It also shows the days when sex could have led to the pregnancy, because sperm can survive for up to 5 days.',
      faqs: [
        { q: 'How do I calculate my conception date from my due date?', a: 'Count back 266 days from your due date. That is the usual length of pregnancy from conception, which is 38 weeks. The same answer comes from taking your due date back 280 days to your last period and adding 14 days.' },
        { q: 'Can I know the exact day I conceived?', a: 'Not from a calculator or a scan. Conception happens after sex, and sperm can wait in the body for up to 5 days before an egg is released. Even when you know the dates of sex, the egg may have been fertilised several days later.' },
        { q: 'How accurate is a conception date?', a: 'Treat it as a range of about a week either side. A scan in the first 8 weeks is usually accurate to within about 5 days, and a date worked out from your last period is only as good as your cycle is regular.' },
        { q: 'Is conception the same as the day I had sex?', a: 'No. Conception is when the sperm fertilises the egg. This happens within about 24 hours after ovulation. Sex up to 5 days before ovulation, and on the day itself, can lead to pregnancy.' },
        { q: 'Why does my scan give a different conception date from my last period?', a: 'Your cycle may be longer or shorter than 28 days, or you ovulated earlier or later than day 14. In the first trimester a scan is usually the better guide, which is why clinicians may change a due date when the two differ by more than about a week.' },
        { q: 'How is the conception date different for a longer or shorter cycle?', a: 'Ovulation usually happens about 14 days before the next period, not on day 14. In a 35-day cycle ovulation falls around day 21, and in a 24-day cycle around day 10. This calculator adjusts for your cycle length.' },
        { q: 'When does implantation happen after conception?', a: 'Usually 6 to 12 days after ovulation. A pregnancy test is most reliable from the first day of a missed period.' },
        { q: 'Can I work out the conception date after IVF?', a: 'Yes, much more precisely. Your clinic can date the pregnancy from the day of egg collection or embryo transfer, so use their dates instead of this estimate. The calculator is built for natural conception.' },
        { q: 'Why does the result show a range and not one day?', a: 'Ovulation does not happen on the same day in every cycle, and sperm can wait for days. A range is more honest than a single date, and the width depends on whether you started from a due date, a last period or a scan.' },
      ],
      cta: 'Ava can help you track your pregnancy dates and answer questions along the way.',
      article: `## What this conception date calculator does

This tool works out the most likely day you conceived, with a realistic range around it. You can start from any of three things:

- **Your due date.** The calculator counts back 266 days, which is the usual time from conception to birth.
- **The first day of your last period (LMP).** It places ovulation about 14 days before your next expected period, so you can enter your usual cycle length.
- **An ultrasound scan.** Enter the weeks and days of pregnancy on your scan report and the date of the scan.

You also get the days when sex could have led to this pregnancy, the usual window for implantation, and your due date.

## How to use it

1. Pick what you know: due date, last period or scan.
2. Enter the date. For a last period, use the first day of full bleeding and add your usual cycle length. If you are unsure, use 28.
3. For a scan, enter the weeks and days exactly as printed on the report, plus the date the scan was done.
4. Read the result as a range, not a single day.

Your information stays in your browser. Nothing is saved or sent anywhere.

## How the calculation works

Pregnancy is counted from the first day of your last period, not from conception. A full-term pregnancy is about 40 weeks (280 days) from that date. Because conception happens roughly two weeks later, it lasts about 38 weeks (266 days) from conception itself.

The standard assumption is a 28-day cycle with ovulation on day 14. So conception is estimated as:

- **Due date minus 266 days**, or
- **Last period plus 14 days**, adjusted for cycle length.

Cycle length matters. Ovulation usually happens about 14 days before your next period, so it depends on how long your cycle is.

| Usual cycle | Likely ovulation (cycle day) |
|---|---|
| 24 days | Day 10 |
| 28 days | Day 14 |
| 32 days | Day 18 |
| 35 days | Day 21 |

For a scan, the tool takes the gestational age on the report, works back to the first day of the last period it implies, and adds 14 days. This tells you the age of the pregnancy, which is what clinicians use. It does not prove the exact day of conception.

## Conception is not the day you had sex

Many people expect one clear date. In practice there are two separate events:

- **Sex.** Sperm can survive in the reproductive tract for up to 5 days, so sex on any of the 5 days before ovulation can lead to pregnancy.
- **Fertilisation.** The egg lives for about 12 to 24 hours after ovulation, so fertilisation happens close to ovulation, not close to sex.

Research tracking couples found a fertile window of about 6 days, ending on the day of ovulation. That is why the result shows a window of 5 days before to 1 day after the estimated conception day. If you had sex on only one day, the true conception date could still be several days later.

If you had sex on several days, you cannot tell which one led to the pregnancy. Neither a scan nor a calculator can settle that question.

## How accurate is it?

Think of the answer as a range of about a week either side, depending on how you started.

- **From a due date:** the range is about 7 days. If the due date came from a first-trimester scan, it is only as exact as that scan.
- **From your last period:** it is reasonably good when your cycles are regular and you know your cycle length. It is much less certain when cycles are irregular, because ovulation can move by a week or more.
- **From an ultrasound:** early scans are the most precise. Before about 9 weeks the margin is around 5 days, between 9 and 15 weeks around 7 days, and it widens to 10 days or more by the middle of pregnancy. After the first trimester, babies grow at different rates, so a scan measures size more than age.

Clinicians may change a due date to the scan date when the two differ by more than a set margin. ACOG gives margins that widen with the stage of pregnancy. If your scan and your period disagree, your due date is the one your midwife or doctor chooses, and that is the one to use.

Assisted conception is different. After IVF, the date of egg collection or embryo transfer gives a precise date, and your clinic will have worked out your dates from it.

## Worked example

Say your last period started on 10 June and your cycles usually last 32 days. The tool places ovulation 14 days before your next period, which is 18 days after the period began: 28 June.

- **Estimated conception:** 28 June, with a range of about 25 June to 1 July.
- **Days sex could have led to this pregnancy:** 23 to 29 June.
- **Implantation:** about 4 to 10 July.
- **Due date:** 21 March of the following year, counted as 266 days after conception.

Notice that this due date is a few days later than the one you get from adding 280 days to your last period, which would be 17 March. The simple 280-day rule assumes a 28-day cycle. Because this cycle is longer, ovulation was later, so the due date moves later too. Your clinician may still use a first-trimester scan to confirm the date.

## Common mistakes

- **Using the date of sex as the conception date.** As explained above, fertilisation can happen days after sex.
- **Entering the wrong period date.** Use the first day of full bleeding, not the day spotting began or the day the period ended.
- **Leaving the cycle length at 28 when yours is not.** This can shift the answer by a week or more.
- **Treating the range as a promise.** It is an estimate, and it cannot name the day with certainty.
- **Choosing between a scan and a period date by yourself.** Your midwife or doctor decides which one sets your official due date.

## What is normal?

- Cycles anywhere from about 24 to 35 days are common and considered regular.
- Ovulation rarely falls on exactly day 14, even in a 28-day cycle.
- Babies are born across a wide span. Only a small share arrive on the due date, and birth between 37 and 42 weeks is considered term.
- Implantation usually happens 6 to 12 days after ovulation. A very light spot of blood around then is common.

## When to see a doctor or midwife

Book an appointment if:

- You think you are pregnant and have not yet had a booking appointment or scan.
- Your dates do not make sense, for example a scan much smaller or larger than expected.
- Your periods are very irregular, so you do not know when you ovulated.
- You have severe one-sided pain, heavy bleeding or feel faint in early pregnancy. This needs urgent care, since it can be a sign of an ectopic pregnancy.

A first scan is the best way to confirm your dates and the number of babies.

## Using your result

Your conception date helps in a few practical ways:

- **Testing.** A pregnancy test is most reliable from the first day of a missed period, which is about 14 days after ovulation.
- **Booking care.** Antenatal care is best started early. Take your last period date and any scan report with you.
- **Making sense of weeks.** Your pregnancy is counted in weeks from your last period, so you are already about 2 weeks pregnant at conception. Our pregnancy weeks to months tool turns this into months.

## Wherever you live

Keep your records together. Write down the first day of your last period as soon as you suspect a pregnancy, and keep every scan report, because the first scan is your best guide to dates and different clinics may ask for them. If you only know roughly when your last period began, give your clinician that range instead of a guess.

## Limits of this tool

This is a general estimate based on averages. It does not replace a scan or advice from your midwife or doctor. It cannot tell you who the father is, and it cannot confirm that you are pregnant. A pregnancy test can.`,
    },
    es: {
      slug: 'calcular-fecha-de-concepcion',
      title: 'Calcular Fecha de Concepción: ¿Cuándo Concebí?',
      h1: 'Calculadora de fecha de concepción',
      description: 'Calcula tu fecha de concepción a partir de la fecha de parto, la última regla o una ecografía. Ve el rango probable, la ventana fértil y su precisión.',
      intro: 'Elige tu fecha probable de parto, el primer día de tu última regla o la datación de tu ecografía y obtén la fecha de concepción más probable con un rango realista. También muestra los días en que una relación pudo originar el embarazo, porque los espermatozoides sobreviven hasta 5 días.',
      faqs: [
        { q: '¿Cómo se calcula la fecha de concepción a partir de la fecha de parto?', a: 'Se cuentan 266 días hacia atrás desde la fecha probable de parto, que es la duración habitual del embarazo desde la concepción (38 semanas). Se llega al mismo resultado retrocediendo 280 días hasta la última regla y sumando 14 días.' },
        { q: '¿Puedo saber el día exacto en que concebí?', a: 'No con una calculadora ni con una ecografía. La concepción ocurre después de la relación, y los espermatozoides pueden esperar hasta 5 días en el cuerpo antes de que se libere el óvulo. Aunque conozcas las fechas de las relaciones, el óvulo pudo fecundarse varios días después.' },
        { q: '¿Qué precisión tiene la fecha de concepción?', a: 'Tómala como un rango de aproximadamente una semana a cada lado. Una ecografía de las primeras 8 semanas suele acertar con unos 5 días de margen, y la fecha calculada desde la última regla vale tanto como la regularidad de tu ciclo.' },
        { q: '¿La concepción es lo mismo que el día de la relación sexual?', a: 'No. La concepción es el momento en que un espermatozoide fecunda el óvulo, lo que sucede en las 24 horas posteriores a la ovulación. Una relación hasta 5 días antes de la ovulación, o ese mismo día, puede dar lugar a un embarazo.' },
        { q: '¿Por qué la ecografía da una fecha de concepción distinta a la de mi última regla?', a: 'Tu ciclo puede ser más largo o más corto que 28 días, o puedes haber ovulado antes o después del día 14. En el primer trimestre la ecografía suele ser mejor guía, por eso el profesional puede cambiar la fecha de parto cuando ambas difieren en más de una semana aproximadamente.' },
        { q: '¿Cómo cambia la fecha de concepción con un ciclo más largo o más corto?', a: 'La ovulación suele ocurrir unos 14 días antes de la siguiente regla, no el día 14. En un ciclo de 35 días cae hacia el día 21 y en uno de 24 días hacia el día 10. La calculadora se ajusta a la duración de tu ciclo.' },
        { q: '¿Cuándo se produce la implantación después de la concepción?', a: 'Normalmente de 6 a 12 días después de la ovulación. La prueba de embarazo es más fiable desde el primer día de retraso de la regla.' },
        { q: '¿Puedo calcular la fecha de concepción después de una FIV?', a: 'Sí, y con mucha más precisión. Tu clínica data el embarazo desde el día de la punción de óvulos o de la transferencia del embrión, así que usa esas fechas en lugar de esta estimación. La calculadora está pensada para la concepción natural.' },
      ],
      cta: 'Ava puede ayudarte a llevar las fechas de tu embarazo y resolver tus dudas por el camino.',
      article: `## Qué hace esta calculadora de fecha de concepción

Si quieres calcular la fecha de concepción, esta herramienta te da el día más probable y un rango realista a su alrededor. Puedes partir de tres datos:

- **Tu fecha probable de parto.** Es el caso de quien busca la fecha de concepción por fecha de parto: la calculadora cuenta 266 días hacia atrás, que es el tiempo habitual entre la concepción y el parto.
- **El primer día de tu última regla (FUR).** La ovulación se sitúa unos 14 días antes de la siguiente regla prevista, así que puedes indicar la duración habitual de tu ciclo.
- **Una ecografía.** Escribe las semanas y los días que figuran en el informe y la fecha en que se hizo.

También muestra los días en que una relación pudo originar el embarazo, la ventana de implantación y la fecha probable de parto.

## Cómo usarla

1. Elige lo que sabes: fecha de parto, última regla o ecografía.
2. Escribe la fecha. En el caso de la regla, usa el primer día de sangrado completo e indica la duración habitual de tu ciclo; si no la sabes, usa 28.
3. En el caso de la ecografía, copia las semanas y los días tal como aparecen en el informe, junto con la fecha del estudio.
4. Interpreta el resultado como un rango, no como un día exacto.

## Cómo funciona el cálculo

El embarazo se cuenta desde el primer día de la última regla, no desde la concepción. Un embarazo a término dura unas 40 semanas (280 días) desde esa fecha. Como la concepción ocurre aproximadamente dos semanas después, dura unas 38 semanas (266 días) desde la concepción.

La suposición estándar es un ciclo de 28 días con ovulación el día 14. Por eso la concepción se estima como:

- **fecha de parto menos 266 días**, o
- **última regla más 14 días**, ajustado a la duración del ciclo.

La duración del ciclo importa, porque la ovulación suele ocurrir unos 14 días antes de la siguiente regla:

| Ciclo habitual | Ovulación probable (día del ciclo) |
|---|---|
| 24 días | Día 10 |
| 28 días | Día 14 |
| 32 días | Día 18 |
| 35 días | Día 21 |

En el caso de la ecografía, la herramienta toma la edad gestacional del informe, calcula la fecha de última regla que implica y suma 14 días. Eso indica la edad del embarazo, que es lo que usan los profesionales, pero no demuestra el día exacto de la concepción.

## Concepción no es el día de la relación sexual

Mucha gente espera una única fecha clara, pero en realidad hay dos hechos distintos:

- **La relación sexual.** Los espermatozoides pueden sobrevivir hasta 5 días en el aparato reproductor, así que una relación en cualquiera de los 5 días previos a la ovulación puede dar lugar a un embarazo.
- **La fecundación.** El óvulo vive unas 12 a 24 horas tras la ovulación, de modo que la fecundación ocurre cerca de la ovulación y no cerca de la relación.

Por eso el resultado muestra una ventana que va desde 5 días antes hasta 1 día después del día de concepción estimado. Si tuviste relaciones varios días, ni una ecografía ni una calculadora pueden decir cuál originó el embarazo.

## Ejemplos con números

**Desde la fecha de parto.** Si tu fecha probable de parto es el 15 de marzo de 2027, restamos 266 días y obtenemos el 22 de junio de 2026 como día más probable de concepción. El rango de unos 7 días a cada lado va del 15 al 29 de junio. Las relaciones que pudieron originar el embarazo irían del 17 de junio (5 días antes) al 23 de junio (1 día después). Contando 280 días atrás, la última regla habría sido el 8 de junio, y 8 de junio más 14 días también da el 22 de junio.

**Desde la última regla con un ciclo de 32 días.** Si tu última regla empezó el 10 de junio, la ovulación se sitúa 14 días antes de la siguiente regla, es decir, 18 días después del inicio de la anterior: el 28 de junio.

- Concepción estimada: 28 de junio, con un rango de unos 3 días a cada lado, del 25 de junio al 1 de julio.
- Relaciones que pudieron dar lugar al embarazo: del 23 al 29 de junio.
- Implantación, entre 6 y 12 días después de la ovulación: del 4 al 10 de julio.
- Fecha de parto: el 21 de marzo del año siguiente, 266 días después de la concepción.

Fíjate en que es unos días posterior al 17 de marzo que saldría de sumar 280 días a la última regla. La regla simple de los 280 días supone un ciclo de 28 días; como este ciclo es más largo, la ovulación fue más tarde y la fecha de parto se desplaza.

## Qué precisión tiene

Piensa en la respuesta como un rango de aproximadamente una semana a cada lado, según el punto de partida.

- **Desde la fecha de parto:** el rango es de unos 7 días. Si esa fecha salió de una ecografía del primer trimestre, solo es tan exacta como esa ecografía.
- **Desde la última regla:** es razonablemente buena si tus ciclos son regulares y conoces su duración. Es bastante menos segura con ciclos irregulares, porque la ovulación puede moverse una semana o más.
- **Desde una ecografía:** las más tempranas son las más precisas. Antes de las 9 semanas el margen ronda los 5 días, entre las 9 y las 15 semanas unos 7 días, y a mitad del embarazo llega a 10 días o más, porque los bebés crecen a ritmos distintos y la ecografía mide sobre todo el tamaño.

Si la ecografía y la regla no coinciden, la fecha oficial la decide tu matrona o tu médico, y esa es la que debes usar.

## Fecha de concepción con FIV

Si buscas una calculadora de concepción FIV, la respuesta es que esta herramienta está pensada para la concepción natural. Tras un tratamiento de fertilidad, tu clínica data el embarazo con precisión a partir del día de la punción de óvulos o de la transferencia del embrión. Usa siempre esas fechas en lugar de esta estimación.

## Errores frecuentes

- **Tomar el día de la relación como fecha de concepción.** La fecundación puede ocurrir días después.
- **Escribir mal la fecha de la regla.** Usa el primer día de sangrado completo, no el de un manchado ni el último día de la regla.
- **Dejar el ciclo en 28 días cuando el tuyo no lo es.** Puede desplazar el resultado una semana o más.
- **Decidir tú sola entre la fecha de la ecografía y la de la regla.** Es una decisión de tu profesional sanitario.

## Qué se considera normal

- Los ciclos de entre 24 y 35 días son habituales y se consideran regulares.
- La ovulación rara vez cae exactamente el día 14, ni siquiera en un ciclo de 28 días.
- Entre las 37 y las 42 semanas se considera embarazo a término; pocos bebés nacen justo en la fecha probable.
- La implantación suele ocurrir de 6 a 12 días después de la ovulación, y un manchado muy leve en esas fechas es frecuente.

## Cuándo consultar con un profesional

Pide cita si crees que estás embarazada y aún no tienes una primera consulta ni ecografía, si tus fechas no cuadran (por ejemplo, una ecografía con un tamaño muy distinto del esperado) o si tus reglas son muy irregulares y no sabes cuándo ovulaste.

Busca atención urgente si en las primeras semanas del embarazo tienes dolor intenso en un lado del abdomen, sangrado abundante o sensación de desmayo, porque puede ser una señal de embarazo ectópico.

## Usar tu resultado

La fecha de concepción sirve para saber cuándo hacerte una prueba de embarazo: es más fiable desde el primer día de retraso, unos 14 días después de la ovulación. Y recuerda que el embarazo se cuenta en semanas desde la última regla, por lo que en el momento de la concepción ya figuras con unas 2 semanas.

## Límites de la herramienta

Es una estimación general basada en promedios. No sustituye una ecografía ni el consejo de tu matrona o tu médico, no puede indicar quién es el padre y no confirma que estés embarazada: eso lo hace una prueba de embarazo.

## Privacidad

Las fechas que escribes se quedan en tu navegador mientras usas la página. No se guardan, no se envían a ningún servidor y no aparecen en la dirección web.`,
    },
  },
};
