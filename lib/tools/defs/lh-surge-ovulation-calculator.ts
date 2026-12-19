import type { Tool } from '../types';

export const tool: Tool = {
  id: 'lh-surge-ovulation-calculator',
  category: 'cycle',
  related: ['ovulation-calculator', 'irregular-cycle-predictor', 'period-calculator'],
  text: {
    en: {
      slug: 'lh-surge-ovulation-calculator',
      title: 'Ovulation Test Guide: When to Test for LH',
      h1: 'LH Surge and Ovulation Test Calculator',
      description: 'Find the best day to start ovulation tests, when you ovulate after a positive LH test, and what faint lines, repeat positives or no surge mean.',
      intro: 'Enter your cycle length to see which day to start testing with ovulation (LH) strips and for how long. If you already have a positive, enter the date to see when ovulation is likely and your best days to try. You can also look up what a faint line, repeated positives or no surge can mean.',
      faqs: [
        { q: 'When should I start taking ovulation tests?', a: 'A common rule is to start on the day of your cycle that equals your cycle length minus 17. For a 28-day cycle that is day 11. If your cycles vary, count from your shortest recent cycle. Your kit leaflet gives the exact advice for your brand.' },
        { q: 'How long after a positive ovulation test do you ovulate?', a: 'Ovulation usually follows the start of the LH surge by about 24 to 36 hours, and sometimes up to 48 hours. The positive day and the day after are therefore your best days to try for a pregnancy.' },
        { q: 'What does a faint line on an ovulation test mean?', a: 'It usually means some LH is present, which is normal, but the surge has not started. Count a test as positive only when the test line is as dark as or darker than the control line, or when a digital test shows a positive symbol. Keep testing.' },
        { q: 'Why are my ovulation tests positive for several days?', a: 'The surge can last two to three days, and in some cycles LH stays raised longer. With PCOS, LH is often high all month, so strips can look positive without ovulation. Some medicines, a recent pregnancy and perimenopause can also cause positives.' },
        { q: 'Can I have a positive test and not ovulate?', a: 'Yes. Sometimes the body starts an LH surge but the egg is not released. Other signs of ovulation, such as stretchy discharge or a rise in waking temperature, can add confidence. A progesterone blood test about a week before your period can confirm ovulation.' },
        { q: 'What if I never get a positive ovulation test?', a: 'One cycle without a positive is common because of timing, dilute urine or a late ovulation. If it happens for two or more cycles, or your periods are far apart or absent, speak to a doctor. Causes such as PCOS and thyroid problems are common and can be treated.' },
        { q: 'What time of day is best to test?', a: 'Most kits work any time, but late morning to early evening is often suggested because LH usually appears in urine later in the day. Test at about the same time each day and avoid drinking a lot in the two hours before.' },
        { q: 'Can I use ovulation tests to avoid pregnancy?', a: 'No. Sperm can survive for several days before ovulation and tests can miss a surge. Use a reliable contraceptive method if you want to avoid pregnancy.' },
        { q: 'Should I keep testing after I get a positive?', a: 'Usually no. Once you have a clear positive, the surge has started and ovulation is expected within about two days. Save your remaining strips for the next cycle, and follow your kit leaflet if it gives different advice.' },
        { q: 'Can I test with the first urine of the day?', a: 'Many leaflets suggest avoiding it, because LH often shows up in urine later in the day and the first morning urine may miss the surge. Some brands do advise morning testing, so follow your own kit.' },
      ],
      cta: 'Not sure how to read your strip? Send a photo of it to Ava on Telegram and she will help you read it, and remind you when to start testing.',
      article: `## What this ovulation test calculator does

An ovulation test, also called an LH test or ovulation predictor kit (OPK), checks your urine for luteinising hormone (LH). A few days before an egg is released, LH rises sharply. A positive test tells you this surge has started, so ovulation is close.

This tool helps with the three questions people ask most:

- Which day should I start testing, and for how long?
- I have a positive. When will I ovulate and what are my best days?
- What does my result mean when the line is faint, stays positive or never appears?

## Reading an ovulation test result and the T/C ratio

Ovulation test strips have a control line and a test line. The control line only shows that the strip worked. A result is usually called positive when the test line is as dark as the control line, or darker. Some people and apps talk about a T/C ratio, which compares the test line to the control line, but there is no universal ratio that means ovulation, and each brand has its own instructions. A faint test line means your LH has not risen enough yet, so test again the next day. A positive often comes one to two days before ovulation, though it does not prove that an egg was released. Many people also search for an online ovulation test, but a website cannot test your hormones. What it can do is help you work out when to start testing and how to record your results.

## When to start testing

Testing too early wastes strips. Testing too late can mean you miss the surge. A widely used rule, used by major kit makers, is to start on the day of your cycle that equals your cycle length minus 17. Day 1 is the first day of your period.

- **28-day cycle:** start on day 11.
- **32-day cycle:** start on day 15.
- **24-day cycle:** start on day 7.

If your cycles vary by more than a few days, base the start on your shortest cycle in the last six months. If you do not yet know your cycle length, track at least one full cycle first. A common back-up is to begin around day 10, but you may miss an early surge.

The calculator also shows a stop day, two days after your expected ovulation, or after your longest cycle if they vary. If you reach it without a positive, you can usually stop for that cycle and try again next time.

## How the calculation works

The tool uses one standard rule: ovulation happens about 14 days before your next period. It gives day 15 for a 28-day cycle and day 22 for a 35-day cycle, matching the site's ovulation calculator. The testing window starts four days before that expected day, which is the same as cycle length minus 17, and never earlier than day 5.

After a positive test, the timing comes from the surge itself. Ovulation typically follows about 24 to 36 hours later. Some people ovulate nearer 48 hours. The tool shows the likely day, the earliest and latest day, and your best days.

## How to take the test

- Read your kit leaflet first. Brands differ in sensitivity and what they call positive.
- Test at about the same time each day. Late morning to early evening often works well. Avoid the first urine of the day unless the leaflet says so, because LH usually shows later.
- Cut back on drinks for about two hours beforehand, so your urine is not diluted.
- Once the line starts to darken, test twice a day so you do not miss the peak.
- Use the same brand through a cycle. Strips and digital tests are not directly comparable.

## Reading your result

**Positive.** The test line is as dark as or darker than the control line, or a digital test shows a symbol. Your LH surge has started.

**Faint line.** Everyone makes some LH, so a light line is normal and means the surge has not yet begun. Keep testing.

**No line.** No surge has been detected on that day.

**Invalid.** There is no control line. Repeat with a new test.

## Best days to try for a pregnancy

The fertile window is about six days: the five days before ovulation and ovulation day. The egg lives for roughly 12 to 24 hours, but sperm can survive for several days. The days with the highest chance are the day before ovulation and the two days before that. A positive test therefore means you are already in your best days.

If you are trying to conceive, sex on the day of the positive and the following day, or every day or every other day across the window, is a sensible plan. UK NICE guidance also notes that regular sex every two to three days through the cycle works well without any tests, and that testing can add stress for some couples. Use the kits only if they help you.

## What unusual patterns can mean

**Several positives in a row.** The surge can last two to three days in a healthy cycle. A longer run can happen with PCOS, perimenopause, some medicines and recent pregnancy, because the pregnancy hormone hCG can also trigger some strips.

**PCOS.** LH is often above average with polycystic ovary syndrome, so strips may look positive or nearly positive for many days without an egg being released. Look for a clear rise and fall, and add other signs such as cervical mucus or a progesterone test.

**No surge.** One missed cycle is common. Not every cycle includes ovulation, and stress, illness, travel, breastfeeding and weight change can delay it. Repeated cycles with no surge are worth discussing with a clinician.

**Positive but no pregnancy.** A positive test does not prove ovulation. A small share of surges are not followed by an egg being released. Pregnancy also depends on many other factors.

## Worked examples

**A regular 30-day cycle.** Your period starts on 3 March. Ovulation is expected 14 days before the next period, which is 19 March (cycle day 17). The testing window starts four days earlier, on day 13 (15 March), and stops two days after expected ovulation, on day 19 (21 March). If you have not had a positive yet, your best days to try are 17 to 19 March.

**Cycles that vary from 26 to 32 days.** The start day comes from your shortest cycle and the stop day from your longest. Here that gives day 9 to day 21, which is 13 days of testing. That is a long window, so the tool flags it. You may choose to test once a day at first, then twice a day once the line starts to darken.

**After a positive.** You get a clear positive on 19 March. Ovulation is most likely on 20 March, but could fall on the 19th or as late as the 21st. The 19th and 20th are your best days. You do not need to keep testing this cycle.

## Common mistakes

- **Counting from the wrong day one.** Day 1 is the first day of real bleeding, not light spotting before it.
- **Using a pregnancy test.** Pregnancy tests look for a different hormone. They cannot tell you when you will ovulate.
- **Reading the strip too late.** Lines can change or fade after the time in the leaflet. Read the result in the stated window and ignore it afterwards.
- **Judging one strip alone.** Compare each strip with the one from the day before. A line that gets darker day by day is more useful than a single reading.
- **Giving up after one cycle.** Timing, dilute urine and a late ovulation can all cause a miss. Adjust and try again.

## What can change your timing

Your cycle length can shift from month to month, and ovulation moves with it. Illness, stress, travel and changes in routine can push ovulation later. Cycles can also take a while to settle after stopping hormonal contraception, after a pregnancy or while breastfeeding, so the calendar start day may be less reliable at those times. In these cases, testing from a little earlier may help, and a clinician can advise if your cycles stay unpredictable.

## How accurate are ovulation tests?

They are good at detecting the surge when used correctly, and are more reliable than counting days. They cannot confirm that an egg was released or that you can get pregnant. Accuracy falls with very dilute urine, a mistimed test, irregular cycles, PCOS and some medicines, so read results alongside your cycle dates and body signs.

## When to see a doctor

- You are under 35 and have been trying for a year without success, or 35 or older and trying for six months. Go sooner if your periods are very irregular or absent, or you have known conditions such as endometriosis.
- Your cycles are shorter than 21 days or longer than 35 days.
- You have had no surge for two or more cycles.
- You have signs of PCOS, such as irregular periods, excess facial or body hair or acne.
- You have pelvic pain with periods or sex.

## Wherever you live

Ovulation strips are sold in many pharmacies and online, and prices vary. Cheap strips work well if you follow the leaflet. Keep them dry and in a cool place, because heat and humidity can damage them. Check the expiry date. A clinic can run a progesterone blood test if you want to confirm ovulation.`,
    },
    es: {
      slug: 'calculadora-prueba-de-ovulacion-pico-lh',
      title: 'Prueba de ovulación: cuándo hacerla y pico de LH',
      h1: 'Calculadora de prueba de ovulación y pico de LH',
      description: 'Calcula cuándo empezar las pruebas de ovulación, cuándo ovulas tras un positivo y qué significan una línea tenue, varios positivos o ningún pico.',
      intro: 'Escribe la duración de tu ciclo para ver qué día empezar a usar las tiras de ovulación (LH) y durante cuánto tiempo. Si ya tienes un positivo, indica la fecha para ver cuándo es probable que ovules y cuáles son tus mejores días. También puedes consultar qué puede significar una línea tenue, varios positivos seguidos o la ausencia de pico.',
      faqs: [
        { q: '¿Cuándo debo empezar a hacer las pruebas de ovulación?', a: 'Una regla habitual es empezar el día del ciclo que resulta de restar 17 a la duración de tu ciclo. En un ciclo de 28 días, es el día 11. Si tus ciclos varían, cuenta a partir de tu ciclo reciente más corto. El prospecto de tu kit da la indicación exacta para tu marca.' },
        { q: '¿Cuánto tiempo después de un positivo se ovula?', a: 'La ovulación suele llegar unas 24 a 36 horas después de que empieza el pico de LH, y a veces hasta 48 horas después. Por eso el día del positivo y el día siguiente son tus mejores días para buscar un embarazo.' },
        { q: '¿Qué significa una línea tenue en una prueba de ovulación?', a: 'Normalmente significa que hay algo de LH, lo cual es normal, pero que el pico no ha empezado. Cuenta la prueba como positiva solo cuando la línea de prueba sea tan oscura como la línea de control, o más, o cuando una prueba digital muestre el símbolo de positivo. Sigue haciendo pruebas.' },
        { q: '¿Por qué mis pruebas de ovulación salen positivas varios días?', a: 'El pico puede durar de dos a tres días, y en algunos ciclos la LH se mantiene elevada más tiempo. Con el síndrome de ovario poliquístico (SOP) la LH suele estar alta todo el mes, así que las tiras pueden verse positivas sin que haya ovulación. Algunos medicamentos, un embarazo reciente y la perimenopausia también pueden dar positivos.' },
        { q: '¿Puedo tener un positivo y no ovular?', a: 'Sí. A veces el cuerpo inicia un pico de LH pero no se libera el óvulo. Otras señales de ovulación, como el flujo elástico o una subida de la temperatura al despertar, pueden darte más confianza. Un análisis de progesterona en sangre una semana antes de la regla puede confirmar la ovulación.' },
        { q: '¿Qué hago si nunca me sale un positivo?', a: 'Un ciclo sin positivo es frecuente por el momento elegido, la orina diluida o una ovulación tardía. Si ocurre durante dos o más ciclos, o tus reglas están muy separadas o no aparecen, habla con un médico. Causas como el SOP y los problemas de tiroides son habituales y se pueden tratar.' },
        { q: '¿A qué hora del día es mejor hacer la prueba?', a: 'La mayoría de los kits funcionan a cualquier hora, pero a menudo se aconseja entre media mañana y primera hora de la noche, porque la LH suele aparecer más tarde en la orina. Hazla más o menos a la misma hora cada día y evita beber mucho en las dos horas previas.' },
        { q: '¿Puedo usar las pruebas de ovulación para evitar un embarazo?', a: 'No. Los espermatozoides pueden sobrevivir varios días antes de la ovulación y las pruebas pueden pasar por alto un pico. Usa un método anticonceptivo fiable si quieres evitar un embarazo.' },
        { q: '¿Debo seguir haciendo pruebas después de un positivo?', a: 'Normalmente no. Cuando tienes un positivo claro, el pico ha empezado y se espera la ovulación en unos dos días. Guarda las tiras que te queden para el próximo ciclo y sigue el prospecto de tu kit si da otra indicación.' },
        { q: '¿Puedo hacer la prueba con la primera orina de la mañana?', a: 'Muchos prospectos aconsejan evitarla, porque la LH suele aparecer en la orina más tarde y la primera orina puede no captar el pico. Algunas marcas sí recomiendan hacerla por la mañana, así que sigue las instrucciones de tu kit.' },
      ],
      cta: '¿No sabes cómo leer tu prueba? Envía una foto a Ava en Telegram: te ayuda a interpretarla y te recuerda cuándo empezar a hacer las pruebas.',
      article: `## Qué hace esta calculadora de pruebas de ovulación

Una prueba de ovulación, también llamada prueba de LH o test de predicción de la ovulación, analiza tu orina en busca de hormona luteinizante (LH). Unos días antes de que se libere un óvulo, la LH sube con fuerza. A ese aumento brusco se le llama pico de LH. Una prueba positiva te avisa de que el pico ha empezado y de que la ovulación está cerca.

Esta herramienta responde a las tres preguntas más habituales:

- ¿Qué día debo empezar a hacer las pruebas y durante cuántos días?
- Tengo un positivo: ¿cuándo voy a ovular y cuáles son mis mejores días?
- ¿Qué significa mi resultado cuando la línea es tenue, sigue saliendo positiva o nunca aparece?

## Cuándo empezar a hacer las pruebas de ovulación

Si empiezas demasiado pronto gastas tiras sin necesidad. Si empiezas demasiado tarde, puedes pasar por alto el pico. Una regla muy extendida, que usan varios fabricantes de kits, consiste en empezar el día del ciclo que resulta de restar 17 a la duración de tu ciclo. El día 1 es el primer día de sangrado real de tu regla, no el de un manchado previo.

- **Ciclo de 28 días:** empieza el día 11.
- **Ciclo de 32 días:** empieza el día 15.
- **Ciclo de 24 días:** empieza el día 7.

Si tus ciclos varían más de unos pocos días, calcula el inicio a partir de tu ciclo más corto de los últimos seis meses. Si todavía no sabes cuánto dura tu ciclo, anota al menos uno completo antes de comprar el kit. Como alternativa de emergencia, mucha gente empieza hacia el día 10, aunque con eso puede perderse un pico temprano.

La calculadora también muestra un día de fin: dos días después de la ovulación prevista o, si tus ciclos varían, después de tu ciclo más largo. Si llegas a esa fecha sin ningún positivo, normalmente puedes parar en ese ciclo y volver a intentarlo en el siguiente. 

## Cómo se calcula

La herramienta aplica una única regla estándar: la ovulación ocurre unos 14 días antes de la siguiente regla. Eso da el día 15 en un ciclo de 28 días y el día 22 en uno de 35, igual que la calculadora de ovulación de este sitio. La ventana de pruebas empieza cuatro días antes de ese día previsto, lo que equivale a la duración del ciclo menos 17.

Después de un positivo, el cálculo ya no depende del calendario sino del propio pico. La ovulación suele producirse unas 24 a 36 horas más tarde, y en algunas personas se acerca a las 48 horas. La herramienta te muestra el día más probable, el más temprano y el más tardío, y tus mejores días.

## Cómo hacer la prueba correctamente

- Lee primero el prospecto de tu kit. Las marcas difieren en sensibilidad y en lo que consideran un positivo.
- Haz la prueba más o menos a la misma hora cada día. Suele funcionar bien desde media mañana hasta primera hora de la tarde o la noche. Evita la primera orina de la mañana salvo que el prospecto diga lo contrario, porque la LH suele aparecer en la orina más tarde.
- Cuando la línea empiece a oscurecerse, haz la prueba dos veces al día para no perder el máximo.

## Cómo leer el resultado

**Positivo.** La línea de prueba es tan oscura como la línea de control, o más, o una prueba digital muestra el símbolo de positivo. Tu pico de LH ha empezado.

**Línea tenue.** Todo el mundo produce algo de LH, así que una línea clara es normal y significa que el pico aún no ha empezado. Sigue haciendo pruebas. Una línea tenue en una prueba de ovulación casi siempre indica LH de base, no que vayas a ovular ya.

**Sin línea.** Ese día no se detectó ningún pico.

**No válida.** Si no aparece la línea de control, la prueba no ha funcionado. Repítela con una nueva.

## Mejores días para buscar un embarazo

La ventana fértil dura unos seis días: los cinco anteriores a la ovulación y el día de la ovulación. El óvulo vive aproximadamente de 12 a 24 horas, pero los espermatozoides pueden sobrevivir varios días en el aparato genital femenino. Los días con más probabilidad son el día anterior a la ovulación y los dos previos, así que con un positivo ya estás en tus mejores días. Para buscar un embarazo, lo habitual es tener relaciones el día del positivo y el siguiente, o cada día o día por medio durante la ventana.

## Qué pueden significar los patrones poco habituales

**Varios positivos seguidos.** En un ciclo sano el pico puede durar de dos a tres días. Una racha más larga puede darse con el síndrome de ovario poliquístico (SOP), en la perimenopausia, con algunos medicamentos y tras un embarazo reciente, porque la hormona del embarazo (hCG) también puede activar algunas tiras.

**SOP.** Con el síndrome de ovario poliquístico la LH suele estar por encima del promedio, de modo que las tiras pueden verse positivas o casi positivas muchos días sin que se libere un óvulo. Fíjate en si hay una subida y una bajada claras, y complétalo con otras señales, como el moco cervical o un análisis de progesterona.

**Ningún pico.** Un ciclo sin pico es frecuente. El estrés, las enfermedades, los viajes, la lactancia y los cambios de peso pueden retrasar la ovulación. Si se repite varios ciclos, consúltalo con un profesional sanitario.

## Ejemplos resueltos

**Un ciclo regular de 30 días.** Tu regla empieza el 3 de marzo. La ovulación se espera 14 días antes de la siguiente regla: 30 menos 13 da el día 17 del ciclo, que es el 19 de marzo. La ventana de pruebas empieza cuatro días antes, el día 13 (15 de marzo), y termina dos días después de la ovulación prevista, el día 19 (21 de marzo). Si todavía no has tenido un positivo, tus mejores días para intentarlo son del 17 al 19 de marzo.

**Ciclos que varían entre 26 y 32 días.** El día de inicio sale del ciclo más corto y el de fin del más largo. Con 29 días como ciclo habitual, el inicio es el día 9 (por el ciclo de 26) y el final el día 21 (por el de 32). Son 13 días de pruebas. Es una ventana larga, y por eso la herramienta te lo advierte. Puedes hacer una prueba al día al principio y dos al día cuando la línea empiece a oscurecerse.

**Después de un positivo.** Obtienes un positivo claro el 19 de marzo. Lo más probable es que ovules el 20, aunque podría ser el 19 o incluso el 21. Los mejores días son el 19 y el 20. No hace falta seguir con las pruebas ese ciclo.

## Errores y mitos frecuentes

- **Contar desde un día 1 equivocado.** El día 1 es el primer día de sangrado real, no el de un ligero manchado.
- **Usar una prueba de embarazo.** Busca otra hormona y no te dice cuándo vas a ovular.
- **Usarlas para evitar un embarazo.** No sirven: los espermatozoides sobreviven varios días antes de la ovulación.

## Cuándo consultar con un profesional

- Tienes menos de 35 años y llevas un año intentando un embarazo sin éxito, o tienes 35 o más y llevas seis meses. Consulta antes si tus reglas son muy irregulares o no aparecen, o si tienes una afección conocida como la endometriosis.
- Tus ciclos duran menos de 21 días o más de 35.
- Llevas dos o más ciclos sin ningún pico.
- Tienes signos de SOP, como reglas irregulares, vello excesivo en la cara o el cuerpo, o acné.

Busca atención urgente si tienes dolor intenso en la parte baja del abdomen, sangrado muy abundante, desmayos o fiebre.

## Límites de esta herramienta

El cálculo usa promedios y la regla de que la ovulación ocurre unos 14 días antes de la regla siguiente. No ve tus hormonas, no confirma la ovulación y no sabe si tu ciclo de este mes será distinto. Trata cada fecha como una estimación y confía más en el resultado de la prueba que en el calendario. No es un consejo médico ni un diagnóstico, y no sirve como método anticonceptivo.

## Tu privacidad

Los datos que escribes, como la duración de tu ciclo o las fechas de tu regla y de tu prueba, se quedan en tu navegador mientras usas la página. No se guardan, no se envían a ningún servidor y no aparecen en la dirección de la página.`,
    },
  },
};
