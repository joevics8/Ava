import type { Tool } from '../types';

export const tool: Tool = {
  id: 'corrected-age-calculator',
  category: 'baby',
  related: ['vaccination-schedule', 'pregnancy-weeks-to-months', 'due-date-calculator'],
  text: {
    en: {
      slug: 'corrected-age-premature-baby-calculator',
      title: 'Corrected Age Calculator for Premature Babies',
      h1: 'Corrected Age Calculator for Premature Babies',
      description: 'Enter your baby’s birth date and weeks at birth to find their corrected age, the age to use for comparing growth and milestones after a premature birth.',
      intro: 'A baby born early is measured from the day they were due, not the day they were born. Enter the birth date and weeks at birth to see the corrected age.',
      faqs: [
        { q: 'What is corrected age?', a: 'It is your baby’s age counted from their due date instead of their birth date. A baby born 8 weeks early who is 5 months old has a corrected age of about 3 months.' },
        { q: 'Until what age do I use corrected age?', a: 'Most clinicians use it until about 2 years old. After that, the gap between the two ages matters less for development.' },
        { q: 'Do I use corrected age for vaccines?', a: 'No. Vaccines are usually given by age since birth, even for premature babies. Ask your child’s clinic if you are unsure.' },
        { q: 'What counts as premature?', a: 'A baby born before 37 weeks. Late preterm is 34 to 36 weeks, moderately preterm 32 to 33, very preterm 28 to 31 and extremely preterm below 28 weeks.' },
      ],
      cta: 'Ava can answer your questions about feeding, sleep and development as your baby grows.',
      article: `## What is corrected age?

A baby born at 40 weeks has had a full pregnancy to grow. A baby born at 32 weeks has had 8 weeks less. That baby is not behind in a worrying way: they simply started life outside the womb earlier, so their body and brain are 8 weeks less developed than those of a baby born on the due date. Corrected age, also called adjusted age, makes up for this difference by counting your baby's age from the day they were due instead of the day they were born.

Corrected age is one of the most useful ideas for parents of premature babies. It explains why a baby born early may smile, roll, sit or talk a little later than other babies with the same birthday, and why that is often completely expected.

## How the calculator works

You enter your baby's date of birth and the number of weeks and days of pregnancy at birth, called gestational age. The tool then does four things:

1. It decides whether the baby was premature, which means born before 37 weeks.
2. It works out how many days early the baby arrived by comparing the birth with a full-term pregnancy of 40 weeks, or 280 days.
3. It adds those days to the birth date to find the original due date.
4. It shows your baby's age since birth and, for a premature baby, the corrected age counted from the due date, in months, weeks and days.

If your baby was born at 37 weeks or later, no correction is needed and the tool shows the actual age only. If your baby has not yet reached the due date, the corrected age is not a number of months yet, so the tool shows how many days remain until the due date instead.

## A worked example

Suppose your baby was born at 32 weeks and 0 days. A full-term pregnancy is 40 weeks, so the baby arrived 8 weeks, or 56 days, early. If your baby is now 20 weeks old, which is about 4 to 5 months, subtract the 8 weeks. The corrected age is 12 weeks, or a little under 3 months. When you read a milestone chart that says a baby of 3 months can usually hold their head up for a few moments, this is the age you would compare with.

Another example: born at 35 weeks and 3 days. That is 4 weeks and 4 days early, so the due date is 32 days after the birth date. At 10 weeks since birth, the corrected age is about 5 and a half weeks.

## Premature categories

Gestational age is how many weeks of pregnancy had passed at birth. The tool names the group your baby falls into.

- **Extremely preterm:** below 28 weeks
- **Very preterm:** 28 to 31 weeks and 6 days
- **Moderately preterm:** 32 to 33 weeks and 6 days
- **Late preterm:** 34 to 36 weeks and 6 days
- **Early term:** 37 to 38 weeks and 6 days
- **Full term:** 39 to 40 weeks and 6 days
- **Late term:** 41 weeks to 41 weeks and 6 days
- **Post term:** 42 weeks or more

Only babies born before 37 weeks are called premature, and only they usually need correction. The other labels are descriptive.

## Corrected age, adjusted age and gestational age

You may hear corrected age called adjusted age. They mean the same thing. It is your baby's age counted from the due date and not from the birth date, so a baby born 8 weeks early is 8 weeks younger in corrected terms. Gestational age is different. It is how far along the pregnancy was at birth.

## What corrected age is used for

Corrected age is the fairer age for comparing your baby with milestone charts, such as smiling, rolling, sitting, crawling, walking and first words. It is also often used when looking at growth, and premature babies are often plotted on special growth charts for early babies. Clinicians usually use corrected age until around the second birthday. After that, the few weeks of difference matter much less, although children who were born very early may be followed for longer.

## What corrected age is not used for

Corrected age does not change when vaccines are given. Vaccines are normally given according to the age since birth, even for premature babies, because early babies can be more at risk from some infections. Ask your child's clinic if you are unsure about a particular vaccine.

It also does not give a fixed rule for starting solid foods. Many health services suggest solids from around 6 months, with some premature babies starting between 4 and 6 months corrected age, depending on readiness. Your health visitor or paediatrician should guide you, because signs of readiness matter more than a number.

## What changes the result

The only inputs are the birth date and the gestation at birth, so accuracy depends on those. Check the gestational age on your baby's discharge papers or health card rather than relying on memory. If the due date was changed after an early scan, use the weeks and days written in the hospital records. A difference of a week can shift the corrected age noticeably in the early months.

## Using corrected age in daily life

Parents often ask how to use the number in practice. A few simple ideas help.

- **Milestone charts:** look up your baby's corrected age, not the birthday age, when you read what most babies do at a given age. Treat the chart as a wide range, not a deadline.
- **Sleep and play:** a baby who was born early may stay sleepy and need shorter periods of play for longer. This is normal and often follows the corrected age.
- **Family comments:** well-meaning relatives may compare your baby with a cousin born the same month. It can help to say your baby was due later and should be compared from the due date.
- **Appointments:** clinics often write both ages in your baby's notes. Ask which one applies to each check so you are not confused by two numbers.
- **Celebrating:** many parents like to celebrate both the birthday and the due date. Both are real milestones.

If your baby is a long way behind even after correcting for early birth, or loses skills they had before, ask your clinician to review their development.

## Common mistakes and myths

- **Using corrected age for vaccines.** Vaccines follow the age since birth.
- **Correcting for babies born at 37 weeks or later.** Correction is for premature babies.
- **Correcting forever.** Most clinicians stop around 2 years.
- **Thinking later milestones always mean a problem.** A few weeks of difference is common in early babies, but ask if you are worried.
- **Comparing only with other children.** Every baby develops at their own pace, and the range of normal is wide.
- **Counting weeks born early from 38 or 39 weeks.** The tool uses 40 weeks, or 280 days, as full term.

## When to talk to a clinician

Seek advice if your baby has trouble feeding, is not gaining weight, seems unusually floppy or stiff, does not seem to respond to sounds or to people's faces, or if you are worried about their development. Babies born early are often followed in a clinic, and these visits are a good place to ask questions. If your baby has breathing difficulty, a fever, is very sleepy or is not feeding, seek urgent care straight away.

## Limits of this tool

This tool is a guide to dates. It cannot assess your baby's health or development and it is not a diagnosis. Your clinician may use a slightly different approach for babies with other conditions.

## Your privacy

Your baby's dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'calculadora-edad-corregida-bebe-prematuro',
      title: 'Calculadora de edad corregida de bebé prematuro',
      h1: 'Calculadora de edad corregida para bebés prematuros',
      description: 'Indica la fecha de nacimiento y las semanas al nacer de tu bebé y calcula su edad corregida, útil para comparar su desarrollo tras un parto prematuro.',
      intro: 'Un bebé nacido antes de tiempo se mide desde el día en que debía nacer, no desde el día en que nació. Introduce la fecha de nacimiento y las semanas al nacer para ver la edad corregida.',
      faqs: [
        { q: '¿Qué es la edad corregida?', a: 'Es la edad de tu bebé contada desde la fecha prevista de parto y no desde la de nacimiento. Un bebé que nació 8 semanas antes de tiempo y tiene 5 meses tiene una edad corregida de unos 3 meses.' },
        { q: '¿Hasta qué edad se usa la edad corregida?', a: 'La mayoría de los profesionales la usan hasta los 2 años aproximadamente. Después, la diferencia entre las dos edades influye mucho menos en el desarrollo.' },
        { q: '¿Se usa la edad corregida para las vacunas?', a: 'No. Las vacunas se ponen normalmente según la edad desde el nacimiento, también en los bebés prematuros. Si tienes dudas, pregunta en el centro de salud de tu hijo.' },
        { q: '¿Qué se considera un bebé prematuro?', a: 'El nacido antes de las 37 semanas. Prematuro tardío es de 34 a 36 semanas, prematuro moderado de 32 a 33, muy prematuro de 28 a 31 y prematuro extremo por debajo de las 28 semanas.' },
        { q: '¿La edad ajustada y la edad corregida son lo mismo?', a: 'Sí. Edad ajustada y edad corregida son dos nombres para la misma idea: contar la edad del bebé prematuro desde la fecha en que debía haber nacido.' },
        { q: '¿Qué hago si mi bebé prematuro va más lento que otros bebés?', a: 'Compáralo con las tablas de desarrollo usando su edad corregida y recuerda que el margen de lo normal es amplio. Si te preocupa su desarrollo, pierde habilidades que ya tenía o come mal, consulta con su pediatra.' },
      ],
      cta: 'Ava puede resolver tus dudas sobre alimentación, sueño y desarrollo a medida que crece tu bebé.',
      article: `## Qué es la edad corregida

Un bebé que nace a las 40 semanas ha tenido un embarazo completo para crecer y madurar. Un bebé que nace a las 32 semanas ha tenido 8 semanas menos. No va "retrasado" en un sentido preocupante: simplemente empezó su vida fuera del útero antes, de modo que su cuerpo y su cerebro tienen 8 semanas menos de desarrollo que los de un bebé nacido en la fecha prevista. La edad corregida, también llamada edad ajustada, compensa esa diferencia: cuenta la edad del bebé desde la fecha en que debía haber nacido y no desde el día en que nació.

Esta calculadora de edad corregida para bebé prematuro hace justo eso. Es una de las ideas más útiles para las familias de bebés prematuros, porque explica por qué un bebé que nació antes de tiempo puede sonreír, girarse, sentarse o balbucear algo más tarde que otros bebés con la misma fecha de nacimiento, y por qué muchas veces es algo totalmente esperable.

## Cómo funciona la calculadora

Indicas la fecha de nacimiento del bebé y las semanas y días de embarazo que se habían cumplido al nacer, lo que se llama edad gestacional. Después la herramienta hace cuatro cosas:

1. Decide si el bebé fue prematuro, es decir, nacido antes de las 37 semanas.
2. Calcula cuántos días antes de tiempo llegó, comparando el nacimiento con un embarazo a término de 40 semanas, o 280 días.
3. Suma esos días a la fecha de nacimiento para obtener la fecha prevista de parto original.
4. Muestra la edad desde el nacimiento y, si el bebé fue prematuro, la edad corregida contada desde la fecha prevista, en meses, semanas y días.

Si tu bebé nació a las 37 semanas o más, no hace falta corrección y la herramienta solo muestra su edad real. Si todavía no ha llegado a la fecha prevista de parto, la edad corregida aún no es un número de meses, así que la herramienta indica cuántos días faltan para esa fecha.

## Ejemplos con cuentas

Primer ejemplo. Tu bebé nació a las 32 semanas y 0 días. Un embarazo a término son 40 semanas, así que llegó 8 semanas, o 56 días, antes de tiempo. Si ahora tiene 20 semanas de vida, restas esas 8 semanas: 20 menos 8 son 12. Su edad corregida es de 12 semanas, algo menos de 3 meses. Cuando leas en una tabla de hitos del desarrollo lo que suelen hacer los bebés de 3 meses, esa es la edad con la que debes comparar.

Segundo ejemplo. Nació a las 35 semanas y 3 días. De 40 semanas y 0 días a 35 semanas y 3 días hay 4 semanas y 4 días, es decir, 32 días. La fecha prevista cae 32 días después del nacimiento. Si ahora tiene 10 semanas de vida (70 días), restas 32 días: quedan 38 días, unas 5 semanas y media de edad corregida.

## Categorías de prematuridad

La edad gestacional es el número de semanas de embarazo que habían pasado al nacer. La herramienta indica en qué grupo se encuentra tu bebé:

- **Prematuro extremo:** menos de 28 semanas.
- **Muy prematuro:** de 28 a 31 semanas y 6 días.
- **Prematuro moderado:** de 32 a 33 semanas y 6 días.
- **Prematuro tardío:** de 34 a 36 semanas y 6 días.
- **Término temprano:** de 37 a 38 semanas y 6 días.
- **A término:** de 39 a 40 semanas y 6 días.
- **Término tardío:** 41 semanas a 41 semanas y 6 días.
- **Postérmino:** 42 semanas o más.

Solo se considera prematuro al bebé nacido antes de las 37 semanas, y solo ese suele necesitar corrección. Las demás etiquetas son descriptivas.

## Edad corregida, edad ajustada y edad gestacional

Quizá oigas hablar de edad ajustada en lugar de edad corregida. Significan lo mismo: la edad del bebé contada desde la fecha prevista de parto y no desde la de nacimiento, de modo que un bebé nacido 8 semanas antes es 8 semanas más joven en términos corregidos. La edad gestacional es otra cosa: es lo avanzado que estaba el embarazo cuando nació.

## Para qué sirve la edad corregida

La edad corregida es la referencia más justa para comparar a tu bebé con las tablas de hitos del desarrollo: sonreír, girarse, sentarse, gatear, caminar o decir las primeras palabras. También se usa a menudo al valorar el crecimiento, y los bebés prematuros suelen representarse en curvas de crecimiento específicas para prematuros. Los profesionales suelen usarla hasta cerca del segundo cumpleaños. Después, las pocas semanas de diferencia importan mucho menos, aunque los niños que nacieron muy pronto pueden seguir en revisiones durante más tiempo.

## Para qué no sirve

La edad corregida no cambia el momento de las vacunas. Las vacunas se ponen normalmente según la edad desde el nacimiento, también en los bebés prematuros, porque los bebés que nacen pronto pueden estar más expuestos a ciertas infecciones. Si tienes dudas sobre una vacuna concreta, pregunta en el centro de salud o a tu pediatra.

Tampoco es una regla fija para empezar con los alimentos sólidos. Muchos servicios de salud sugieren empezar hacia los 6 meses, y algunos bebés prematuros empiezan entre los 4 y los 6 meses de edad corregida según su madurez. Tu pediatra debe guiarte, porque las señales de que el bebé está listo importan más que un número.

## Qué puede cambiar el resultado

Los únicos datos son la fecha de nacimiento y la edad gestacional, así que la exactitud depende de ellos. Consulta la edad gestacional en el informe de alta o en la cartilla de salud de tu bebé en lugar de fiarte de la memoria. Si la fecha prevista se modificó tras una ecografía temprana, usa las semanas y días que figuren en los registros del hospital. Una semana de diferencia puede mover bastante la edad corregida en los primeros meses.

## Cómo usar la edad corregida en el día a día

Muchas familias preguntan cómo aplicar este número en la práctica. Algunas ideas sencillas:

- **Tablas de hitos:** busca la edad corregida de tu bebé, no la del calendario, al leer lo que hacen la mayoría de los bebés a cada edad. Trata la tabla como un margen amplio, no como una fecha límite.
- **Comentarios de la familia:** algunos parientes comparan a tu bebé con un primo nacido el mismo mes. Puede ayudarte explicar que tu bebé debía nacer más tarde y que hay que compararlo desde la fecha prevista.
- **Citas médicas:** en las historias clínicas suelen constar las dos edades. Pregunta cuál se aplica en cada revisión para no confundirte con dos cifras.

## Errores y mitos frecuentes

- **Usar la edad corregida para las vacunas.** Las vacunas siguen la edad desde el nacimiento.
- **Corregir a bebés nacidos a las 37 semanas o más.** La corrección es para los prematuros.
- **Corregir para siempre.** La mayoría de los profesionales dejan de hacerlo hacia los 2 años.
- **Pensar que un hito tardío siempre indica un problema.** En los bebés prematuros es frecuente una diferencia de unas semanas, pero consulta si te preocupa.
- **Compararlo solo con otros niños.** Cada bebé avanza a su ritmo y el margen de lo normal es amplio.
- **Contar las semanas de adelanto desde la 38 o la 39.** La herramienta toma 40 semanas, o 280 días, como embarazo a término.

## Cuándo consultar con un profesional

Pide consejo si tu bebé tiene problemas para alimentarse, no gana peso, parece inusualmente flojo o rígido, no responde a los sonidos o a las caras de las personas, o si te preocupa su desarrollo. A los bebés prematuros se les suele hacer un seguimiento en consulta, y esas visitas son un buen momento para resolver dudas. Si tu bebé tiene dificultad para respirar, fiebre, está muy dormido o no se alimenta, busca atención urgente de inmediato.

## Límites de esta herramienta

Esta herramienta es una guía de fechas. No puede valorar la salud ni el desarrollo de tu bebé y no es un diagnóstico. Tu pediatra puede usar un enfoque algo distinto en bebés con otras condiciones de salud.

## Tu privacidad

Las fechas de tu bebé se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
