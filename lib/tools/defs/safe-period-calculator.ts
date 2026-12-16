import type { Tool } from '../types';

export const tool: Tool = {
  id: 'safe-period-calculator',
  category: 'cycle',
  related: ['ovulation-calculator', 'irregular-cycle-predictor', 'period-calculator', 'emergency-contraception-window'],
  text: {
    en: {
      slug: 'safe-period-calculator',
      title: 'Safe Period Calculator: Safe Days and Their Limits',
      h1: 'Safe Period Calculator',
      description: 'Work out your likely fertile and lower-risk days from your cycle history, and see honestly why the calendar method is not reliable contraception.',
      intro: 'Enter your last few cycle lengths and the start of your last period to see which days are most likely to be fertile. The calendar method is not reliable contraception, so this tool also shows how it performs, who it may suit and what to use instead.',
      faqs: [
        { q: 'Is there really a safe period in the menstrual cycle?', a: 'There are days when pregnancy is less likely, but no day is completely safe. Ovulation can come earlier or later than expected, and sperm can survive for up to 5 days. For this reason the days before ovulation also carry a risk.' },
        { q: 'How reliable is the calendar method for avoiding pregnancy?', a: 'Not very. The NHS says about 24 in 100 women using fertility awareness get pregnant in a year with typical use. The CDC gives about 13 in 100 for the Standard Days Method, and a review in the BMJ pooled calendar-rhythm users at about 15 in 100.' },
        { q: 'Can I use the safe period method with irregular periods?', a: 'No. If your cycles vary by more than about a week, or you often have cycles shorter than 26 or longer than 32 days, the fertile days cannot be predicted. The NHS says fertility awareness does not suit irregular periods. Use another method.' },
        { q: 'Which days am I most likely to get pregnant?', a: 'The fertile window is about 6 days: the 5 days before ovulation and the day of ovulation. Ovulation usually happens about 14 days before the next period, so in a 28-day cycle that is roughly days 9 to 14.' },
        { q: 'Can I get pregnant just after my period?', a: 'Yes, especially with a short cycle. If you ovulate soon after bleeding stops, sperm from sex at the end of your period can still be alive. This is one reason the calendar method fails.' },
        { q: 'Does the safe period method protect against STIs?', a: 'No. Only condoms reduce the risk of sexually transmitted infections, including HIV. If you are not in a relationship where you both have recent test results, use a condom every time.' },
        { q: 'What if I had sex on a fertile day and do not want to be pregnant?', a: 'Emergency contraception works best the sooner it is used. A copper IUD can be fitted up to 5 days after sex, and emergency pills work for up to 3 or 5 days depending on the type. A pharmacist or clinic can help.' },
        { q: 'What are better ways to avoid pregnancy?', a: 'Implants, IUDs and the injection are the most effective, with fewer than 1 in 100 pregnancies a year for implants and IUDs. The pill, condoms and other methods work well when used every time. A pharmacist or clinic can help you choose.' },
      ],
      cta: 'Ava can help you track your cycle and talk through contraception options in private.',
      article: `## What the safe period calculator does

Enter the length of your last few menstrual cycles and the first day of your last period. The tool shows which cycle days are most likely to be fertile, and the calendar dates for the next few cycles.

It uses the calendar method, also called the rhythm method. This is a simple form of fertility awareness: you predict ovulation from past cycles and avoid unprotected sex on the days around it.

Please read this first: **the calendar method is not reliable contraception.** The "safe days" are best described as days when pregnancy is less likely, not days when it cannot happen.

## How reliable is the safe period method?

The figures below show how many women out of 100 get pregnant in the first year of use.

| Source | Typical use |
|---|---|
| NHS, fertility awareness | About 24 in 100 |
| CDC, Standard Days Method | About 13 in 100 |
| BMJ review, calendar rhythm users | About 15 in 100 |
| BMJ review, range for other fertility awareness methods | About 10 to 34 in 100 |

The NHS says that fertility awareness is between 91% and 99% effective when it is followed correctly every time. In everyday life, though, it is only about 76% effective. Most people do not follow it perfectly: cycles change, sex is not always planned and counting days is easy to get wrong.

For comparison, the contraceptive pill leads to about 7 pregnancies in 100 with typical use, and implants and IUDs to fewer than 1 in 100.

## How to use it

1. Work out your cycle lengths. Count from day 1 of one period (the first day of bleeding) to day 1 of the next. A phone note or calendar is enough.
2. Enter at least 3 cycles. Six or more gives a fairer picture, and 12 is better still.
3. Enter the first day of your most recent period.
4. Read the warnings first. They tell you whether the method fits your cycles at all.

If the tool says your cycles are irregular or outside the usual range, believe it. The dates are then shown only so you can see why they cannot be trusted.

## What is a normal cycle?

A cycle is usually 21 to 35 days, and many adults have cycles that vary by a few days from month to month. A difference of up to about a week between your shortest and longest cycle is common. Teenagers, people close to menopause and women after having a baby often have more variation. If your cycles are often shorter than 21 days or longer than 35, or your periods stop for months, it is worth asking a clinician, as it can have a medical cause such as polycystic ovary syndrome or a thyroid problem.

## How the calculation works

The classic Ogino-Knaus rule uses your own cycle history:

- **First fertile day** = your shortest cycle minus 18.
- **Last fertile day** = your longest cycle minus 11.

The days of your cycle are counted from the first day of bleeding as day 1. For example, with cycles between 26 and 32 days, the fertile days run from day 8 to day 21.

The rule works because ovulation happens about 12 to 16 days before the next period. It allows for sperm that can live up to 5 days and for an egg that survives about a day.

This tool also applies the CDC Standard Days Method, which treats days 8 to 19 as fertile for people with cycles of 26 to 32 days. If your cycles fit, it will never show a window narrower than that. For future cycles the window gets wider, because your next period could start earlier or later than average.

## Who might the calendar method suit?

The calendar method is a poor choice for avoiding pregnancy. It may work for people who:

- Have regular cycles of 26 to 32 days, with at least 6 months of records.
- Would accept a pregnancy if it happened, for example because they want to space children and have no strong reason to avoid one.
- Cannot use hormonal methods for religious, cultural or health reasons, and will use condoms or abstain on fertile days.
- Are ready to track every cycle and avoid sex or use condoms for around 12 days each month.

It may also help people who are trying to conceive, because it shows when to have sex. The ovulation calculator is better for that.

## Who should not use it

Do not rely on this method if:

- Your cycles are irregular. The NHS says fertility awareness is not suitable with irregular periods.
- Two or more of your cycles in a year are shorter than 26 or longer than 32 days.
- You are within the first months after having a baby, while breastfeeding or after stopping hormonal contraception, because cycles are unpredictable.
- You are in your teens or approaching menopause, when cycles often change.
- You have a medical reason to avoid pregnancy, or you take medicines that could harm a baby.
- You need protection from sexually transmitted infections.

## Why the days can be wrong

- Ovulation does not happen on the same day in every cycle, even when your period is regular.
- Illness, stress, travel and weight change can all delay ovulation.
- Sperm survive for up to 5 days, so sex before the fertile days can still cause pregnancy.
- Cycle length from a few months ago may not predict the next one.

## Safe days in plain terms

When people search for safe days, they usually mean the days of the cycle when pregnancy is least likely. The calendar method estimates them from your past cycle lengths. It marks a fertile window of about six days around ovulation, and the days before and after are called safe days. Notice the word estimate. Ovulation can move, sperm can survive for several days, and one stressful month can shift everything.

That is why a safe days calculator works best for people who have regular cycles, track every month and would accept a pregnancy if it happened. If you need strong protection, the calendar method on its own is a weak choice. A condom, a hormonal method or a coil is far more reliable, and a pharmacist can talk you through them.

## Better options

If you want to avoid pregnancy, the most dependable choices are implants, IUDs and the injection. The pill, patch and ring also work well. Condoms protect against infections and can be combined with any other method. If you want to stay hormone-free, a copper IUD is an option, and a clinician can talk through every choice with you.

If you still want to use fertility awareness, ask a trained teacher. Methods that track temperature and cervical mucus, taught properly, can work better than counting days. The NHS notes that it takes 2 to 3 cycles to learn them, and you should use condoms while you learn.

## If you had sex on a fertile day

Emergency contraception reduces the chance of pregnancy and works best the sooner it is taken. A copper IUD works for up to 5 days. Pills work for up to 3 or 5 days depending on the type. If your next period is late, take a pregnancy test.

## When to see a doctor or pharmacist

- Your periods are irregular or have stopped.
- You want help choosing contraception.
- You had unprotected sex and need emergency contraception.
- You may be pregnant, or you are worried about infection.

## Wherever you live

Condoms and many other methods can be bought without a prescription at pharmacies, and family planning clinics offer implants, IUDs and injections. Ask what is available near you. Many places offer them free or at low cost.

## Limits of this tool

It uses averages and your past cycles. It cannot see your hormones or confirm ovulation, so treat every date as a guess. It is general information, not medical advice.`,
    },
    es: {
      slug: 'calculadora-dias-seguros-metodo-del-calendario',
      title: 'Calculadora de días seguros y método del calendario',
      h1: 'Calculadora de días seguros',
      description: 'Calcula tus días fértiles y de menor riesgo con tu historial de ciclos y descubre por qué el método del calendario no es un anticonceptivo fiable.',
      intro: 'Escribe la duración de tus últimos ciclos y el inicio de tu última regla para ver qué días tienen más probabilidad de ser fértiles. El método del calendario no es un anticonceptivo fiable, así que esta herramienta también muestra cómo funciona, a quién puede servirle y qué usar en su lugar.',
      faqs: [
        { q: '¿Existen realmente días seguros en el ciclo menstrual?', a: 'Hay días en los que un embarazo es menos probable, pero ninguno es completamente seguro. La ovulación puede adelantarse o retrasarse y los espermatozoides pueden sobrevivir hasta 5 días. Por eso también los días previos a la ovulación tienen riesgo.' },
        { q: '¿Qué fiabilidad tiene el método del calendario para evitar un embarazo?', a: 'Poca. El NHS indica que unas 24 de cada 100 mujeres que usan la conciencia de la fertilidad se quedan embarazadas en un año con el uso habitual. Los CDC dan unas 13 de cada 100 para el método de los días estándar, y una revisión del BMJ situó a las usuarias del método del calendario en unas 15 de cada 100.' },
        { q: '¿Puedo usar el método de los días seguros con reglas irregulares?', a: 'No. Si tus ciclos varían más de una semana, más o menos, o con frecuencia duran menos de 26 o más de 32 días, los días fértiles no se pueden predecir. El NHS indica que la conciencia de la fertilidad no es adecuada con reglas irregulares. Usa otro método.' },
        { q: '¿Qué días tengo más probabilidad de quedarme embarazada?', a: 'La ventana fértil dura unos 6 días: los 5 anteriores a la ovulación y el día de la ovulación. La ovulación suele ocurrir unos 14 días antes de la siguiente regla, así que en un ciclo de 28 días corresponde más o menos a los días 9 a 14.' },
        { q: '¿Puedo quedarme embarazada justo después de la regla?', a: 'Sí, sobre todo con un ciclo corto. Si ovulas poco después de que acabe el sangrado, los espermatozoides de una relación al final de la regla aún pueden estar vivos. Es una de las razones por las que el método del calendario falla.' },
        { q: '¿Protege el método de los días seguros frente a las infecciones de transmisión sexual?', a: 'No. Solo el preservativo reduce el riesgo de infecciones de transmisión sexual, incluido el VIH. Si no tienes una relación en la que ambos tengáis resultados de pruebas recientes, usa preservativo siempre.' },
        { q: '¿Qué hago si tuve sexo en un día fértil y no quiero un embarazo?', a: 'La anticoncepción de emergencia funciona mejor cuanto antes se usa. El DIU de cobre se puede colocar hasta 5 días después de la relación, y las pastillas de emergencia sirven hasta 3 o 5 días según el tipo. Un farmacéutico o un centro de salud puede ayudarte.' },
        { q: '¿Cuáles son mejores formas de evitar un embarazo?', a: 'Los implantes, los DIU y la inyección son los más eficaces, con menos de 1 embarazo de cada 100 al año con implantes y DIU. La píldora, el preservativo y otros métodos funcionan bien si se usan siempre. Un farmacéutico o un centro de salud puede ayudarte a elegir.' },
      ],
      cta: 'Ava puede ayudarte a llevar el registro de tu ciclo y a hablar en privado sobre las opciones anticonceptivas.',
      article: `## Qué hace la calculadora de días seguros

Escribes la duración de tus últimos ciclos menstruales y el primer día de tu última regla. La herramienta te muestra qué días del ciclo tienen más probabilidad de ser fértiles y las fechas del calendario de los próximos ciclos.

Usa el método del calendario, también llamado método del ritmo o método Ogino-Knaus. Es una forma sencilla de conciencia de la fertilidad: se predice la ovulación a partir de los ciclos pasados y se evitan las relaciones sin protección en los días de alrededor.

Lee esto antes de nada: **el método del calendario no es un anticonceptivo fiable.** Los llamados días seguros se describen mejor como días en los que un embarazo es menos probable, no como días en los que no puede ocurrir.

## Qué fiabilidad tiene el método de los días seguros

Estas cifras indican cuántas mujeres de cada 100 se quedan embarazadas durante el primer año de uso.

| Fuente | Uso habitual |
|---|---|
| NHS, conciencia de la fertilidad | Unas 24 de cada 100 |
| CDC, método de los días estándar | Unas 13 de cada 100 |
| Revisión del BMJ, usuarias del método del calendario | Unas 15 de cada 100 |

El NHS indica que la conciencia de la fertilidad es eficaz entre un 91 % y un 99 % cuando se sigue correctamente en todos los ciclos. En la vida real, en cambio, ronda el 76 %. Casi nadie lo cumple a la perfección: los ciclos cambian y es fácil equivocarse al contar.

Como comparación, la píldora supone unos 7 embarazos de cada 100 con el uso habitual, y los implantes y los DIU, menos de 1.

## Cómo usar la calculadora

1. Averigua la duración de tus ciclos. Cuenta desde el día 1 de una regla (el primer día de sangrado) hasta el día 1 de la siguiente.
2. Escribe al menos 3 ciclos. Con seis o más, el resultado es más justo, y con 12 es todavía mejor.
3. Indica el primer día de tu regla más reciente.
4. Lee primero los avisos. Te dicen si el método encaja con tus ciclos.

Si la herramienta te dice que tus ciclos son irregulares, hazle caso: las fechas solo se muestran para que veas por qué no son fiables.

## Qué es un ciclo normal

Un ciclo suele durar de 21 a 35 días, y muchas personas adultas tienen ciclos que varían unos días de un mes a otro. Si duran con frecuencia menos de 21 días o más de 35, o la regla desaparece durante meses, consúltalo con un profesional sanitario: puede haber una causa médica, como el síndrome de ovario poliquístico o un problema de tiroides.

## Cómo se calcula

La clásica regla Ogino-Knaus se basa en tu propio historial de ciclos:

- **Primer día fértil** = tu ciclo más corto menos 18.
- **Último día fértil** = tu ciclo más largo menos 11.

Los días del ciclo se cuentan con el primer día de sangrado como día 1. Por ejemplo, con ciclos de entre 26 y 32 días, los días fértiles van del día 8 al día 21.

La regla funciona porque la ovulación suele ocurrir entre 12 y 16 días antes de la siguiente regla. Contempla que los espermatozoides viven hasta 5 días y el óvulo, aproximadamente un día.

Esta herramienta aplica además el método de los días estándar de los CDC, que considera fértiles los días 8 a 19 en personas con ciclos de 26 a 32 días. Si tus ciclos encajan, nunca verás una ventana más estrecha que esa. En los ciclos futuros la ventana se ensancha, porque tu próxima regla puede adelantarse o retrasarse respecto al promedio.

## Ejemplos resueltos

**Un historial regular.** Escribes los ciclos 28, 30, 27, 29, 28 y 31, y tu última regla empezó el 1 de junio. El más corto es 27 y el más largo 31. Primer día fértil: 27 menos 18 es 9. Último día fértil: 31 menos 11 es 20. Como todos tus ciclos están entre 26 y 32 días, la herramienta aplica además la ventana de los días estándar (8 a 19) y se queda con la más amplia: del día 8 al día 20. En el ciclo actual, eso va del 8 al 20 de junio. Para el ciclo siguiente la ventana se ensancha: del 5 al 21 de julio, porque la regla podría llegar entre el 28 de junio y el 2 de julio. Son 6 ciclos y están dentro del rango, así que la herramienta indica que el método es posible, aunque eso no lo vuelve seguro.

**Un historial irregular.** Escribes 24, 35 y 28. Los ciclos varían 11 días, dos de ellos quedan fuera del rango de 26 a 32 días y solo has escrito 3 ciclos. La regla da un primer día fértil 24 menos 18 igual a 6 y un último día fértil 35 menos 11 igual a 24, es decir, 19 días en los que evitar el sexo sin protección. Aun así, la herramienta te dice que el método no es adecuado, porque con esta irregularidad las fechas podrían ser erróneas.

## A quién puede servirle el método del calendario

Es una mala opción para evitar un embarazo. Podría tener sentido para personas que:

- Tienen ciclos regulares de 26 a 32 días y al menos 6 meses de registros.
- Aceptarían un embarazo si ocurriera.
- No pueden usar métodos hormonales y usarán preservativo o se abstendrán en los días fértiles.

No es adecuado con reglas irregulares, en los primeros meses tras un parto, durante la lactancia ni al dejar un método hormonal, porque los ciclos son impredecibles, ni si necesitas protección frente a infecciones o tienes un motivo médico para evitar el embarazo.

## Días seguros: qué significa realmente

Cuando alguien busca días seguros para no quedarse embarazada, suele referirse a los días del ciclo en los que un embarazo es menos probable. El método del calendario los estima a partir de la duración de tus ciclos anteriores. Marca una ventana fértil de unos seis días alrededor de la ovulación, y los días de antes y de después se llaman días seguros. Fíjate en la palabra estimar: la ovulación puede moverse, los espermatozoides pueden sobrevivir varios días y un solo mes de estrés puede desplazarlo todo.

Por eso una calculadora de días fértiles solo encaja con ciclos regulares y con quien aceptaría un embarazo si llegara.

## Mitos frecuentes

- **La ovulación siempre ocurre el día 14.** Solo ronda esa fecha en ciclos de unos 28 días. En un ciclo de 32 días llega hacia el día 19, y en uno de 24, hacia el día 11.
- **Justo después de la regla no hay riesgo.** Con ciclos cortos la ovulación puede llegar poco después del sangrado.
- **Si llevo un calendario, ya estoy protegida.** Llevar un calendario ayuda a conocerte, pero no te protege como lo hace un método anticonceptivo fiable.

## Mejores opciones

Si quieres evitar un embarazo, las opciones más fiables son los implantes, los DIU y la inyección. La píldora, el parche y el anillo también funcionan bien. El preservativo protege frente a las infecciones y se puede combinar con cualquier otro método. Sin hormonas, existe el DIU de cobre.

Si aun así quieres usar la conciencia de la fertilidad, busca a una persona formada que te enseñe: los métodos que siguen la temperatura y el moco cervical pueden funcionar mejor que contar días, y conviene usar preservativo mientras los aprendes.

## Si tuviste sexo en un día fértil

La anticoncepción de emergencia reduce la probabilidad de embarazo y funciona mejor cuanto antes se toma. El DIU de cobre sirve hasta 5 días después. Las pastillas funcionan hasta 3 o 5 días, según el tipo. Si tu siguiente regla se retrasa, hazte una prueba de embarazo.

## Cuándo consultar con un médico o un farmacéutico

- Tus reglas son irregulares o han desaparecido.
- Quieres ayuda para elegir un método anticonceptivo.
- Tuviste sexo sin protección y necesitas anticoncepción de emergencia.
- Puedes estar embarazada o te preocupa una infección.

Busca atención urgente si tienes un dolor intenso en un lado del abdomen, un sangrado muy abundante, desmayos o mareos intensos, sobre todo si existe la posibilidad de un embarazo.

## Límites de esta herramienta

Usa promedios y tus ciclos pasados. No ve tus hormonas ni confirma la ovulación, así que trata cada fecha como una suposición. Es información general, no un consejo médico ni un diagnóstico.

## Tu privacidad

Los datos que escribes, como la duración de tus ciclos y la fecha de tu regla, se quedan en tu navegador mientras usas la página. No se guardan, no se envían a ningún servidor y no aparecen en la dirección de la página.`,
    },
  },
};
