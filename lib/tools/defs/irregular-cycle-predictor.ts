import type { Tool } from '../types';

export const tool: Tool = {
  id: 'irregular-cycle-predictor',
  category: 'cycle',
  related: ['period-calculator', 'ovulation-calculator', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'irregular-cycle-calculator',
      title: 'Irregular Cycle Calculator: Period and Fertile Window',
      h1: 'Irregular Cycle Calculator',
      description: 'Enter your last few cycle lengths to see your average, your range and a likely window for your next period and fertile days. Free and private.',
      intro: 'Enter the length of your last 3 to 12 cycles and your last period date. You will see a range for your next period instead of a single guess.',
      faqs: [
        { q: 'What counts as an irregular cycle?', a: 'Cycles that vary by more than about 7 to 9 days from month to month, or that are often shorter than 21 days or longer than 35 days.' },
        { q: 'How does the calculator find my fertile window?', a: 'It uses a standard calendar rule: the first fertile day is your shortest cycle minus 18 days, and the last is your longest cycle minus 11 days, counted from the first day of your last period.' },
        { q: 'Can I use this to avoid pregnancy?', a: 'No. With irregular cycles the window is wide and ovulation can be hard to predict. Use a reliable contraceptive method and talk to a clinician.' },
        { q: 'When should I see a doctor about irregular periods?', a: 'If your periods stop for 3 months or more, are very heavy or painful, come more often than every 21 days, or you are trying to conceive and cycles are irregular.' },
      ],
      cta: 'Ava learns your real cycle over time and tells you what is normal for you.',
      article: `## What is an irregular cycle?

A menstrual cycle is counted from the first day of one period to the first day of the next. In many adults a typical cycle lasts between 21 and 35 days. A cycle is called irregular when its length changes a lot from month to month, often by more than 7 to 9 days, or when it is often shorter than 21 days or longer than 35 days. Variation is very common in the first years after periods start, after pregnancy and birth, while breastfeeding, and in the years leading up to menopause. Many people with irregular cycles are otherwise healthy, but a pattern that changes suddenly or comes with other symptoms is worth discussing with a clinician.

## Why a range works better than a date

Most calendar apps give a single predicted date for your next period. That works only if your cycle is about the same length every time. When it varies, a single date is often wrong, and being wrong repeatedly makes people distrust their own body. This tool takes a different approach. You enter the lengths of your most recent cycles, from at least three to up to twelve, and the first day of your last period. The tool then shows:

- your average, shortest and longest cycle,
- how much your cycles vary, which is the longest minus the shortest,
- a range for your next period, from the earliest to the latest date, with a most likely date in the middle, and
- an estimated fertile window using a standard calendar method.

It also labels your pattern as regular, borderline or irregular. A variation of 7 days or less is described as regular, 8 to 9 days as borderline, and 10 days or more as irregular.

## The fertile window estimate

For people with irregular cycles, the calendar method uses the shortest and longest of the last several cycles. Day 1 is the first day of your period. The first fertile day is your shortest cycle minus 18, and the last fertile day is your longest cycle minus 11. The thinking is that ovulation happens about 14 days before the next period, sperm can live for up to 5 days, and the egg lives for about a day, so the window opens earlier and closes later when cycles vary. The more your cycles vary, the wider the window. If your shortest cycle is very short, the rule may not give a sensible start day, and the tool tells you so.

## A worked example

Suppose your last five cycles were 28, 32, 26, 35 and 30 days, and your last period began on 1 June. The average is 30.2 days, the shortest is 26 and the longest is 35, so the variation is 9 days, which the tool calls borderline. Your next period could come as early as 27 June, most likely around 1 July, and as late as 6 July. The fertile window runs from day 8 (26 minus 18) to day 24 (35 minus 11), which is 8 June to 24 June. That window is 17 days long. It is wide because your cycles vary, and it shows why predicting a single day is unreliable.

If instead your cycles were 28, 29, 28 and 30 days, the variation would be 2 days and the window would be about 9 days, which is much narrower and more useful.

## Not a contraception method

This estimate must not be used to prevent pregnancy. With irregular cycles, the fertile window is wide, and ovulation can happen earlier or later than you expect, sometimes more than once in a cycle, or not at all. A reliable contraception method, such as condoms, the pill, an implant, an injection or a coil, protects far better. A clinician can help you choose one.

## Using it when trying to conceive

If you are trying for a pregnancy, the window shows when to focus. Having sex every day or every other day in the window gives the best chance. Ovulation predictor kits and watching changes in cervical mucus can help narrow the days. If you have been trying for a year without success, or six months if you are over 35, or if your periods are very infrequent, ask a clinician for advice earlier.

## Longer cycles, such as 34 days

A cycle of 34 days is longer than the textbook 28 but can still be regular if it repeats from month to month. In that case ovulation often falls later, around day 20, and not on day 14. If your cycle is regular at 34 days, the calculator will work with that length. If it swings from 28 to 40 days, a range is the honest answer, and the tool gives you one.

## Common causes of irregular cycles

Many things can disturb a cycle. These include stress, big changes in weight, intense exercise, not eating enough, thyroid conditions, polycystic ovary syndrome (PCOS), recent hormonal contraception, breastfeeding, some medicines, high levels of the milk hormone prolactin and perimenopause. Illness, travel and shift work can also make a single cycle longer or shorter.

## How many cycles do you need?

The tool asks for at least three cycles and accepts up to twelve. Three cycles can give a rough idea, but they may miss your longest or shortest cycle, so the range will be too narrow. Six or more is better, and twelve gives a clearer picture of the real spread. If you have fewer than three recorded cycles, keep tracking and come back when you have more.

Use only cycles from a time when your body was running its own rhythm. Cycles during hormonal contraception, in the first weeks after birth, or soon after a pregnancy loss do not reflect your usual pattern. If something big changed recently, such as a new medicine or a major illness, you may prefer to use only the cycles since the change.

## Common mistakes and myths

- **Trusting one predicted date.** Use the range.
- **Counting from the end of the period.** Count from the first day of bleeding.
- **Including a cycle from before you were on hormonal contraception.** Use cycles from the time when your body was running its own cycle.
- **Using three cycles when you have more.** More cycles make the range more reliable, up to the last 12.
- **Using the window to avoid pregnancy.** It cannot do this reliably.
- **Ignoring a pattern that changes suddenly.** Tell a clinician.

## When to see a clinician

Book an appointment if your periods stop for 3 months or more and you are not pregnant, if they come more often than every 21 days, last longer than 7 days, are very heavy or painful, or if you bleed between periods or after sex. Also see a clinician if you have signs of excess hair growth, severe acne, unexplained weight change, milk from the breasts when not breastfeeding, or you are trying to conceive and your cycles are irregular. Take a pregnancy test first if there is any chance you could be pregnant, using your longest cycle to decide when a period is late.

## Tips for better tracking

Record the first day of every period, even when it is not what you expected. Add notes on stress, travel, illness and new medicines. After six or more cycles, your range becomes more reliable. An app or a paper calendar will do, and the Telegram bot can keep your dates in one place and learn your pattern over time.

## Limits of this tool

This tool uses only the dates you enter. It is a guide to your pattern, not a medical assessment, and it cannot tell you why your cycles are irregular or when you will ovulate.

## Your privacy

The cycle lengths and dates you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: "calculadora-de-ciclo-irregular",
      title: "Calculadora de Ciclo Irregular y Ventana Fértil",
      h1: "Calculadora de ciclo irregular",
      description: "Escribe la duración de tus últimos ciclos para ver tu media, tu rango y una ventana probable para tu próxima regla y tus días fértiles. Gratis y privada.",
      intro: "Escribe la duración de tus últimos 3 a 12 ciclos y la fecha de tu última regla. Verás un rango para tu próxima regla en lugar de una sola fecha.",
      faqs: [
        { q: "¿Qué se considera un ciclo menstrual irregular?", a: "Los ciclos que varían más de unos 7 a 9 días de un mes a otro, o que con frecuencia duran menos de 21 días o más de 35." },
        { q: "¿Cómo calcula la herramienta mi ventana fértil?", a: "Con una regla de calendario habitual: el primer día fértil es tu ciclo más corto menos 18 días, y el último es tu ciclo más largo menos 11 días, contados desde el primer día de tu última regla." },
        { q: "¿Puedo usarla para evitar el embarazo?", a: "No. Con ciclos irregulares la ventana es amplia y la ovulación es difícil de predecir. Usa un método anticonceptivo fiable y habla con un profesional." },
        { q: "¿Cuándo debo ir al médico por reglas irregulares?", a: "Si la regla se detiene durante 3 meses o más, es muy abundante o dolorosa, viene con menos de 21 días de separación, o si buscas un embarazo y tus ciclos son irregulares." },
        { q: "¿Un ciclo de 34 días es normal?", a: "Un ciclo de 34 días entra dentro del rango habitual de 21 a 35 días y puede ser regular si se repite cada mes. En ese caso la ovulación suele caer más tarde que el día 14. Si oscila mucho, un rango es más honesto que una sola fecha." },
        { q: "¿Cuántos ciclos necesito escribir?", a: "Al menos tres y hasta doce. Con seis o más el rango es más fiable, porque tres ciclos pueden no incluir tu ciclo más corto o más largo." },
      ],
      cta: "Ava aprende tu ciclo real con el tiempo y te dice qué es normal en tu caso.",
      article: `## Qué es un ciclo menstrual irregular

El ciclo menstrual se cuenta desde el primer día de una regla hasta el primer día de la siguiente. En muchos adultos un ciclo típico dura entre 21 y 35 días. Se habla de ciclo menstrual irregular cuando su duración cambia mucho de un mes a otro, a menudo más de 7 a 9 días, o cuando con frecuencia dura menos de 21 días o más de 35. La variación es muy común en los primeros años tras la primera regla, después de un embarazo y un parto, durante la lactancia y en los años previos a la menopausia. Muchas personas con ciclos irregulares están sanas, pero un patrón que cambia de repente o que viene con otros síntomas merece una consulta.

## Por qué un rango funciona mejor que una fecha

La mayoría de las aplicaciones de calendario dan una única fecha prevista para tu próxima regla. Eso solo funciona si tu ciclo dura casi lo mismo cada vez. Cuando varía, una sola fecha suele fallar, y fallar una y otra vez hace que desconfíes de tu propio cuerpo. Esta calculadora de ciclo irregular plantea otra cosa. Escribes las duraciones de tus ciclos más recientes, desde un mínimo de tres hasta doce, y el primer día de tu última regla. La herramienta te muestra:

- tu ciclo medio, el más corto y el más largo,
- cuánto varían tus ciclos, que es la diferencia entre el más largo y el más corto,
- un rango para tu próxima regla, desde la fecha más temprana hasta la más tardía, con una fecha más probable en el medio, y
- una estimación de tu ventana fértil con un método de calendario habitual.

Además clasifica tu patrón como regular, con irregularidad leve o irregular. Una variación de 7 días o menos se describe como regular, de 8 a 9 días como irregularidad leve y de 10 días o más como irregular.

## La estimación de la ventana fértil

Con ciclos irregulares, el método del calendario usa el más corto y el más largo de los últimos ciclos. El día 1 es el primer día de la regla. El primer día fértil es tu ciclo más corto menos 18, y el último es tu ciclo más largo menos 11. La idea es que la ovulación ocurre unos 14 días antes de la siguiente regla, que los espermatozoides pueden vivir hasta 5 días y que el óvulo vive alrededor de un día, de modo que la ventana se abre antes y se cierra después cuando los ciclos varían. Cuanto más varían tus ciclos, más ancha es la ventana. Si tu ciclo más corto es muy corto, la regla puede no dar un día de inicio razonable, y la herramienta te lo dice.

## Un ejemplo con las cuentas hechas

Supón que tus últimos cinco ciclos duraron 28, 32, 26, 35 y 30 días, y que tu última regla empezó el 1 de junio. La suma es 28 + 32 + 26 + 35 + 30 = 151, y 151 entre 5 da un promedio de 30,2 días. El más corto es 26 y el más largo 35, así que la variación es de 9 días, y la herramienta lo llama irregularidad leve.

Tu próxima regla podría llegar a partir del 27 de junio (1 de junio más 26 días), lo más probable es hacia el 1 de julio (1 de junio más 30 días, que es el promedio redondeado) y como tarde el 6 de julio (1 de junio más 35 días). La ventana fértil va del día 8 (26 menos 18) al día 24 (35 menos 11), es decir, del 8 de junio al 24 de junio. Son 17 días. Es una ventana ancha porque tus ciclos varían, y muestra por qué predecir un único día no es fiable.

Si en cambio tus ciclos fueran de 28, 29, 28 y 30 días, la variación sería de 2 días y la ventana de unos 10 días, mucho más estrecha y útil.

## No es un método anticonceptivo

Esta estimación no debe usarse para evitar un embarazo. Con ciclos irregulares la ventana fértil es amplia, y la ovulación puede llegar antes o después de lo que esperas, a veces más de una vez en el ciclo o ninguna. Un método anticonceptivo fiable, como el preservativo, la píldora, un implante, una inyección o un DIU, protege mucho mejor. Un profesional puede ayudarte a elegir.

## Si buscas un embarazo

Si quieres quedarte embarazada, la ventana te indica cuándo concentrarte. Tener relaciones cada día o cada dos días dentro de la ventana da más probabilidades. Los tests de ovulación y observar los cambios del moco cervical pueden afinar los días. Si llevas un año intentándolo sin éxito, o seis meses si tienes más de 35 años, o si tus reglas son muy espaciadas, consulta antes con un profesional.

## Ciclos largos, como un ciclo de 34 días

Un ciclo de 34 días es más largo que los 28 de los libros, pero puede ser regular si se repite cada mes. En ese caso la ovulación suele caer más tarde, hacia el día 20, y no el día 14. Si tu ciclo es regular a 34 días, la calculadora trabajará con esa duración. Si oscila entre 28 y 40 días, la respuesta honesta es un rango, y eso es lo que te da.

## Causas frecuentes de un ciclo irregular

Muchas cosas pueden alterar el ciclo: el estrés, los cambios grandes de peso, el ejercicio intenso, comer poco, los problemas de tiroides, el síndrome de ovario poliquístico, el uso reciente de anticonceptivos hormonales, la lactancia, algunos medicamentos, la prolactina alta y la perimenopausia. Una enfermedad, un viaje o el trabajo por turnos también pueden alargar o acortar un ciclo concreto.

## Cuántos ciclos necesitas

La herramienta pide al menos tres ciclos y acepta hasta doce. Tres ciclos dan una idea aproximada, pero pueden no incluir tu ciclo más largo o más corto, y entonces el rango sale demasiado estrecho. Seis o más es mejor, y doce dan una imagen más clara de tu variación real.

Usa solo ciclos de una etapa en que tu cuerpo seguía su propio ritmo. Los ciclos durante un anticonceptivo hormonal, en las primeras semanas tras el parto o poco después de una pérdida gestacional no reflejan tu patrón habitual.

## Errores y mitos frecuentes

- Fiarte de una sola fecha prevista. Usa el rango.
- Contar desde el final de la regla. Cuenta desde el primer día de sangrado.
- Incluir ciclos de cuando tomabas anticonceptivos hormonales.
- Usar tres ciclos cuando tienes más anotados.
- Usar la ventana para evitar el embarazo.
- Ignorar un patrón que cambia de golpe. Coméntalo con un profesional.

## Cuándo consultar a un profesional

Pide cita si la regla se detiene durante 3 meses o más y no estás embarazada, si viene con menos de 21 días de separación, dura más de 7 días, es muy abundante o dolorosa, o si sangras entre reglas o después del sexo. Consulta también si tienes exceso de vello, acné intenso, cambios de peso sin explicación, salida de leche sin estar dando el pecho, o si buscas un embarazo con ciclos irregulares. Hazte antes una prueba de embarazo si existe alguna posibilidad, y usa tu ciclo más largo para decidir cuándo se considera que la regla se retrasa.

## Consejos para un mejor seguimiento

Anota el primer día de cada regla, aunque no sea como esperabas. Añade notas sobre estrés, viajes, enfermedades y medicamentos nuevos. A partir de seis ciclos, tu rango será más fiable. Sirve una aplicación o un calendario de papel, y el bot de Telegram puede guardar tus fechas en un solo lugar.

## Límites de esta herramienta

Solo usa las fechas que escribes. Es una guía de tu patrón, no una evaluación médica, y no puede decirte por qué tus ciclos son irregulares ni cuándo ovularás.

## Tu privacidad

Las duraciones y fechas que escribes se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
