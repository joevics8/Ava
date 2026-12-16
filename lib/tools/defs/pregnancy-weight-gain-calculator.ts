import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-weight-gain-calculator',
  category: 'pregnancy',
  related: ['due-date-calculator', 'pregnancy-weeks-to-months', 'blood-group-rh-pregnancy'],
  text: {
    en: {
      slug: 'pregnancy-weight-gain-calculator',
      title: 'Pregnancy Weight Gain Calculator by Week',
      h1: 'Pregnancy Weight Gain Calculator',
      description: 'How much weight should you gain in pregnancy? See the range for your BMI, one baby or twins, and whether your gain is on track for your week.',
      intro: 'Enter your height, your weight before pregnancy, your weight now and how many weeks pregnant you are. You see the recommended total gain for your starting BMI and whether your gain is on track for this week. It uses the US National Academy of Medicine ranges that ACOG also uses.',
      faqs: [
        { q: 'How much weight should I gain during pregnancy?', a: 'It depends on your weight before pregnancy. With one baby the usual ranges are 12.5 to 18 kg if you started underweight, 11.5 to 16 kg at a healthy weight, 7 to 11.5 kg if overweight and 5 to 9 kg if your BMI was 30 or more. Your midwife or doctor may adjust this for you.' },
        { q: 'How much weight should I gain in the first trimester?', a: 'About 0.5 to 2 kg (1 to 4 lb) in total is typical. Many women gain nothing or lose a little because of nausea and food aversions, and that is usually fine if it settles. Tell your midwife if you cannot keep food or fluids down.' },
        { q: 'How much weight should I gain each week?', a: 'From about week 13, the usual rate is roughly 0.4 to 0.5 kg a week at a healthy BMI, less for a higher starting BMI and a little more for a lower one. Weekly weights bounce around, so look at the trend over a few weeks, not a single reading.' },
        { q: 'How much weight should I gain with twins?', a: 'Provisional ranges for twins are about 17 to 25 kg at a healthy starting weight, 14 to 23 kg if overweight and 11 to 19 kg if obese. There is no standard range if you started underweight. Because twins often arrive earlier, your care team will guide you.' },
        { q: 'What if I am gaining too much or too little?', a: 'Do not diet or cut food groups. Mention it at your next antenatal visit so they can check how you and the baby are doing and give you advice on food and activity. A one-off high or low reading is common and often settles.' },
        { q: 'Does the weight I gain include the baby?', a: 'Yes. It includes the baby, placenta, amniotic fluid, larger breasts and womb, extra blood and fluid, and fat stores. The baby is only part of it, usually about 3 to 3.5 kg at term.' },
        { q: 'Does this calculator work for short women or for Asian and African BMI cut-offs?', a: 'The ranges use standard BMI cut-offs for everyone, and BMI is a rough measure. It may over or under call your category if you are very muscular, very short or from a group with different body composition. Your clinician can interpret it for you.' },
        { q: 'Should I worry if I lost weight in pregnancy?', a: 'In the first trimester, small loss with morning sickness is common. After week 13 or if you are losing weight steadily, please tell your midwife or doctor soon.' },
        { q: 'What start weight should I use if I did not weigh myself?', a: 'Use the weight recorded at your booking visit, or an estimate from just before you conceived. If you only have a weight from later in the first trimester, it is usually close enough, but say so to your midwife.' },
        { q: 'Why does the tool say "slightly above" or "slightly below"?', a: 'Scale readings can swing by about a kilo from day to day. The tool treats a result within 1 kg of the range as close, not as a problem. Recheck in a week or two and look at the trend.' },
      ],
      cta: 'Ava, the Telegram bot, can help you track your pregnancy weeks and answer questions about eating well.',
      article: `## What this pregnancy weight gain calculator does

This calculator tells you how much weight is generally recommended during pregnancy for your starting size, and whether your gain so far looks on track for how many weeks pregnant you are. It works for one baby or twins, and accepts kilograms and centimetres or pounds, feet and inches.

You need four things: your height, your weight before pregnancy, your weight today and your week of pregnancy. The tool works out your pre-pregnancy BMI, picks your category and compares your gain so far with the usual range for this stage.

## How to use it

1. Choose metric or imperial units.
2. Say whether you are expecting one baby or twins.
3. Enter your height and your weight just before you got pregnant. If you do not know it, use your weight at your first antenatal visit.
4. Enter your weight now, ideally weighed in the morning in light clothes.
5. Enter your whole weeks of pregnancy.

You then see your gain so far, the usual range for this week, the total expected for the whole pregnancy and the weekly rate.

## How much weight should I gain during pregnancy?

The ranges come from the 2009 report by the US Institute of Medicine (now the National Academy of Medicine), which the American College of Obstetricians and Gynecologists (ACOG) also follows. They depend on your BMI before pregnancy.

| Starting BMI | Total gain, one baby | Weekly gain after week 13 |
|---|---|---|
| Under 18.5 (underweight) | 12.5 to 18 kg (28 to 40 lb) | about 0.44 to 0.58 kg |
| 18.5 to 24.9 (healthy) | 11.5 to 16 kg (25 to 35 lb) | about 0.35 to 0.5 kg |
| 25 to 29.9 (overweight) | 7 to 11.5 kg (15 to 25 lb) | about 0.23 to 0.33 kg |
| 30 or more (obese) | 5 to 9 kg (11 to 20 lb) | about 0.17 to 0.27 kg |

For the first trimester the report assumes a total of about 0.5 to 2 kg (1 to 4 lb). The tool builds the expected range for each week by adding the weekly rate for your category from week 13.

## Weight gain by week of pregnancy

Weight gain is not even. In the first 13 weeks most women gain very little. Many gain nothing, and some lose a little with nausea and vomiting. Weight picks up in the second and third trimesters as the baby grows, and the placenta, womb, blood volume and fluid all increase.

Where does the weight go? The baby at term is usually around 3 to 3.5 kg. The rest is the placenta, amniotic fluid, a bigger womb and breasts, extra blood and body fluid, and fat stores that help with breastfeeding.

Your weight can also swing by a kilo or more from day to day because of fluid, meals and the time you weigh. For that reason, the tool treats results within 1 kg of the range as "slightly" above or below, rather than a problem. Look at the trend over several weeks.

## Worked examples

**A healthy starting weight.** You are 165 cm tall and weighed 60 kg before pregnancy, which is a BMI of about 22. At 20 weeks you weigh 64.5 kg, a gain of 4.5 kg. The tool works out the range for week 20 as the first trimester amount plus seven weeks at 0.35 to 0.5 kg a week, which is about 2.9 to 5.5 kg. Your gain is inside that range, so it looks on track.

**An overweight starting weight.** You are also 165 cm tall but weighed 80 kg, a BMI of about 29. At 28 weeks you weigh 87.5 kg, a gain of 7.5 kg. The range for week 28 is about 4.0 to 7.0 kg. You are 0.5 kg above the top, which is within the 1 kg margin the tool allows, so it reads "slightly above". Recheck in a week or two and mention it at your next visit. It is not a reason to diet.

## Common mistakes

- **Using the wrong starting weight.** The ranges depend on your weight before pregnancy, so a weight taken at week 12 can put you in the wrong group.
- **Mixing scales.** Home and clinic scales can differ by a kilo or more, so compare readings from the same scale.
- **Treating it as a grade.** It is a guide to start a conversation.

## What can change the picture

Fluid retention, a big meal, constipation and the time of day all affect the scale. Some conditions, such as gestational diabetes or high blood pressure, can change the goal your care team sets for you. None of these can be seen on the tool, so always follow your own midwife or doctor.

## Twin pregnancy weight gain

The IOM ranges for twins are marked as provisional. They are about 17 to 25 kg (37 to 54 lb) if you started at a healthy weight, 14 to 23 kg (31 to 50 lb) if overweight and 11 to 19 kg (25 to 42 lb) if obese. There is no standard range for twins if you started underweight, so the tool does not give one.

Twins also often arrive before 40 weeks, so the week-by-week range for twins here is an estimate, reaching the total at about 37 weeks. Your care team will give you advice that fits your pregnancy.

## How accurate is it?

The result is only as good as the numbers you enter and the guideline behind it. Please keep these limits in mind.

- **BMI is a rough screen.** It does not measure muscle, fat or body shape. The pregnancy ranges use the same cut-offs for everyone, and some groups, for example many Asian women, are advised to use lower BMI cut-offs in other settings. Your clinician can interpret this for you.
- **Guidelines are averages, not targets.** Many healthy pregnancies fall outside them. A gain a little above or below the range does not mean something is wrong.
- **They are US-based.** Other countries' guidance, for example in the UK, focuses less on weekly targets and more on healthy eating and activity, and NICE does not recommend routine weighing to judge progress.
- **Some conditions change the advice.** Gestational diabetes, high blood pressure, eating disorders, a very high or very low BMI and being under 18 are examples. Your care team may set a different goal.
- **Weight alone does not show how the baby is growing.** Your midwife checks that with measurements of your bump and scans.

## What is normal?

It is normal to gain slowly early on, to gain faster in the second half, and to have weeks when the scale does not move. It is also normal to feel heavier from fluid in the evening, especially in hot weather. Slow, steady change is the pattern to look for.

Do not try to lose weight during pregnancy, even if you started above the range, unless your clinician advises it. Equally, do not force extra food. Eating regular balanced meals, drinking enough and staying active in the ways your clinician says are safe is the best approach.

## When to see a doctor or midwife

Please speak to your midwife or doctor if:

- you are losing weight after the first trimester, or you are unable to keep food or fluids down
- your gain is clearly above or below the range for several weeks
- you notice sudden swelling of the face, hands or feet, a severe headache, vision changes or pain under your ribs, which can be signs of pre-eclampsia and need urgent attention
- you are very worried about your weight or your eating

You do not need to wait for your next appointment if something feels wrong.

## Wherever you live

In many clinics you are weighed at your booking visit, so ask for that number if you did not weigh yourself before pregnancy. Use the same scale each time if you can, since scales differ. Routine weighing varies between clinics and countries. If you are underweight or struggle to eat enough, tell your midwife, as there is help with food and supplements. Balanced meals built around beans, eggs, fish, vegetables and a starchy food such as yam, rice or millet cover most needs, and you do not need special or expensive foods. A mid-pregnancy weight check at your clinic is a good moment to ask what your own range should be.

## The bottom line

Use this tool as a guide to see roughly where you are, not as a pass or fail. Use the numbers to start a conversation with your midwife or doctor, who knows your history and can advise what is right for you.`,
    },
    es: {
      slug: 'calculadora-aumento-de-peso-en-el-embarazo',
      title: 'Aumento de peso en el embarazo por semanas',
      h1: 'Calculadora de aumento de peso en el embarazo',
      description: '¿Cuánto peso se debe ganar en el embarazo? Consulta el rango según tu IMC, para un bebé o gemelos, y si tu aumento va según lo previsto para tu semana.',
      intro: 'Escribe tu estatura, tu peso antes del embarazo, tu peso actual y tus semanas de embarazo. Verás el aumento total recomendado para tu IMC inicial y si tu aumento va según lo previsto para esta semana. Usa los rangos de la Academia Nacional de Medicina de Estados Unidos, que también sigue el ACOG.',
      faqs: [
        { q: '¿Cuánto peso debo ganar durante el embarazo?', a: 'Depende de tu peso antes del embarazo. Con un bebé, los rangos habituales son de 12,5 a 18 kg si empezaste con bajo peso, de 11,5 a 16 kg con peso saludable, de 7 a 11,5 kg con sobrepeso y de 5 a 9 kg si tu IMC era de 30 o más. Tu matrona o tu médico puede ajustarlo para ti.' },
        { q: '¿Cuánto peso debo ganar en el primer trimestre?', a: 'Lo habitual es ganar en total de 0,5 a 2 kg (1 a 4 lb). Muchas mujeres no ganan nada o pierden un poco por las náuseas y el rechazo de ciertos alimentos, y normalmente no es un problema si se estabiliza. Díselo a tu matrona si no consigues retener alimentos o líquidos.' },
        { q: '¿Cuánto peso debo ganar por semana?', a: 'A partir de la semana 13, el ritmo habitual es de unos 0,4 a 0,5 kg por semana con un IMC saludable, menos con un IMC inicial más alto y algo más con uno más bajo. El peso semanal oscila, así que fíjate en la tendencia de varias semanas y no en una sola lectura.' },
        { q: '¿Cuánto peso debo ganar con gemelos?', a: 'Los rangos provisionales para gemelos son de unos 17 a 25 kg con un peso inicial saludable, de 14 a 23 kg con sobrepeso y de 11 a 19 kg con obesidad. No hay un rango estándar si empezaste con bajo peso. Como los gemelos suelen nacer antes, tu equipo de salud te orientará.' },
        { q: '¿Qué hago si estoy ganando demasiado o muy poco?', a: 'No hagas dieta ni elimines grupos de alimentos. Coméntalo en tu próxima revisión prenatal para que puedan comprobar cómo estáis tú y tu bebé y aconsejarte sobre alimentación y actividad física. Una lectura puntual alta o baja es frecuente y a menudo se corrige sola.' },
        { q: '¿El peso que gano incluye al bebé?', a: 'Sí. Incluye al bebé, la placenta, el líquido amniótico, el útero y las mamas más grandes, más sangre y líquidos, y las reservas de grasa. El bebé es solo una parte, normalmente de unos 3 a 3,5 kg a término.' },
        { q: '¿Sirve esta calculadora si soy bajita o si uso otros puntos de corte del IMC?', a: 'Los rangos usan los puntos de corte habituales del IMC para todas las personas, y el IMC es una medida aproximada. Puede situarte en una categoría que no corresponde si tienes mucha musculatura, eres muy bajita o perteneces a un grupo con otra composición corporal. Tu profesional sanitario puede interpretarlo contigo.' },
        { q: '¿Debo preocuparme si he perdido peso durante el embarazo?', a: 'En el primer trimestre, una pérdida pequeña con las náuseas es frecuente. Si ocurre después de la semana 13 o si sigues perdiendo peso de forma continuada, díselo pronto a tu matrona o médico.' },
        { q: '¿Qué peso inicial uso si no me pesé antes de quedarme embarazada?', a: 'Usa el peso registrado en tu primera visita, o una estimación de justo antes de la concepción. Si solo tienes un peso de más adelante en el primer trimestre, suele ser bastante aproximado, pero coméntaselo a tu matrona.' },
        { q: '¿Por qué la herramienta dice "algo por encima" o "algo por debajo"?', a: 'Las lecturas de la báscula pueden variar en torno a un kilo de un día para otro. La herramienta considera que un resultado a menos de 1 kg del rango está cerca, y no lo trata como un problema. Vuelve a pesarte dentro de una o dos semanas y mira la tendencia.' },
      ],
      cta: 'Ava, el bot de Telegram, puede ayudarte a seguir las semanas de tu embarazo y a resolver dudas sobre alimentación saludable.',
      article: `## Qué hace esta calculadora de aumento de peso en el embarazo

Esta calculadora te indica cuánto peso se recomienda ganar durante el embarazo según tu punto de partida, y si lo que has ganado hasta ahora parece ir según lo previsto para tu semana de gestación. Sirve para un embarazo de un bebé o de gemelos, y acepta kilogramos y centímetros o libras, pies y pulgadas.

Necesitas cuatro datos: tu estatura, tu peso antes del embarazo, tu peso de hoy y tu semana de embarazo. La herramienta calcula tu IMC previo al embarazo, elige tu categoría y compara tu aumento hasta ahora con el rango habitual para esta etapa.

## Cómo usarla

1. Elige unidades métricas o imperiales e indica si esperas un bebé o gemelos.
2. Escribe tu estatura y tu peso justo antes del embarazo (si no lo sabes, el de tu primera revisión prenatal).
3. Escribe tu peso actual, por la mañana y con ropa ligera, y tus semanas completas de embarazo.

## Cuánto peso se debe ganar durante el embarazo

Los rangos proceden del informe de 2009 del Instituto de Medicina de Estados Unidos (hoy Academia Nacional de Medicina), que también sigue el Colegio Americano de Obstetras y Ginecólogos (ACOG). Dependen de tu IMC antes del embarazo. Si buscabas cómo calcular el IMC en el embarazo, es tu peso en kilos dividido entre tu estatura en metros elevada al cuadrado, y se usa el valor previo a la gestación, no el actual.

| IMC inicial | Aumento total, un bebé | Aumento semanal desde la semana 13 |
|---|---|---|
| Menos de 18,5 (bajo peso) | 12,5 a 18 kg (28 a 40 lb) | unos 0,44 a 0,58 kg |
| 18,5 a 24,9 (peso saludable) | 11,5 a 16 kg (25 a 35 lb) | unos 0,35 a 0,5 kg |
| 25 a 29,9 (sobrepeso) | 7 a 11,5 kg (15 a 25 lb) | unos 0,23 a 0,33 kg |
| 30 o más (obesidad) | 5 a 9 kg (11 a 20 lb) | unos 0,17 a 0,27 kg |

Para el primer trimestre se supone un total de unos 0,5 a 2 kg (1 a 4 lb). La herramienta suma a eso, desde la semana 13, el ritmo semanal de tu categoría.

## Aumento de peso por semanas de embarazo

El peso no sube de forma pareja. En las primeras 13 semanas la mayoría de las mujeres gana muy poco. Muchas no ganan nada y algunas pierden un poco por las náuseas. El aumento se acelera en el segundo y el tercer trimestre, a medida que crece el bebé y aumentan la placenta, el útero, el volumen de sangre y los líquidos.

¿Adónde va ese peso? El bebé a término pesa normalmente alrededor de 3 a 3,5 kg. El resto corresponde a la placenta, el líquido amniótico, un útero y unas mamas más grandes, más sangre y líquidos corporales, y las reservas de grasa que ayudan con la lactancia.

Tu peso también oscila un kilo o más de un día para otro. Por eso la herramienta considera que un resultado a menos de 1 kg del rango está algo por encima o algo por debajo, sin tratarlo como un problema. Mira la tendencia de varias semanas.

## Ejemplos resueltos

**Un peso inicial saludable.** Mides 165 cm y pesabas 60 kg antes del embarazo. Tu IMC es 60 dividido entre 1,65 al cuadrado, es decir, 60 entre 2,7225, que da aproximadamente 22. En la semana 20 pesas 64,5 kg: has aumentado 4,5 kg (unas 10 lb). La herramienta calcula el rango de la semana 20 como la cantidad del primer trimestre más siete semanas a 0,35 a 0,5 kg por semana. El mínimo es 0,5 más 7 por 0,35, unos 2,9 kg, y el máximo es 2 más 7 por 0,5, es decir, 5,5 kg. Tu aumento está dentro de ese rango, así que parece ir según lo previsto.

**Un peso inicial con sobrepeso.** Mides también 165 cm pero pesabas 80 kg, un IMC de unos 29,4. En la semana 28 pesas 87,5 kg: has aumentado 7,5 kg. El rango de la semana 28 es de unos 4,0 a 7,0 kg, porque pasan 15 semanas desde la 13 con un ritmo de 0,23 a 0,33 kg. Estás 0,5 kg por encima del máximo, dentro del margen de 1 kg que permite la herramienta, así que se lee como algo por encima. Vuelve a pesarte dentro de una o dos semanas y coméntalo en tu próxima visita. No es motivo para ponerte a dieta.

**Un embarazo de gemelos.** Mides 165 cm, pesabas 62 kg (IMC de unos 22,8) y esperas gemelos. En la semana 28 pesas 73 kg: has aumentado 11 kg. Para gemelos con peso saludable la herramienta supone que el total de 16,8 a 24,5 kg se alcanza hacia la semana 37, y reparte el aumento de forma proporcional desde la semana 13. En la semana 28, eso da un rango de unos 10,7 a 16,1 kg. Con 11 kg estás dentro del rango.

## Errores frecuentes

- **Usar un peso inicial equivocado.** Los rangos dependen de tu peso antes del embarazo, así que un peso tomado en la semana 12 puede situarte en un grupo que no es el tuyo.
- **Mezclar básculas.** Las básculas de casa y las de la consulta pueden diferir en un kilo o más, así que compara lecturas hechas en la misma.
- **Tratarlo como una nota.** Es una guía para iniciar una conversación, no un aprobado o un suspenso. No hagas dieta durante el embarazo salvo que tu profesional te lo indique.

## Aumento de peso en un embarazo gemelar

Los rangos para gemelos son provisionales. Son de unos 17 a 25 kg (37 a 54 lb) si empezaste con un peso saludable, de 14 a 23 kg (31 a 50 lb) con sobrepeso y de 11 a 19 kg (25 a 42 lb) con obesidad. No existe un rango estándar para gemelos si empezaste con bajo peso, así que la herramienta no ofrece ninguno. Son cifras orientativas: tu equipo de salud te dará indicaciones para tu caso.

Además, los gemelos suelen nacer antes de las 40 semanas, así que el rango semana a semana que se muestra aquí para gemelos es una estimación que alcanza el total hacia la semana 37.

## Qué fiabilidad tiene

El resultado depende de los números que escribes y de la guía en la que se basa. Ten en cuenta estos límites.

- **El IMC es una medida aproximada.** No distingue músculo, grasa ni complexión. Los rangos del embarazo usan los mismos puntos de corte para todas las personas, y en otros contextos a algunos grupos, por ejemplo a muchas mujeres asiáticas, se les recomiendan puntos de corte más bajos. 
- **Las guías son promedios, no objetivos.** Muchos embarazos sanos quedan fuera de ellas.
- **Están basadas en datos de Estados Unidos.** La guía de otros países, por ejemplo la del Reino Unido, se centra menos en objetivos semanales y más en una alimentación saludable y en la actividad física, y NICE no recomienda el pesaje de rutina para valorar la evolución.
- **Algunas situaciones cambian el consejo.** La diabetes gestacional, la tensión alta, los trastornos de la conducta alimentaria, un IMC muy alto o muy bajo y ser menor de 18 años son algunos ejemplos. Tu equipo de salud puede fijar otro objetivo.
- **El peso no indica cómo crece el bebé.** Eso lo comprueba tu matrona con mediciones y ecografías.

## Cuándo consultar con un médico o una matrona

Habla con tu matrona o tu médico si:

- pierdes peso después del primer trimestre, o no consigues retener alimentos ni líquidos
- tu aumento está claramente por encima o por debajo del rango durante varias semanas
- notas una hinchazón repentina en la cara, las manos o los pies, un dolor de cabeza intenso, cambios en la visión o dolor bajo las costillas, que pueden ser señales de preeclampsia y requieren atención urgente
- te preocupa mucho tu peso o tu forma de comer

No esperes a tu próxima cita si algo no te parece bien. Con esos síntomas de alarma, acude a urgencias.

## Límites de esta herramienta

Usa tablas de población general y no conoce tu historia clínica, tus análisis ni cómo crece tu bebé. No sirve para diagnosticar ni para fijar un objetivo personal. Es información general, no un consejo médico, y no sustituye a tu matrona o tu médico.

## Tu privacidad

Los datos que escribes, como tu estatura, tu peso y tus semanas de embarazo, se quedan en tu navegador mientras usas la página. No se guardan, no se envían a ningún servidor y no aparecen en la dirección de la página.`,
    },
  },
};
