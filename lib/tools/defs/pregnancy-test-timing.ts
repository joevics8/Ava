import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-test-timing',
  category: 'pregnancy',
  related: ['ovulation-calculator', 'period-calculator', 'irregular-cycle-predictor'],
  text: {
    en: {
      slug: 'when-to-take-a-pregnancy-test',
      title: 'When to Take a Pregnancy Test: Date Calculator',
      h1: 'When to Take a Pregnancy Test',
      description: 'Enter the date of unprotected sex or your last period to find the earliest day a test can show positive and when a negative result can be trusted.',
      intro: 'Testing too early gives a false negative. Add the date of unprotected sex, or your last period and cycle length, to see when to test.',
      faqs: [
        { q: 'How soon after sex can I take a pregnancy test?', a: 'A very sensitive test may show positive from about 10 days after sex, but a negative then is not reliable. The NHS advises waiting 3 weeks (21 days) after unprotected sex for a trustworthy result.' },
        { q: 'Can I test before my missed period?', a: 'Some tests can pick up pregnancy a few days before the period is due, but they miss many early pregnancies. Testing from the first day of a missed period is more reliable.' },
        { q: 'What if my periods are irregular?', a: 'Use your longest recent cycle length when you calculate your expected period. If a test is negative but your period has not come, retest after 3 to 7 days.' },
        { q: 'Can a pregnancy test be wrong?', a: 'A false negative from testing too early or a diluted sample is common. A false positive is rare but can happen with some medicines, a recent pregnancy loss or certain medical conditions.' },
      ],
      cta: 'Ava can answer your questions about early pregnancy and keep your dates in one place.',
      article: `## How a pregnancy test works

A home pregnancy test looks for hCG, a hormone that your body begins to make once a fertilised egg attaches to the womb lining. This attachment is called implantation, and it usually happens about 6 to 12 days after ovulation, most often around days 8 to 10. Only after that does hCG start to appear in your blood, and then in your urine a little later. The level roughly doubles every couple of days in early pregnancy, which is why a test that is negative on one day can be positive a few days later.

Because the hormone rises only after implantation, the timing of the test matters more than the brand. Testing too early is the most common reason for a false negative. This tool helps you work out the dates so you can test when the result can be trusted.

## What the calculator does

There are two ways to use it. Which you choose depends on the information you have.

**From a date of unprotected sex.** Sperm can survive for up to 5 days, so conception can happen on the day of sex or several days later. The tool counts forward in two steps. About 10 days after sex is the earliest a very sensitive test might show a positive, and a negative before that means nothing. About 21 days after sex, which is 3 weeks, is the date when a negative result can be trusted, following NHS advice.

**From your last period and cycle length.** Ovulation usually happens about 14 days before the next period. The tool works out the expected period date from your last period and the length of your cycle, then counts back to estimate ovulation. About 10 days after ovulation, roughly 4 days before the period is due, a very sensitive test might pick up a pregnancy. From the first day of a missed period, most home tests are reliable.

In both cases the tool also gives a retest window. If the first test is negative but your period has still not arrived, test again 3 to 7 days after the reliable date. It tells you whether today is too early, early but possible, or a day when a negative result can be trusted.

## A worked example

Suppose your last period began on 1 March, your cycle is usually 28 days and today is 20 March. The expected period date is 29 March. Ovulation is estimated at 15 March, so the earliest a sensitive test might show a positive is 25 March, and a negative on 20 March means nothing yet. The reliable day is 29 March. If you test on 29 March and get a negative result but no period appears, the retest window is 1 to 5 April.

For the sex-based method, say unprotected sex happened on 10 March. The tool gives 20 March as the earliest possible positive and 31 March as the day a negative becomes trustworthy. A negative on 24 March is encouraging but not final.

## Irregular cycles

If your cycles vary, you may not know when your period is due, and a test taken on the wrong day can mislead you. Use your longest recent cycle length when you work out the expected period so that a normal long cycle is not wrongly called late. Another option is to use the sex-based method, which does not depend on your cycle. The irregular cycle tool on this site can help you see the range of your recent cycles.

## Getting the best result

- Use first-morning urine, which is usually more concentrated.
- Read the instructions on the box, including the waiting time.
- Do not drink large amounts of fluid beforehand, as it can dilute the sample.
- Do not read the result after the time stated on the pack, because an evaporation line can look like a faint positive.
- Check the expiry date.
- If a result is faint, repeat the test in two days rather than guessing.

## Understanding early symptoms

Many people reach for a test because they notice changes in their body. Early pregnancy symptoms can include a missed period, tender or swollen breasts, tiredness, nausea, needing to pass urine more often, a metallic taste, mild cramping and mood changes. None of these proves pregnancy, because the same symptoms can come before a period, with stress or with illness. Equally, some people feel nothing at all in the first weeks.

Mild cramping and a little spotting can occur around the time of implantation, though many people notice neither. If you have light spotting and you wonder whether it is implantation or a period, the implantation quiz on this site can help you describe the pattern.

While you wait, it is sensible to avoid alcohol and smoking, to eat a balanced diet and to check with a pharmacist before taking new medicines if there is a chance you are pregnant. A positive test is the starting point for these steps, and waiting for a reliable test does not harm you.

## What can make a test wrong

A false negative is common when testing too early, with diluted urine, or when you misread the timing. A false positive is rare. It can occur with some fertility medicines that contain hCG, shortly after a pregnancy loss, with certain medical conditions or if you read the result late. If something does not add up, a blood test at a clinic can measure hCG more precisely.

## After a positive result

A positive result is almost always correct. Book an appointment with a midwife or doctor to confirm and start antenatal care. If you take medicines regularly, ask whether they are safe in pregnancy before you stop or change anything. Starting a folic acid supplement is commonly advised in early pregnancy, so ask your clinician about the right type. If the pregnancy was not planned, you can ask a clinician or a sexual health service about all your options without pressure.

## Common mistakes and myths

- **Testing the day after sex.** It is far too early.
- **Taking a negative result before the missed period as final.** Retest if no period comes.
- **Assuming the line must be dark to count.** A faint line can still be positive.
- **Counting from the wrong date.** Use the first day of your last period, not the end.
- **Skipping a retest in an irregular cycle.** Retest after 3 to 7 days.
- **Ignoring symptoms of ectopic pregnancy.** See below.

## When to seek urgent help

Get urgent medical care for severe one-sided pain in the lower belly, heavy bleeding, pain at the tip of the shoulder, dizziness or fainting, especially if you have a positive test or might be pregnant. These can be signs of an ectopic pregnancy. Also seek care if you have a positive test and vomiting that you cannot keep fluids down.

## Limits of this tool

This tool estimates timing from dates. It cannot tell you whether you are pregnant, and it cannot tell when you actually ovulated. If you are unsure about your dates, wait until 21 days after sex or take a test from the first day of a missed period.

## Your privacy

Your dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'cuando-hacerse-la-prueba-de-embarazo',
      title: 'Cuándo Hacerse la Prueba de Embarazo: Calculadora',
      h1: 'Cuándo Hacerse la Prueba de Embarazo',
      description: 'Indica la fecha de una relación sin protección o de tu última regla para saber el día más temprano de un positivo y cuándo un negativo es fiable.',
      intro: 'Hacerse la prueba demasiado pronto da falsos negativos. Indica la fecha de una relación sin protección, o tu última regla y la duración del ciclo, para saber cuándo hacerla.',
      faqs: [
        { q: '¿Cuántos días después de una relación puedo hacerme la prueba de embarazo?', a: 'Una prueba muy sensible puede dar positivo desde unos 10 días después de la relación, pero un negativo entonces no es fiable. El NHS recomienda esperar 3 semanas (21 días) tras una relación sin protección para un resultado de confianza.' },
        { q: '¿Puedo hacerme la prueba antes del retraso?', a: 'Algunas pruebas detectan el embarazo unos días antes de la regla, pero pasan por alto muchos embarazos tempranos. Hacerla desde el primer día de retraso es más fiable.' },
        { q: '¿Y si mis ciclos son irregulares?', a: 'Usa la duración de tu ciclo más largo reciente para calcular la fecha prevista de la regla. Si la prueba sale negativa pero la regla no llega, repítela pasados 3 a 7 días.' },
        { q: '¿Puede fallar una prueba de embarazo?', a: 'Un falso negativo por hacerla demasiado pronto o con la orina diluida es frecuente. Un falso positivo es raro, pero puede ocurrir con algunos medicamentos, una pérdida reciente o ciertas condiciones médicas.' },
        { q: '¿Qué hago si sale una línea muy tenue?', a: 'Repite la prueba pasados dos días con la primera orina de la mañana. Si la segunda línea se hace más intensa, es probable que estés embarazada, y conviene confirmarlo con tu médico o matrona.' },
      ],
      cta: 'Ava responde tus dudas sobre el embarazo temprano y guarda tus fechas en un solo lugar.',
      article: `## Cómo funciona una prueba de embarazo

Una prueba de embarazo casera busca la hCG, una hormona que tu cuerpo empieza a producir cuando el óvulo fecundado se fija en la pared del útero. Esa fijación se llama implantación y suele ocurrir entre 6 y 12 días después de la ovulación, casi siempre hacia los días 8 a 10. Solo a partir de ese momento la hCG aparece en la sangre y, un poco más tarde, en la orina. Los niveles se duplican más o menos cada dos días al principio del embarazo, y por eso una prueba negativa un día puede ser positiva unos días después.

Esto explica la pregunta más habitual: cuándo hacerse la prueba de embarazo. Si la haces demasiado pronto, puede dar un falso negativo aunque estés embarazada, simplemente porque aún no hay hormona suficiente.

## Qué hace la calculadora

Hay dos formas de usarla, según los datos que tengas.

**A partir de la fecha de una relación sin protección.** Los espermatozoides pueden sobrevivir hasta cinco días, así que la concepción puede ocurrir el mismo día o varios días después. La herramienta cuenta hacia delante en dos pasos. Unos 10 días después de la relación es lo más pronto en que una prueba muy sensible podría dar positivo, y un negativo antes de esa fecha no significa nada. Unos 21 días después, es decir, tres semanas, es la fecha en que un resultado negativo ya es fiable, siguiendo el consejo del sistema de salud británico (NHS).

**A partir de tu última regla y la duración de tu ciclo.** La ovulación suele ocurrir unos 14 días antes de la siguiente regla. La herramienta calcula la fecha prevista de tu regla y cuenta hacia atrás para estimar la ovulación. Unos 10 días después de la ovulación, aproximadamente 4 días antes de la regla, una prueba muy sensible podría detectar el embarazo. Desde el primer día de retraso, la mayoría de las pruebas caseras son fiables.

En ambos casos, la herramienta también te da una ventana para repetir la prueba. Si la primera sale negativa pero tu regla sigue sin llegar, repítela entre 3 y 7 días después de la fecha fiable. Te dice si hoy es demasiado pronto, si es pronto pero posible, o si un negativo ya es fiable.

## Ejemplo práctico

Supón que tu última regla empezó el 1 de marzo, que tu ciclo suele ser de 28 días y que hoy es 20 de marzo. La regla se espera para el 29 de marzo. La ovulación se estima hacia el 15 de marzo, así que lo más pronto en que una prueba sensible podría dar positivo es el 25 de marzo, y un negativo el 20 de marzo todavía no significa nada. El día fiable es el 29 de marzo. Si te haces la prueba el 29 y sale negativa pero la regla no llega, la ventana para repetirla va del 1 al 5 de abril.

Con el método basado en la relación, imagina que fue el 10 de marzo. La herramienta marca el 20 de marzo como la fecha más temprana de un posible positivo y el 31 de marzo como el día en que un negativo se vuelve fiable. Un negativo el 24 de marzo es esperanzador, pero no definitivo.

## Ciclos irregulares

Si tus ciclos varían, puede que no sepas cuándo te toca la regla, y una prueba hecha el día equivocado puede confundirte. Usa la duración de tu ciclo más largo reciente para calcular la fecha prevista de la regla, de forma que un ciclo largo normal no se tome por un retraso. Otra opción es usar el método basado en la fecha de la relación, que no depende de tu ciclo. La calculadora de ciclo irregular de esta web te ayuda a ver el rango de tus últimos ciclos.

## Cómo conseguir el mejor resultado

- Usa la primera orina de la mañana, que suele estar más concentrada.
- Lee las instrucciones de la caja, incluido el tiempo de espera.
- No bebas grandes cantidades de líquido antes, porque diluye la muestra.
- No leas el resultado después del tiempo indicado, porque una línea de evaporación puede parecer un positivo débil.
- Comprueba la fecha de caducidad.
- Si el resultado es dudoso o la línea es muy tenue, repite la prueba pasados dos días en lugar de adivinar.

## Síntomas tempranos

Mucha gente se hace la prueba porque nota cambios en el cuerpo. Los síntomas del embarazo temprano pueden incluir retraso de la regla, pechos sensibles o hinchados, cansancio, náuseas, ganas de orinar con más frecuencia, sabor metálico, calambres leves y cambios de humor. Ninguno de ellos demuestra el embarazo, porque los mismos síntomas pueden aparecer antes de la regla, con estrés o con una enfermedad. Y al revés: algunas personas no notan nada en las primeras semanas.

Alrededor de la implantación pueden aparecer calambres leves y un poco de manchado, aunque muchas personas no notan ninguna de las dos cosas. Si tienes un manchado ligero y no sabes si es la implantación o la regla, el cuestionario de sangrado de implantación de esta web puede ayudarte a describir el patrón.

Mientras esperas, es sensato evitar el alcohol y el tabaco, comer de forma equilibrada y consultar con un farmacéutico antes de tomar medicamentos nuevos si existe la posibilidad de que estés embarazada. Esperar a una prueba fiable no te perjudica.

## Qué puede hacer que una prueba falle

- Hacerla demasiado pronto, que es la causa más habitual de un falso negativo.
- Diluir la orina con mucho líquido.
- No respetar el tiempo de lectura.
- Usar una prueba caducada o defectuosa.
- Tener ovulación tardía en ese ciclo, de modo que la implantación y la hCG llegan más tarde de lo que calculas.
- Un falso positivo es raro, pero puede ocurrir con algunos medicamentos de fertilidad que contienen hCG, tras una pérdida de embarazo reciente o con algunas condiciones médicas.

## Después de un positivo

Un resultado positivo casi siempre es correcto. Pide cita con tu médico o matrona para confirmarlo y empezar el control del embarazo. Mientras tanto, empieza con ácido fólico si no lo tomabas, evita el alcohol y el tabaco, y consulta antes de tomar cualquier medicamento. Si el resultado te sorprende o te preocupa, es normal sentir muchas emociones a la vez, y hablarlo con alguien de confianza o con un profesional puede ayudarte.

## Errores y mitos frecuentes

- Hacerse la prueba el día después de la relación. Es demasiado pronto para cualquier prueba.
- Creer que una línea muy tenue siempre es una evaporación. A veces es un embarazo muy temprano, y repetirla dos días después lo aclara.
- Pensar que un negativo a los pocos días del retraso descarta el embarazo sin más. Si la regla no llega, repite la prueba.
- Fiarse de los síntomas en lugar de la prueba.
- Comprar una prueba que dice detectar el embarazo "5 días antes" y tomarla como definitiva. Detectan menos embarazos tan pronto.

## Cuándo buscar ayuda urgente

Acude a urgencias si tienes dolor intenso en un lado del abdomen, sangrado abundante, desmayos o mareos intensos, sobre todo con una prueba positiva o un posible embarazo, porque puede tratarse de un embarazo ectópico, que necesita atención inmediata. Consulta con tu médico si tu regla se retrasa más de una o dos semanas con pruebas negativas.

## Límites de esta herramienta

La calculadora estima fechas a partir de patrones habituales. No confirma un embarazo ni lo descarta. Tu ovulación puede ocurrir en otro día, y por eso solo una prueba o un análisis de sangre dan una respuesta. La información es general y de bienestar, no un consejo médico.

## Tu privacidad

Las fechas que escribes se quedan en tu dispositivo mientras usas la página. No se guardan, no se envían y no aparecen en la dirección de la página.`,
    },
  },
};
