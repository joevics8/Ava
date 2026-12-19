import type { Tool } from '../types';

export const tool: Tool = {
  id: 'ivf-due-date-calculator',
  category: 'pregnancy',
  related: ['due-date-calculator', 'conception-date-calculator', 'pregnancy-weeks-to-months'],
  text: {
    en: {
      slug: 'ivf-due-date-calculator',
      title: 'IVF Due Date Calculator: Embryo Transfer Dates',
      h1: 'IVF Due Date Calculator',
      description: 'Work out your IVF due date from a day-5 or day-3 embryo transfer or an egg retrieval date. See weeks, trimester, days left and key milestone dates.',
      intro: 'Choose your transfer type, enter the date, and see your estimated due date, how many weeks you are today and your milestone dates. Everything is calculated in your browser.',
      faqs: [
        { q: 'How do I calculate my due date after a frozen embryo transfer?', a: 'Take the date of the transfer and add 261 days for a day-5 blastocyst or 263 days for a day-3 embryo. Select the matching option here and the tool does the arithmetic. Your clinic may give you its own date, and that is the one to follow.' },
        { q: 'Why is an IVF due date different from a last-period due date?', a: 'Normal dating counts from the first day of the last period, about two weeks before conception. In IVF the date of fertilisation or transfer is known exactly, so the calculation starts there and adds the matching number of days to reach the same 40-week mark.' },
        { q: 'What if my embryo was transferred on day 6 or at another age?', a: 'This tool offers only the three standard options. If your embryo was a different age, ask your clinic which due date they use for you, and follow it.' },
        { q: 'Which date do I use for a fresh IVF cycle?', a: 'Use the day of egg retrieval, when fertilisation takes place. The tool adds 266 days to it. If you are unsure which date your clinic treats as the starting point, ask them.' },
        { q: 'Will a scan change my due date?', a: 'Rarely. With IVF the dates are known, so an early scan usually confirms them. If your clinic or midwife sets a different date, use theirs.' },
        { q: 'Does the calculator save my dates?', a: 'No. The date you type stays in your browser while the page is open. It is not sent to us, saved or added to the web address.' },
      ],
      cta: 'Ava can message you each week with what is happening in your pregnancy.',
      article: `## What an IVF due date calculator does

An IVF due date calculator turns the date of your embryo transfer, or of your egg retrieval, into an estimated due date. It also shows how many weeks and days pregnant you are today, which trimester you are in, how many days are left, and the dates of the main milestones. If you have been searching for an IVF due date, a frozen embryo transfer due date or a day 5 blastocyst due date, this is the tool for it.

It is different from the ordinary due date calculator, which starts from the first day of your last period. After IVF the last period tells you very little, because the embryo is placed in the uterus on a date that was planned and recorded. A frozen transfer cycle is often timed with medication, so the usual link between a period and conception does not apply. The transfer date is a far better starting point.

## How the dates are worked out

Pregnancy is normally counted as 40 weeks, which is 280 days, starting from a date about two weeks before conception. That starting date is called the gestational start, and it works as if you had a last period 14 days before the egg was fertilised. In IVF you know the real fertilisation date, so doctors count forward from it and add the number of days that remain.

The standard offsets are:

- Day-5 blastocyst transfer: the due date is the transfer date plus 261 days.
- Day-3 embryo transfer: the due date is the transfer date plus 263 days.
- Fresh IVF dated from egg retrieval and fertilisation: the due date is the retrieval date plus 266 days.

The gap between day 3 and day 5 is two days because a day-5 embryo has had two more days of development before it is transferred. For a frozen embryo, what counts is the age of the embryo when it was frozen, not how long it was stored. A blastocyst frozen on day 5 and thawed years later is still treated as a day-5 embryo on the day of transfer.

To find how far along you are, the tool uses the same idea in reverse. On the transfer day, a day-5 pregnancy is already 280 minus 261, which is 19 days, or 2 weeks and 5 days. A day-3 pregnancy is 17 days, or 2 weeks and 3 days. A pregnancy dated from retrieval is 14 days, or exactly 2 weeks. From there, every day that passes adds one more day.

## A worked example with a day-5 transfer

Suppose you have a frozen blastocyst transfer on 1 March 2027. Adding 261 days gives 17 November 2027 as your estimated due date. Counted back 280 days, that matches a last-period date of 10 February 2027, which is the equivalent date the tool shows so that you can compare it with scan reports.

On the transfer day you are 2 weeks and 5 days. On 29 March 2027, 28 days later, you are 47 days along, which is 6 weeks and 5 days, with 233 days left. The milestone dates for this pregnancy are:

- Second trimester begins at week 13: 12 May 2027.
- Halfway point at week 20: 30 June 2027.
- Third trimester begins at week 27: 18 August 2027.
- Early term begins at week 37: 27 October 2027.
- Due date at week 40: 17 November 2027.

## Two more examples

The same date gives different results for different transfer types, which is why choosing the right option matters. With a transfer, or a retrieval, on 1 March 2027:

- Day-5 blastocyst: due 17 November 2027.
- Day-3 embryo: due 19 November 2027.
- Fresh cycle dated from retrieval: due 22 November 2027.

A day-3 transfer on 10 February 2027 gives a due date of 31 October 2027, and you are 2 weeks and 3 days on the day of the transfer. A fresh cycle with egg retrieval on 5 January 2027 gives a due date of 28 September 2027, and you are 2 weeks and 0 days on the day of retrieval.

## Trimesters and milestones

The first trimester runs to the end of week 12, the second from week 13 to the end of week 26, and the third from week 27 until birth. Week 20 is the halfway point of a 40-week pregnancy. A baby born from week 37 is considered to be at term, so the tool marks week 37 as the start of early term.

These dates are markers on a calendar. They are not appointments, and they do not predict what will happen on that day. Your clinic and your midwife or doctor set your real schedule of tests and scans.

## Pregnancy testing after a transfer

The date of the first pregnancy test is set by your clinic. It will usually be a blood test they book for you, and clinics differ in how many days after the transfer they schedule it. Follow the instructions you were given, even if a home test seems tempting earlier, because an early result can be confusing. This tool does not give a test date for that reason.

## Why your due date might change

Your estimated due date is a central point in a window, and most babies are born within a couple of weeks of it. A few things can move the date you follow:

- Your clinic may use its own convention or a different embryo age than you expected.
- A dating scan, offered in early pregnancy, may suggest a small adjustment, although with IVF the dates are usually confirmed rather than changed.
- Your midwife or obstetrician may set a date for planned care based on your circumstances, for example with twins.

If any of these give you a date, use that date. The calculator can only be as accurate as the date you enter.

## Common mistakes

- Choosing the wrong embryo age. If you are not sure whether your transfer was day 3 or day 5, check your paperwork or ask your clinic.
- Entering the date of the embryo freezing instead of the date of the transfer.
- Entering the date of the pregnancy test or the first scan.
- Using a last-period date from a medicated cycle. For IVF, the transfer or retrieval date is the better anchor.
- Treating the due date as a deadline rather than an estimate.

## What about IUI or natural conception?

This tool is only for IVF and frozen embryo transfer. If you had an intrauterine insemination, or if you know your ovulation date from tracking, the site has a separate conception date calculator that works from ovulation. The ordinary due date calculator works from the last period. Use the one that matches how your pregnancy began, and follow your clinic if it gives you a different date.

## How this tool was built

The offsets of 261, 263 and 266 days come from the standard method for dating a pregnancy after assisted reproduction, as set out in the StatPearls chapter called Estimated Date of Delivery, a reference text published through the NCBI Bookshelf. The idea of a 280-day pregnancy and the trimester and term milestones follow the usual conventions used in NHS information about pregnancy and about pregnancy scans, including the dating scan that is offered in early pregnancy.

These offsets are the standard convention, not a personal prediction. They have not been checked against your own medical records, and no clinician has examined your results. Your clinic's date always wins. If it uses a different embryo age or a different convention, trust your clinic's date over this page. The tool does not offer figures for other embryo ages, because those should come from your clinic.

## When to talk to a professional

Talk to your clinic if you are unsure which embryo age or date applies to you, or if your dates do not match what you have been told. Seek urgent medical help for heavy bleeding, severe pain in your belly or shoulder, fainting, a sudden gush of fluid, a fever, or a severe headache with changes in your vision. Pregnancy after IVF can be emotional, and it is fine to ask for support from your care team at any point.

## Limits of this tool

The calculator uses the standard offsets and cannot confirm a pregnancy, check how your baby is growing or detect problems. It does not know about twins, a changed transfer plan or a date set by your clinician. The information is general and is not medical advice.

## Your privacy

The dates you enter stay in your browser while the page is open. They are not sent to our servers, saved, placed in the page address or shared with advertisers. When you close the page, they are gone.`,
    },
    es: {
      slug: 'calculadora-fecha-de-parto-fiv',
      title: 'Calculadora de Fecha de Parto por FIV',
      h1: 'Calculadora de Fecha de Parto por FIV',
      description: 'Calcula tu fecha de parto con FIV a partir de la transferencia de un embrión de día 5 o 3, o de la punción de óvulos. Semanas, trimestre, días y hitos.',
      intro: 'Elige el tipo de transferencia, indica la fecha y verás tu fecha probable de parto, tus semanas de hoy y los hitos del embarazo. Todo se calcula en tu navegador.',
      faqs: [
        { q: '¿Cómo calculo mi fecha de parto tras una transferencia de embriones?', a: 'Toma la fecha de la transferencia y suma 261 días si fue un blastocisto de día 5, o 263 días si fue un embrión de día 3. Elige la opción que corresponda y la herramienta hace la cuenta. Tu clínica puede darte su propia fecha, y esa es la que debes seguir.' },
        { q: '¿Por qué la fecha de parto con FIV no coincide con la de la última regla?', a: 'La datación habitual cuenta desde el primer día de la última regla, unas dos semanas antes de la concepción. En la FIV se conoce con exactitud la fecha de la fecundación o la transferencia, así que se parte de ella y se suman los días necesarios para llegar a la misma semana 40.' },
        { q: '¿Y si mi embrión se transfirió en día 6 o con otra edad?', a: 'Esta herramienta ofrece solo las tres opciones estándar. Si tu embrión tenía otra edad, pregunta a tu clínica qué fecha de parto usan para ti y sigue esa.' },
        { q: '¿Qué fecha uso en un ciclo de FIV en fresco?', a: 'Usa el día de la punción de óvulos, cuando se produce la fecundación. La herramienta suma 266 días. Si no tienes claro qué fecha toma tu clínica como punto de partida, pregúntales.' },
        { q: '¿Una ecografía puede cambiar mi fecha de parto?', a: 'Pocas veces. Con la FIV las fechas son conocidas, así que una ecografía temprana normalmente las confirma. Si tu clínica o tu matrona fijan otra fecha, usa la suya.' },
        { q: '¿La calculadora guarda mis fechas?', a: 'No. La fecha que escribes se queda en tu navegador mientras la página está abierta. No se nos envía, no se guarda y no se añade a la dirección de la página.' },
      ],
      cta: 'Ava puede escribirte cada semana para contarte qué pasa en tu embarazo.',
      article: `## Qué hace una calculadora de fecha de parto por FIV

Una calculadora de fecha de parto por FIV convierte la fecha de tu transferencia de embriones, o de la punción de óvulos, en una fecha probable de parto. Además te dice cuántas semanas y días de embarazo tienes hoy, en qué trimestre estás, cuántos días faltan y cuándo caen los hitos principales. Si buscabas la fecha de parto con FIV, la fecha de parto tras una transferencia de embriones o la fecha de parto de un blastocisto de día 5, esta es la herramienta.

No es lo mismo que la calculadora de fecha de parto habitual, que parte del primer día de la última regla. Después de una FIV, la última regla dice muy poco, porque el embrión se coloca en el útero en una fecha planificada y registrada. Además, un ciclo de transferencia de embriones congelados suele programarse con medicación, de modo que la relación habitual entre la regla y la concepción no se aplica. La fecha de la transferencia es un punto de partida mucho mejor.

## Cómo se calculan las fechas

El embarazo se cuenta normalmente como 40 semanas, es decir, 280 días, desde una fecha situada unas dos semanas antes de la concepción. Es como si hubieras tenido una última regla 14 días antes de la fecundación del óvulo. En la FIV conoces la fecha real de la fecundación, así que se cuenta hacia delante desde ella y se suman los días que faltan.

Los intervalos estándar son:

- Transferencia de blastocisto de día 5: la fecha de parto es la de la transferencia más 261 días.
- Transferencia de embrión de día 3: la fecha de parto es la de la transferencia más 263 días.
- FIV en fresco datada desde la punción y la fecundación: la fecha de parto es la de la punción más 266 días.

La diferencia de dos días entre el día 3 y el día 5 existe porque un embrión de día 5 ha tenido dos días más de desarrollo antes de transferirse. En un embrión congelado cuenta la edad que tenía cuando se congeló, no el tiempo que estuvo almacenado. Un blastocisto congelado en día 5 y descongelado años después se trata como un embrión de día 5 el día de la transferencia.

Para saber en qué punto estás, la herramienta usa la misma idea al revés. El día de la transferencia, un embarazo de día 5 ya tiene 280 menos 261, es decir, 19 días, o 2 semanas y 5 días. Uno de día 3 tiene 17 días, o 2 semanas y 3 días. Un embarazo datado desde la punción tiene 14 días, exactamente 2 semanas. A partir de ahí, cada día que pasa suma un día más.

## Un ejemplo con transferencia de día 5

Imagina una transferencia de blastocisto congelado el 1 de marzo de 2027. Sumando 261 días, la fecha probable de parto es el 17 de noviembre de 2027. Contando 280 días hacia atrás, equivale a una última regla del 10 de febrero de 2027, la fecha equivalente que muestra la herramienta para que puedas compararla con los informes de las ecografías.

El día de la transferencia estás de 2 semanas y 5 días. El 29 de marzo de 2027, 28 días después, llevas 47 días, es decir, 6 semanas y 5 días, y faltan 233 días. Las fechas de los hitos de este embarazo son:

- Empieza el segundo trimestre, en la semana 13: 12 de mayo de 2027.
- Mitad del embarazo, semana 20: 30 de junio de 2027.
- Empieza el tercer trimestre, en la semana 27: 18 de agosto de 2027.
- Empieza el término temprano, semana 37: 27 de octubre de 2027.
- Fecha probable de parto, semana 40: 17 de noviembre de 2027.

## Dos ejemplos más

La misma fecha da resultados distintos según el tipo de transferencia, y por eso importa elegir bien la opción. Con una transferencia, o una punción, el 1 de marzo de 2027:

- Blastocisto de día 5: parto el 17 de noviembre de 2027.
- Embrión de día 3: parto el 19 de noviembre de 2027.
- Ciclo en fresco datado desde la punción: parto el 22 de noviembre de 2027.

Una transferencia de día 3 el 10 de febrero de 2027 da una fecha de parto del 31 de octubre de 2027, y el día de la transferencia estás de 2 semanas y 3 días. Un ciclo en fresco con punción el 5 de enero de 2027 da una fecha de parto del 28 de septiembre de 2027, y el día de la punción estás de 2 semanas y 0 días.

## Trimestres e hitos

El primer trimestre llega hasta el final de la semana 12, el segundo va de la semana 13 al final de la 26, y el tercero desde la semana 27 hasta el parto. La semana 20 es la mitad de un embarazo de 40 semanas. Un bebé nacido a partir de la semana 37 se considera a término, y por eso la herramienta marca la semana 37 como el inicio del término temprano.

Estas fechas son marcas en un calendario. No son citas ni predicen lo que ocurrirá ese día. Tu clínica y tu matrona o médico fijan tu calendario real de pruebas y ecografías.

## La prueba de embarazo tras una transferencia

La fecha de la primera prueba de embarazo la marca tu clínica. Suele ser un análisis de sangre que te programan, y cada clínica decide cuántos días después de la transferencia lo hace. Sigue las indicaciones que te dieron, aunque sea tentador hacer antes una prueba casera, porque un resultado temprano puede confundir. Por eso esta herramienta no da una fecha para la prueba.

## Por qué puede cambiar tu fecha de parto

La fecha probable de parto es un punto central dentro de un margen, y la mayoría de los bebés nacen en un par de semanas alrededor de ella. Hay cosas que pueden mover la fecha que sigues:

- Tu clínica puede usar su propio criterio o una edad del embrión distinta de la que esperabas.
- Una ecografía de datación, que se ofrece al inicio del embarazo, puede sugerir un pequeño ajuste, aunque con la FIV las fechas suelen confirmarse y no cambiarse.
- Tu matrona u obstetra puede fijar una fecha para el control planificado según tus circunstancias, por ejemplo en un embarazo de gemelos.

Si alguien te da una fecha, usa esa. La calculadora solo es tan exacta como la fecha que introduces.

## Errores frecuentes

- Elegir mal la edad del embrión. Si no tienes claro si tu transferencia fue de día 3 o de día 5, revisa tus papeles o pregunta a tu clínica.
- Introducir la fecha de congelación del embrión en lugar de la de la transferencia.
- Introducir la fecha de la prueba de embarazo o de la primera ecografía.
- Usar la fecha de la última regla de un ciclo medicado. En la FIV, la transferencia o la punción son mejor punto de partida.
- Tomar la fecha de parto como un plazo y no como una estimación.

## ¿Y si fue una inseminación o una concepción natural?

Esta herramienta es solo para FIV y transferencia de embriones. Si te hicieron una inseminación intrauterina, o si conoces tu fecha de ovulación por seguimiento, el sitio tiene una calculadora de fecha de concepción aparte que parte de la ovulación. La calculadora de fecha de parto habitual parte de la última regla. Usa la que corresponda a cómo empezó tu embarazo, y sigue a tu clínica si te da otra fecha.

## Cómo se ha hecho esta herramienta

Los intervalos de 261, 263 y 266 días proceden del método estándar para datar un embarazo tras reproducción asistida, tal como se recoge en el capítulo de StatPearls titulado Estimated Date of Delivery, un texto de referencia publicado en NCBI Bookshelf. La idea de un embarazo de 280 días y los hitos de trimestre y término siguen las convenciones habituales de la información del NHS sobre el embarazo y sobre las ecografías del embarazo, incluida la ecografía de datación que se ofrece al inicio.

Estos intervalos son la convención estándar, no una predicción personal. No se han contrastado con tu historial médico ni ningún profesional ha revisado tus resultados. La fecha de tu clínica manda siempre. Si usa otra edad del embrión u otro criterio, fíate de la fecha de tu clínica antes que de esta página. La herramienta no ofrece cifras para otras edades del embrión, porque deben venir de tu clínica.

## Cuándo hablar con un profesional

Habla con tu clínica si no tienes claro qué edad del embrión o qué fecha te corresponde, o si tus fechas no coinciden con lo que te han dicho. Busca ayuda médica urgente si tienes sangrado abundante, dolor intenso en el abdomen o en el hombro, desmayos, pérdida repentina de líquido, fiebre o un dolor de cabeza fuerte con alteraciones de la vista. El embarazo tras una FIV puede ser muy emotivo, y es normal pedir apoyo a tu equipo de salud en cualquier momento.

## Límites de esta herramienta

La calculadora usa los intervalos estándar y no puede confirmar un embarazo, comprobar cómo crece tu bebé ni detectar problemas. No sabe si esperas gemelos, si cambió el plan de la transferencia o si tu profesional te fijó una fecha. La información es general y no es un consejo médico.

## Tu privacidad

Las fechas que introduces se quedan en tu navegador mientras la página está abierta. No se envían a nuestros servidores, no se guardan, no se ponen en la dirección de la página ni se comparten con anunciantes. Cuando cierras la página, desaparecen.`,
    },
  },
};
