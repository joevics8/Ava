import type { Tool } from '../types';

export const tool: Tool = {
  id: 'bbt-ovulation-checker',
  category: 'cycle',
  related: ['ovulation-calculator', 'irregular-cycle-predictor', 'period-calculator', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'bbt-ovulation-checker',
      title: 'BBT Ovulation Checker: Read Your Chart',
      h1: 'BBT Ovulation Checker',
      description: 'Enter your morning temperatures to find the BBT shift that confirms ovulation, see a chart and learn what the three over six rule means. Free and private.',
      intro: 'Paste your daily morning temperatures, in Celsius or Fahrenheit, and the tool looks for the sustained rise that follows ovulation. It draws your chart and estimates the likely ovulation day. Remember that BBT confirms ovulation after it has happened and does not predict it.',
      faqs: [
        { q: 'How do I know if I ovulated from my BBT chart?', a: 'Look for a rise that stays up. Ovulation is likely when three or more readings in a row sit above the highest of the previous six, with the third at least 0.2 °C (about 0.4 °F) higher. The temperature usually stays raised until your next period.' },
        { q: 'How many days after ovulation does BBT rise?', a: 'The rise usually shows within one to two days of ovulation, so the day before the first high reading is the most likely ovulation day. It can be off by a day either way, which is why BBT is an estimate and not an exact date.' },
        { q: 'Can BBT predict ovulation?', a: 'No. The temperature only rises after the egg has been released, when the most fertile days have already passed. BBT is useful for confirming that ovulation happened and for learning your pattern over several cycles.' },
        { q: 'Why is my temperature not rising?', a: 'It may not have risen yet, you may not have ovulated this cycle, or the readings may be unreliable because of a late waking time, poor sleep, alcohol, illness or a thermometer that is not precise. One flat chart is not a diagnosis, but repeated flat charts are worth discussing with a doctor.' },
        { q: 'How should I take my basal body temperature?', a: 'Use the same thermometer and the same route (usually the mouth) every morning, before you get out of bed, eat, drink or talk, after at least 3 to 4 hours of sleep. Start on the first day of your period and note anything unusual.' },
        { q: 'What temperature rise counts as ovulation?', a: 'Most people see a rise of about 0.2 to 0.5 °C (roughly 0.4 to 1 °F) that lasts. Your own numbers vary, so what matters is a sustained step up from your own earlier readings, not a particular number.' },
        { q: 'Does alcohol or being ill affect BBT?', a: 'Yes. A fever, a night of drinking, a very short night, travel across time zones and some medicines can all raise or lower a reading. Mark those days with an asterisk and the tool leaves them out rather than letting them distort your coverline.' },
        { q: 'If my temperature stays high, am I pregnant?', a: 'Temperatures that stay raised for 18 days or more after the rise can be an early sign of pregnancy. A pregnancy test will tell you; a high chart alone does not.' },
      ],
      cta: 'Ava, the Telegram bot, can help you keep track of your cycle and your daily readings.',
      article: `## What the BBT ovulation checker does

Basal body temperature (BBT) is your lowest resting temperature, taken first thing in the morning. After ovulation, the hormone progesterone raises it slightly, and it stays up until your next period. This tool reads your list of daily temperatures, looks for that step up, and shows it on a simple chart.

It returns a likely ovulation day, the coverline it used, how big the rise was, and plain notes on how much to trust the result.

## How to use it

1. Choose Celsius or Fahrenheit.
2. Type or paste one reading per day, starting on day 1 of your period. Use new lines, spaces or commas, and a full stop for decimals.
3. Type a dash (-) for a day you did not measure.
4. Put an asterisk after a reading affected by illness, alcohol, a poor night or a very different waking time, for example 36.9*.
5. Press the button. You can enter up to 45 days.

Nothing you type is sent anywhere. It stays in your browser.

## How to take a useful reading

BBT is a very small signal, so routine matters more than the thermometer's price.

- Measure at about the same time every morning, after at least 3 to 4 hours of unbroken sleep.
- Do it before you sit up, drink, eat or talk.
- Use the same thermometer and the same place, usually the mouth.
- A digital thermometer that shows two decimal places in Celsius (or one in Fahrenheit) makes the pattern easier to see.
- Track for at least three cycles. One chart shows you very little about your pattern.

## The three over six rule

The method here is the "three over six" rule used in fertility awareness teaching.

1. Take the six readings before a possible rise and find the highest. That is your coverline.
2. If the next three readings are all above the coverline, and the third is at least 0.2 °C (about 0.4 °F) above it, the shift is confirmed.
3. If the third is above the coverline but not by 0.2 °C, a fourth reading above the coverline confirms it.

The estimated ovulation day is the day before the first higher reading, with a likely range of up to two days earlier. Ovulation does not leave a precise mark on the chart, which is why the tool gives a day and a range.

Days you mark as disturbed, or leave blank, are never guessed. They are left out when the coverline is set, and a missing day inside the rise stops the rule from being met.

## BBT confirms ovulation after the fact

This is the most important limit. The temperature rises after ovulation. By the time you can see a shift, the egg has been and gone, and your most fertile days are behind you. That means:

- BBT cannot tell you when to have sex in the current cycle.
- It can show you, over several months, roughly where in the cycle you tend to ovulate, which helps you time sex in later cycles.
- It is not a safe way to prevent pregnancy on its own. Sperm can survive up to five days, so you can conceive from sex before the rise.

If you want to know ovulation is close, ovulation predictor kits, cervical mucus changes and the ovulation calculator give earlier signals.

## Using your chart over time

One cycle tells you little, but three or four start to show a pattern. Note the day of the shift in each cycle. If it lands on a similar day each time, you can guess roughly when ovulation is due next, and then confirm it with ovulation test strips or cervical mucus. If the day moves around by a week or more, your cycles may be irregular, and the irregular cycle predictor will give you a wider window.

A short gap between the rise and your next period, under about 10 days, is worth mentioning to a doctor if it happens cycle after cycle and you are trying to conceive.

## Why your chart might look messy

A good chart has a lower phase, a clear step up, and a higher phase. Real charts are often untidy, and that is normal.

- **Illness or fever** raises readings for a few days.
- **Alcohol** the night before can push a reading up and disturb sleep.
- **Short or broken sleep, stress and shift work** add noise.
- **Different waking times** matter: temperature rises through the early morning.
- **Travel across time zones** and some medicines, including some hormonal treatments, change the pattern.
- **Missing days** make the coverline less reliable. Several gaps close to the rise can hide a real shift.

If the tool reports no clear shift, that does not mean you did not ovulate. It means this chart does not show it clearly. The rise may not have happened yet, it may be small, or the data may be too patchy.

## How accurate is it?

BBT is a reasonable way to confirm ovulation in people with fairly regular cycles who measure consistently, but it is not exact. The rise can be off by a day or two, some people have a gradual rather than a sharp rise, and some ovulating people have charts that are very hard to read.

BBT can be a poor choice shortly after having a baby, while breastfeeding, after stopping hormonal contraception, around a first period, approaching menopause, or with very irregular cycles or polycystic ovary syndrome. Charts from those times are harder to interpret.

This tool is a reading aid. It cannot diagnose a fertility problem or confirm that you have a healthy cycle.

## What is normal?

- Before ovulation, morning temperatures are often around 36.1 to 36.4 °C (97 to 97.6 °F), though your own baseline may be a little higher or lower.
- After ovulation they typically rise by about 0.2 to 0.5 °C (0.4 to 1 °F) and stay up for roughly 10 to 16 days.
- Your temperature drops again a day or two before your period if you are not pregnant.
- If it stays high for 18 days or more, take a pregnancy test.

The exact numbers matter less than the step up from your own earlier readings.

## When to see a doctor

Speak to a doctor or a pharmacist if:

- you have no periods for 3 months or longer, or your cycles are very irregular
- your chart shows no shift over several cycles and you want to conceive
- you have been trying for a pregnancy for 12 months (or 6 months if you are 35 or older) without success
- you have pain, very heavy bleeding or bleeding between periods
- you have a persistent fever or feel unwell, which is a reason to seek care, not to chart

A fertility clinic can check ovulation with blood tests for progesterone and ultrasound, which are more reliable than temperature.

## Wherever you live

A basal thermometer is not essential. A reliable digital thermometer works, though it should show at least one decimal place. In hot weather, a warm room, fever from malaria or other infections, or a night without electricity can all change readings, so mark those days with an asterisk. If you have a fever, getting it checked matters more than the chart.`,
    },
    es: {
      slug: "temperatura-basal-ovulacion-grafica",
      title: "Temperatura basal y ovulación: tu gráfica",
      h1: "Comprobador de ovulación por temperatura basal",
      description: "Introduce tus temperaturas matutinas y descubre el cambio de temperatura basal que confirma la ovulación, con gráfica. Gratis y privado.",
      intro: "Pega tus temperaturas de cada mañana, en Celsius o Fahrenheit, y la herramienta busca la subida sostenida que sigue a la ovulación. Dibuja tu gráfica de temperatura basal y estima el día probable de ovulación. Recuerda que confirma la ovulación cuando ya ha ocurrido y no la predice.",
      faqs: [
        { q: "¿Cómo saber si ovulé con mi gráfica de temperatura basal?", a: "Busca una subida que se mantenga. La ovulación es probable cuando tres o más lecturas seguidas quedan por encima de la más alta de las seis anteriores, y la tercera la supera al menos en 0,2 °C (unos 0,4 °F). La temperatura suele seguir elevada hasta tu próxima regla." },
        { q: "¿Cuántos días después de la ovulación sube la temperatura basal?", a: "La subida suele notarse en uno o dos días tras la ovulación, así que el día anterior a la primera lectura alta es el más probable. Puede variar un día en cualquier sentido, por eso es una estimación y no una fecha exacta." },
        { q: "¿La temperatura basal puede predecir la ovulación?", a: "No. La temperatura solo sube después de que se libera el óvulo, cuando los días más fértiles ya han pasado. Sirve para confirmar que hubo ovulación y para conocer tu patrón a lo largo de varios ciclos." },
        { q: "¿Por qué no me sube la temperatura?", a: "Puede que aún no haya subido, que no hayas ovulado en este ciclo o que las lecturas no sean fiables por despertarte a horas distintas, dormir mal, tomar alcohol, estar enferma o usar un termómetro poco preciso. Una gráfica plana no es un diagnóstico, pero si se repite conviene comentarlo con un médico." },
        { q: "¿Cómo debo tomarme la temperatura basal?", a: "Usa el mismo termómetro y la misma vía (normalmente la boca) cada mañana, antes de levantarte, comer, beber o hablar, tras al menos 3 o 4 horas de sueño. Empieza el primer día de tu regla y anota cualquier circunstancia rara." },
        { q: "¿Qué subida de temperatura indica ovulación?", a: "La mayoría de las personas ve una subida de unos 0,2 a 0,5 °C (aproximadamente 0,4 a 1 °F) que se mantiene. Los valores varían de una persona a otra, así que importa el escalón sostenido respecto a tus lecturas anteriores, no una cifra concreta." },
        { q: "¿El alcohol o estar enferma afectan a la temperatura basal?", a: "Sí. La fiebre, una noche de copas, dormir muy poco, viajar entre husos horarios y algunos medicamentos pueden subir o bajar una lectura. Marca esos días con un asterisco y la herramienta los deja fuera en lugar de dejar que distorsionen tu línea de cobertura." },
        { q: "Si mi temperatura sigue alta, ¿estoy embarazada?", a: "Si las temperaturas se mantienen elevadas 18 días o más tras la subida, puede ser una señal temprana de embarazo. Lo confirma una prueba de embarazo; una gráfica alta por sí sola no lo hace." },
      ],
      cta: "Ava, el bot de Telegram, puede ayudarte a seguir tu ciclo y tus lecturas diarias.",
      article: `## Qué hace esta herramienta de temperatura basal

La temperatura basal es la temperatura más baja de tu cuerpo en reposo, la que tienes al despertar. Después de la ovulación, la hormona progesterona la sube un poco y se mantiene algo más alta hasta la siguiente regla. Esta herramienta lee la lista de temperaturas que le des, busca ese escalón y lo dibuja en una gráfica de temperatura basal sencilla.

Si te preguntas cómo saber si ovulé, aquí tienes una forma de comprobarlo a posteriori: te indica el día más probable de ovulación, la línea de cobertura que usó, cuánto subió la temperatura y unas notas sobre lo fiable que es el resultado.

## Cómo se usa

1. Elige grados Celsius o Fahrenheit.
2. Escribe o pega una lectura por día, empezando el día 1 de tu regla. Puedes separarlas con saltos de línea, espacios o comas, y usar un punto para los decimales (36.45, no 36,45).
3. Escribe un guion (-) en los días que no mediste.
4. Pon un asterisco detrás de una lectura afectada por enfermedad, alcohol, una mala noche o una hora de despertar muy distinta, por ejemplo 36.9*.
5. Pulsa el botón. Puedes introducir hasta 45 días, es decir, un ciclo cada vez.

## Cómo tomar una lectura útil

La temperatura basal es una señal muy pequeña, así que la rutina pesa más que el precio del termómetro.

- Mide más o menos a la misma hora cada mañana, tras al menos 3 o 4 horas de sueño seguido.
- Hazlo antes de incorporarte, beber, comer o hablar.
- Usa siempre el mismo termómetro y el mismo sitio, normalmente la boca.
- Anota al menos tres ciclos. Una sola gráfica dice muy poco sobre tu patrón.

## La regla de tres sobre seis

El método de la herramienta es la regla de "tres sobre seis", que se enseña en los métodos de conciencia de la fertilidad.

1. Toma las seis lecturas anteriores a una posible subida y busca la más alta. Esa es tu línea de cobertura.
2. Si las tres lecturas siguientes están por encima de esa línea y la tercera la supera al menos en 0,2 °C (unos 0,4 °F), el cambio queda confirmado.
3. Si la tercera está por encima, pero sin llegar a 0,2 °C, hace falta una cuarta lectura también por encima.

El día estimado de ovulación es el anterior a la primera lectura alta, con un margen probable de hasta dos días antes. La ovulación no deja una marca exacta en la gráfica, por eso se da un día y un rango.

Los días que marcas como alterados o dejas vacíos nunca se rellenan por suposición. Se excluyen al fijar la línea de cobertura, y un hueco dentro de la subida puede impedir que la regla se cumpla.

## Un ejemplo con números

Imagina que en los días 9 a 14 de tu gráfica registras 36.30, 36.40, 36.35, 36.45, 36.40 y 36.35 °C. La más alta es 36.45, así que tu línea de cobertura es 36,45 °C (97,61 °F).

Los días 15, 16 y 17 anotas 36.60, 36.70 y 36.75 °C. Las tres superan 36,45. Para la tercera, 36,45 + 0,20 = 36,65, y 36,75 es mayor, así que la regla se cumple el día 17.

La primera lectura alta es el día 15, por lo que la ovulación fue más probable el día 14, con un rango entre el día 13 y el 15. La subida media es (36,60 + 36,70 + 36,75) / 3 = 36,68, y 36,68 − 36,45 da unos 0,23 °C. Todo encaja con una subida sostenida.

## La temperatura basal confirma, no predice

Este es el límite más importante. La temperatura sube después de ovulación. Cuando puedes ver el cambio, el óvulo ya se ha liberado y tus días más fértiles han pasado. Eso implica varias cosas:

- La gráfica no te dice cuándo tener relaciones en el ciclo actual para buscar un embarazo.
- Con varios meses de datos, sí puede mostrarte en qué zona del ciclo sueles ovular, lo que ayuda a planificar los siguientes ciclos.
- No es un método fiable para evitar un embarazo por sí solo. Los espermatozoides pueden sobrevivir hasta cinco días, así que puedes concebir por una relación anterior a la subida.

Si quieres saber que la ovulación está cerca, los test de ovulación, los cambios en el moco cervical y la calculadora de ovulación dan señales más tempranas.

## Cómo usar tu gráfica a lo largo del tiempo

Un ciclo dice poco, pero tres o cuatro empiezan a mostrar un patrón. Anota el día del cambio en cada ciclo. Si cae en fechas parecidas, puedes calcular aproximadamente cuándo toca la próxima ovulación y confirmarla con tiras de ovulación o con el moco cervical. Si el día se mueve una semana o más, tus ciclos pueden ser irregulares, y el predictor de ciclos irregulares te dará una ventana más amplia.

## Por qué tu gráfica puede verse desordenada

Una gráfica ideal tiene una fase baja, un escalón claro y una fase alta. Las gráficas reales suelen ser menos limpias, y eso es normal.

- **La enfermedad o la fiebre** suben las lecturas durante unos días.
- **El alcohol** la noche anterior puede subir la lectura y alterar el sueño.
- **Despertarse a horas distintas** influye, porque la temperatura sube a lo largo de la madrugada.
- **Los días sin medir** hacen menos fiable la línea de cobertura. Varios huecos cerca de la subida pueden ocultar un cambio real.

Si la herramienta dice que no hay un cambio claro, no significa que no hayas ovulado. Significa que esta gráfica no lo muestra con claridad. Puede que la subida aún no haya ocurrido, que sea pequeña o que los datos estén demasiado incompletos.

## Errores y mitos frecuentes

- **"Mi temperatura subió un día, así que ya ovulé."** Una lectura alta aislada no basta. Hace falta una subida que se mantenga varios días.
- **"Puedo usarla para saber cuándo ovular este mes."** La temperatura basal confirma después; no anticipa.
- **"Todas las gráficas tienen un escalón nítido."** Muchas personas tienen subidas graduales o gráficas difíciles de leer, incluso cuando ovulan.
- **"Si no hay subida, no ovulo."** Un ciclo plano no es un diagnóstico. Si se repite en varios ciclos, merece una conversación con un profesional.

## Qué tan precisa es

Es una forma razonable de confirmar la ovulación en personas con ciclos bastante regulares que miden con constancia, pero no es exacta. La subida puede variar uno o dos días, algunas personas tienen un aumento gradual y otras ovulan con gráficas muy difíciles de interpretar.

## Qué valores son habituales

- Antes de la ovulación, las temperaturas de la mañana suelen rondar los 36,1 a 36,4 °C (97 a 97,6 °F), aunque tu base puede ser algo más alta o más baja.
- Después de la ovulación suelen subir entre 0,2 y 0,5 °C (0,4 a 1 °F) y mantenerse así unos 10 a 16 días.
- Si no hay embarazo, la temperatura baja uno o dos días antes de la regla.
- Si se mantiene alta 18 días o más, conviene hacer una prueba de embarazo.

## Cuándo consultar con un profesional

Habla con un médico o un farmacéutico si:

- llevas 3 meses o más sin regla, o tus ciclos son muy irregulares,
- tu gráfica no muestra cambio durante varios ciclos y quieres quedarte embarazada,
- llevas 12 meses buscando un embarazo (o 6 meses si tienes 35 años o más) sin éxito,
- tienes dolor, sangrado muy abundante o sangrado entre reglas,
- tienes fiebre persistente o te encuentras mal, lo cual es motivo para buscar atención, no para seguir midiendo.

Una clínica de fertilidad puede comprobar la ovulación con análisis de progesterona y ecografías, que son más fiables que la temperatura.

## Límites de esta herramienta

Esta herramienta es una ayuda de lectura. No puede diagnosticar un problema de fertilidad ni confirmar que tu ciclo sea sano.

## Tu privacidad

Lo que escribes se queda en tu navegador mientras usas la página. No se guarda en ningún servidor ni se envía a ninguna parte, y al cerrar o recargar la página desaparece.`,
    },
  },
};
