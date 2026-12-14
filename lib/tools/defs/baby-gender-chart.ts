import type { Tool } from '../types';

export const tool: Tool = {
  id: 'baby-gender-chart',
  category: 'pregnancy',
  related: ['due-date-calculator', 'conception-date-calculator', 'ovulation-calculator'],
  text: {
    en: {
      slug: 'baby-gender-chart',
      title: 'Baby Gender Chart: Chinese Gender Predictor',
      h1: 'Baby Gender Chart (Chinese Gender Predictor)',
      description: 'Try the Chinese gender chart: enter your birth date and conception date for a boy or girl guess, plus the next 12 lunar months. For fun only.',
      intro: 'Enter your birth date and when you conceived (or your last period). The chart uses your lunar age and the lunar month of conception to give a boy or girl guess. It is a traditional game, not a prediction.',
      faqs: [
        { q: 'How does the Chinese gender chart work?', a: 'It adds your lunar age at conception to the lunar month of conception. An odd total points to a boy and an even total to a girl. Lunar age counts you as 1 at birth and adds a year at Chinese New Year.' },
        { q: 'Is the Chinese gender predictor accurate?', a: 'No. Checked against real births it is right about half the time, the same as a coin toss. Treat it as a bit of fun, not a prediction.' },
        { q: 'What decides a baby\'s sex?', a: 'Your egg always carries an X chromosome. The sperm carries either an X (girl) or a Y (boy), and that is settled at fertilisation. Your age or the lunar calendar cannot change it.' },
        { q: 'How can I find out my baby\'s sex for sure?', a: 'A blood screening test (NIPT) from about 10 weeks can show it with high accuracy where it is offered. The anatomy scan at around 18 to 22 weeks can usually show it too.' },
        { q: 'What date should I enter if I do not know when I conceived?', a: 'Choose the last period option. The tool adds 14 days to the first day of your last period, which is a good estimate of ovulation in a 28-day cycle.' },
        { q: 'Why does the chart use lunar age?', a: 'The chart comes from the traditional Chinese calendar, which counts age from 1 at birth and adds a year at Chinese New Year. That usually makes your lunar age one or two years more than your age in years.' },
        { q: 'What if my conception date is in a leap month?', a: 'The Chinese calendar adds a leap month about every three years. Different charts handle it differently, so the result for those dates is even less reliable. The tool will tell you when this applies.' },
        { q: 'Do other signs, like cravings or carrying high, predict the sex?', a: 'No. Cravings, how you carry, the baby\'s heart rate and the timing of sex have not been shown to predict or change a baby\'s sex.' },
      ],
      cta: 'Ava, the Telegram bot, can answer your pregnancy questions and keep your dates and scan reminders in one place.',
      article: `## What this baby gender chart does

This tool runs the traditional Chinese gender chart, also called the Chinese gender predictor. You enter your birth date and either the date you conceived or the first day of your last period. It works out your lunar age at conception and the lunar month of conception, then shows the chart's guess: boy or girl.

It also shows the guess for the next 12 lunar months, with the dates each one covers. That makes it a simple planning chart if you are curious about a future month.

Please treat it as a game. It is a piece of folklore, and it cannot tell you the sex of your baby. The sections below explain why, and what does work.

## How the Chinese gender chart works

The chart uses two numbers from the traditional Chinese calendar, which follows the moon:

- **Your lunar age at conception.** In the traditional count you are 1 at birth, and you gain a year at Chinese New Year rather than on your birthday. So your lunar age is usually one or two years above your age in years.
- **The lunar month of conception.** Lunar months last 29 or 30 days and do not line up with calendar months. Chinese New Year falls somewhere between late January and late February, and the months run on from there.

The simple version of the method adds the two numbers. An odd total points to a boy and an even total points to a girl. Printed charts that list ages down the side and months across the top can differ from each other in a few boxes, which is another sign that no one has a tested rule behind them.

The tool uses your browser's built-in Chinese calendar to find the lunar dates, so it does not depend on a table that could contain typing mistakes.

## How to find your conception date

Conception usually happens at ovulation, which is often about 14 days after the first day of your last period if your cycle is around 28 days. If you do not know the exact date, choose the last period option and the tool will add 14 days for you.

If your cycles are longer, shorter or irregular, the real date can be several days either side. For this chart that rarely matters, because a lunar month is about 30 days long, but a date close to a month boundary can flip the result. You can see the boundaries in the table of 12 lunar months.

## A note on leap months

The Chinese calendar adds an extra month about every three years to keep in step with the seasons. If your conception date falls in one of these leap months, the tool tells you. Different charts treat leap months in different ways, so the answer for those dates is even less settled than usual.

## How accurate is the Chinese gender chart?

Not accurate. When people have checked it against real births, it is right about half the time, which is exactly what a coin toss gives. You may hear of someone whose chart was right, and that is a coincidence, because a coin lands correctly half the time too. The chart is often described as hundreds of years old, but there is no solid evidence for where it came from or that it ever worked.

Biology explains why. Your egg always carries an X chromosome. The baby's sex depends on whether the sperm that fertilises it carries an X (girl) or a Y (boy). That happens at the moment of fertilisation, and your age on the lunar calendar has no way of changing it. Across the world slightly more boys than girls are born, about 105 boys for every 100 girls, so any fixed guess is close to a 50 to 50 bet.

Other popular signs are no better. Timing sex around ovulation, particular positions, diet, cravings, carrying high or low, and the baby's heart rate have not been shown to predict or change a baby's sex.

## How to find out your baby's sex for real

These methods are reliable:

- **A blood test from about 10 weeks.** Some prenatal screening tests (called NIPT or cell-free DNA tests) look at the baby's DNA in your blood and can show the sex with very high accuracy. They are offered mainly to screen for chromosome conditions, so availability and cost depend on where you live.
- **The anatomy scan at around 18 to 22 weeks.** An ultrasound can usually show the sex. It is not perfect, because the baby's position or the scan quality can make it unclear. Some clinics do not share the sex unless you ask.
- **Diagnostic tests such as amniocentesis or CVS.** These are offered only when there is a medical reason, and they carry a small risk of miscarriage, so they are never done just to learn the sex.

Ask your midwife or doctor what is offered in your area and when.

## A worked example

Take a mother whose lunar age at conception is 28, and suppose the lunar month of conception is the fifth month. The chart adds 28 and 5 to get 33. The total is odd, so the chart's guess is a boy. If the conception had been in the sixth lunar month, the total would be 34, which is even, so the guess would flip to a girl. A single lunar month either side changes the answer, which is one reason the table of 12 months is shown. It also shows how little is behind the method: the rule is only odd or even.

## Using a last period date

Some people search for a gender predictor that works from the last period date. The Chinese chart does not use that date directly. It needs your age and the month of conception. If you only know your last period, you can estimate conception at about two weeks after it, and the tool lets you enter that estimate. Treat the result as a game, since the chart is no better than a coin toss. Only a scan or a lab test can tell you your baby's sex.

## Why people enjoy it

A gender chart is a harmless way to join a long tradition and a good conversation starter. Some families like to compare charts from different cultures, record guesses in a baby book, or play a guessing game at a baby shower. Used that way, it costs nothing and does no harm. The difficulty only starts when a guess is taken seriously, for example when a family is disappointed by a result, or someone makes a decision about the pregnancy because of a chart. If this happens in your family, remember that your baby's health matters far more than the baby's sex.

## Common mistakes and myths

- **Believing the chart because it matched once.** A coin also matches half the time.
- **Using your age in years instead of your lunar age.** The chart needs the traditional count.
- **Using calendar months.** The chart uses lunar months, which start on the new moon.
- **Treating it as medical information.** It is folklore with no evidence behind it.
- **Trying to plan the sex of a baby by timing conception.** There is no reliable way to do this.
- **Comparing results from different websites and expecting them to agree.** Different charts use different rules.

## When to talk to a midwife or doctor

If you have questions about your pregnancy, such as scans, screening tests, symptoms or your baby's movements, speak to a midwife or doctor. Seek urgent care for heavy bleeding, severe pain, fluid leaking from the vagina, a severe headache with blurred vision, or a marked change in your baby's movements.

## Using the result sensibly

Share it with friends, compare it with your mother's guess, and enjoy the surprise when your baby arrives or the scan shows. Please do not buy clothes, choose names or make any decision about your pregnancy based on it. If you are worried about anything in your pregnancy, a midwife or doctor can help far more than a chart can.

Your birth date and dates are used only in your browser to work out the result. Nothing is saved or sent anywhere.`,
    },
    es: {
      slug: 'calendario-chino-sexo-del-bebe',
      title: 'Calendario Chino: Predictor del Sexo del Bebé',
      h1: 'Calendario Chino del Sexo del Bebé',
      description: 'Introduce tu fecha de nacimiento y la de concepción para ver qué predice el calendario chino, un juego popular y no un método médico. Gratis y privado.',
      intro: 'El calendario chino usa tu edad lunar y el mes lunar de la concepción para adivinar si será niño o niña. Es un juego: acierta tanto como lanzar una moneda.',
      faqs: [
        { q: '¿Cómo funciona el calendario chino del embarazo?', a: 'Se suman tu edad lunar en la concepción y el mes lunar de la concepción. Si el resultado es par, dice niña, y si es impar, niño.' },
        { q: '¿Es fiable el predictor chino del sexo del bebé?', a: 'No. Comparado con nacimientos reales acierta más o menos la mitad de las veces, igual que lanzar una moneda. Solo un análisis de sangre prenatal o una ecografía pueden indicar el sexo.' },
        { q: '¿Cómo puedo saber de verdad el sexo de mi bebé?', a: 'Con un análisis de sangre prenatal desde las 10 semanas aproximadamente o con la ecografía morfológica entre las semanas 18 y 22. Pregunta a tu profesional qué grado de certeza tiene.' },
        { q: '¿Qué fecha introduzco si no sé cuándo concebí?', a: 'Usa el primer día de tu última regla: la herramienta suma 14 días para estimar la concepción. Con ciclos más largos o más cortos la fecha puede desplazarse unos días.' },
        { q: '¿Por qué usa la edad lunar?', a: 'Porque el calendario tradicional chino cuenta la edad desde el nacimiento como un año y suma uno con cada Año Nuevo lunar, así que suele ser uno o dos años mayor que tu edad habitual.' },
      ],
      cta: 'Ava te acompaña durante el embarazo y responde tus preguntas cuando las tengas.',
      article: `## Qué es el calendario chino del sexo del bebé

El calendario chino, también llamado tabla china del embarazo o predictor chino del sexo, es una tradición popular que dice predecir si tendrás un niño o una niña. Se basa en dos datos: tu edad lunar en el momento de la concepción y el mes lunar en que concebiste. Esta calculadora aplica esa regla por ti. Es un juego, y no un método médico.

## Cómo funciona el calendario

La regla tradicional es sencilla. Se suman la edad lunar de la madre en la concepción y el mes lunar de la concepción. Si el resultado es par, el calendario dice niña, y si es impar, niño.

La herramienta calcula por ti la edad lunar y el mes lunar a partir de tu fecha de nacimiento y de la fecha de concepción. Verás el resultado y una tabla con los próximos doce meses lunares, para que veas cómo cambia la predicción de un mes a otro.

## Cómo encontrar tu fecha de concepción

La concepción ocurre normalmente unos catorce días después del primer día de la última regla, si tu ciclo es de 28 días. Si no sabes cuándo concebiste, puedes introducir la fecha de tu última regla y la herramienta sumará catorce días para estimarla. Si tu ciclo es más largo o más corto, la fecha puede desplazarse varios días. También puedes partir de la fecha probable de parto y restar 266 días.

Cuando buscas un predictor del sexo del bebé por fecha de la última regla, conviene saber que el calendario chino necesita la fecha de concepción y tu edad, y no la fecha de la regla directamente. Por eso la herramienta estima primero la concepción.

## Una nota sobre los meses bisiestos

El calendario lunar chino añade un mes extra, llamado mes bisiesto, unas siete veces cada diecinueve años para alinearse con el año solar. Si tu concepción cayó en uno de esos meses, las tablas lo tratan de formas distintas y el resultado es aún menos fiable de lo habitual. La herramienta te avisa cuando ocurre.

## ¿Es fiable el calendario chino?

No. Cuando se comprueba con nacimientos reales, el calendario acierta más o menos la mitad de las veces, igual que lanzar una moneda. Que a algunas personas les acierte es pura casualidad, y que a otras les falle también. Puede resultar entretenido, pero no debe usarse para tomar decisiones.

Lo que determina el sexo del bebé es el cromosoma que aporta el espermatozoide: si lleva un X, será una niña, y si lleva un Y, será un niño. Ni la edad de la madre, ni el mes ni la luna influyen en eso.

## Cómo saber de verdad el sexo de tu bebé

Hay formas fiables de averiguarlo:

- Un análisis de sangre prenatal no invasivo, que puede indicar el sexo desde las 10 semanas aproximadamente, normalmente cuando se hace para detectar condiciones cromosómicas.
- La ecografía morfológica, entre las semanas 18 y 22, en la que a menudo se ve el sexo.
- Pruebas invasivas, como la amniocentesis, que se hacen por razones médicas y no solo para saber el sexo.

Incluso la ecografía puede equivocarse si el bebé no está bien colocado, así que pregunta siempre a tu profesional cuál es su grado de certeza.

## Un ejemplo

Supón que tienes una edad lunar de 28 años en la concepción y que el mes lunar es el 5. La suma es 33, que es impar, así que el calendario diría niño. Si el mes lunar fuera el 6, la suma sería 34, par, y diría niña. La edad lunar cuenta desde el nacimiento como un año, por eso suele ser uno o dos años mayor que tu edad habitual.

## Por qué la gente disfruta con ella

Esperar un bebé tiene mucho de ilusión y de curiosidad. Jugar con el calendario chino, los antojos o la forma de la barriga forma parte de la conversación con la familia. No hay nada malo en ello mientras se tome como un juego.

## Errores y mitos frecuentes

- Pensar que el calendario predice el sexo de verdad. Acierta la mitad de las veces.
- Creer que los antojos de dulce o de salado, o llevar la barriga alta o baja, indican el sexo del bebé. No lo indican.
- Mezclar la edad habitual con la edad lunar.
- Introducir la fecha de la última regla como si fuera la de la concepción.
- Tomar decisiones importantes a partir del resultado.

## Cuándo hablar con una matrona o un médico

Si tienes dudas sobre tu embarazo, o si quieres saber el sexo de tu bebé con seguridad, habla con tu matrona o con tu médico. Busca atención urgente si tienes sangrado abundante, dolor intenso en el abdomen, fiebre alta o notas que el bebé se mueve mucho menos de lo habitual.

## Cómo usar el resultado con sentido común

Toma el resultado con humor. Si te sale niña y esperas un niño, o al revés, no pasa nada: la predicción no significa nada médico. Lo importante es acudir a los controles prenatales y cuidar tu salud.

## La edad lunar, explicada

En el cómputo tradicional chino, una persona nace con un año de edad y suma un año más con cada Año Nuevo lunar. Por eso la edad lunar suele ser uno o dos años mayor que la edad en años cumplidos. En la tabla se usa la edad que tenías en el momento de la concepción, y no la de hoy. La herramienta lo calcula por ti a partir de tu fecha de nacimiento, así que no tienes que hacer cuentas.

## Cómo leer la tabla de los próximos meses

Debajo del resultado verás doce meses lunares seguidos, con las fechas de inicio y fin de cada uno, el número de mes, tu edad lunar y la predicción. Es una forma sencilla de ver que la predicción cambia con el mes y con la edad, lo que ya muestra que no hay ninguna lógica biológica detrás: un mes dice niño, el siguiente niña. Algunas personas la usan para planificar. No hay ninguna base científica para hacerlo, y planificar el sexo del bebé por este método no funciona.

## Si quieres influir en el sexo del bebé

No existe un método casero fiable para elegir el sexo. Ni la posición, ni la dieta, ni el momento de la relación lo determinan, aunque circulan muchos mitos. Solo algunas técnicas médicas especializadas, usadas por razones sanitarias concretas, permiten seleccionarlo, y se hacen bajo supervisión profesional.

## Sobre la tradición

Se cuenta que el calendario se conservaba en un palacio de la antigua China, y existen muchas versiones sobre su origen, ninguna demostrada. Lo que sí sabemos es que se ha difundido por todo el mundo como una curiosidad. Conviene recordar que una tradición larga no la convierte en un método fiable.

## Tu privacidad

Las fechas que escribes se quedan en tu dispositivo mientras usas la página. No se guardan, no se envían y no aparecen en la dirección de la página.`,
    },
  },
};
