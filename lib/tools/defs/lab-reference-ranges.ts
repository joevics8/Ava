import type { Tool } from '../types';

export const tool: Tool = {
  id: 'lab-reference-ranges',
  category: 'labs',
  related: ['widal-test-explainer', 'pregnancy-weeks-to-months', 'irregular-cycle-predictor'],
  text: {
    en: {
      slug: 'blood-test-reference-ranges-explained',
      title: 'Blood Test Ranges: Haemoglobin, PCV, Glucose, HbA1c',
      h1: 'Blood Test Reference Ranges Explained',
      description: 'Enter a haemoglobin, PCV, fasting glucose or HbA1c result in any unit to see where it falls against common reference ranges and what it may mean.',
      intro: 'Pick the test, enter your value and unit. You will see where it sits against common ranges, with unit conversion and when to follow up.',
      faqs: [
        { q: 'What is a normal haemoglobin level?', a: 'Common lab ranges are about 12 to 15.5 g/dL for adult women and 13.5 to 17.5 g/dL for adult men. The WHO defines anaemia as below 12.0 g/dL in non-pregnant women and below 13.0 g/dL in men, and below 11.0 g/dL in most of pregnancy.' },
        { q: 'What is a normal fasting blood sugar?', a: 'Below 100 mg/dL (5.6 mmol/L) is normal. 100 to 125 mg/dL (5.6 to 6.9 mmol/L) is raised and 126 mg/dL (7.0 mmol/L) or above on repeat testing is in the diabetes range.' },
        { q: 'What does HbA1c show?', a: 'It reflects your average blood sugar over about 3 months. Below 5.7% is normal, 5.7% to 6.4% is prediabetes and 6.5% or above is in the diabetes range.' },
        { q: 'Why does my lab report show a different range?', a: 'Reference ranges vary between labs, methods, ages and populations. Use the range printed on your report and ask your clinician what it means for you.' },
      ],
      cta: 'Ava can explain your results in plain language and help you prepare questions for your doctor.',
      article: `## What is a reference range?

A reference range is the span of values that most healthy people have for a blood test. It is usually worked out from a large group of healthy people, and it is set so that most of them fall inside it. That has two consequences. First, a value just outside the range is not automatically a problem, because a small share of healthy people always fall outside any range. Second, a value inside the range does not guarantee that all is well, because your own normal may differ from the average.

Ranges also depend on the laboratory, the method it uses, your age, your sex and sometimes whether you are pregnant. Your own lab report prints the range it used, and that is the range to trust first. This tool uses widely accepted criteria, such as those of the World Health Organization for anaemia and the American Diabetes Association for blood sugar, to give a plain-language reading of four common results.

## How the tool works

You choose one of four tests: haemoglobin, packed cell volume (PCV), fasting blood glucose or HbA1c. You enter your result and its unit, and you say whether you are female or male and, for haemoglobin and PCV, whether you are pregnant. The tool converts the number to a standard unit, compares it with the relevant thresholds, shows the value in the other common unit as well, and displays the range it used. It then gives a short, plain explanation and tells you how urgent it may be. It never gives a diagnosis.

## Haemoglobin

Haemoglobin is the protein in red blood cells that carries oxygen. Low haemoglobin is called anaemia and can cause tiredness, breathlessness, dizziness, headaches and pale skin. The WHO sets the thresholds for anaemia at:

- below 12.0 g/dL in non-pregnant adult women,
- below 13.0 g/dL in adult men,
- below 11.0 g/dL in the first and third trimesters of pregnancy, and
- below 10.5 g/dL in the second trimester.

The tool also describes mild, moderate and severe ranges. Iron deficiency is a common cause, but heavy periods, low vitamin B12 or folate, infections, long-term illness and inherited conditions can also cause anaemia, so a clinician should look for the reason. A severe result, or any anaemia with chest pain, fainting or breathlessness at rest, needs urgent care. In pregnancy, do not start high-dose iron without advice.

## PCV or haematocrit

PCV, also called haematocrit, is the percentage of your blood that is made up of red cells. Typical adult ranges are about 36 to 46% for women and 41 to 53% for men, though labs differ. It usually moves with haemoglobin. A low value often goes with anaemia. A high value can come from dehydration, smoking, living at altitude or other conditions. In pregnancy, PCV normally falls a little as blood volume rises, so the tool explains that the ordinary adult range does not apply.

## Fasting blood glucose

Fasting means no food or caloric drink for at least 8 hours before the sample. The ADA fasting criteria are:

- **Below 100 mg/dL (5.6 mmol/L):** normal.
- **100 to 125 mg/dL (5.6 to 6.9 mmol/L):** impaired fasting glucose, sometimes called prediabetes.
- **126 mg/dL (7.0 mmol/L) or above:** in the diabetes range, usually confirmed with a repeat test.

The tool also marks a low result, below 70 mg/dL (3.9 mmol/L), and a very high result, from 300 mg/dL, which needs same-day medical advice. Random readings use different cut-offs, so the tool applies only to fasting samples.

## HbA1c

HbA1c shows your average blood sugar over about the last three months. It is reported as a percentage or in mmol/mol. Below 5.7% (39 mmol/mol) is normal, 5.7% to 6.4% is the prediabetes range, and 6.5% (48 mmol/mol) or above is in the diabetes range. Some conditions can make HbA1c less accurate, including anaemia, recent blood loss or transfusion, pregnancy and sickle cell trait, so a clinician may use another test in those cases.

## Units and conversions

Labs around the world report results in different units, and this causes real confusion. The tool converts between the common pairs:

- haemoglobin: g/dL and g/L (multiply g/dL by 10 to get g/L),
- PCV: % and L/L (a PCV of 40% is 0.40 L/L),
- glucose: mg/dL and mmol/L (divide mg/dL by about 18 to get mmol/L), and
- HbA1c: % and mmol/mol.

If you get a result that looks impossible, such as a haemoglobin of 120, check the unit first. The tool will warn you when a number is outside a possible range.

## A worked example

Suppose a non-pregnant woman has a haemoglobin of 10.4 g/dL. The WHO threshold for her group is 12.0 g/dL, so she is in the anaemia range. At 10.4 it falls in the moderate band. The tool explains that anaemia has several causes, recommends seeing a clinician to find the cause and discuss treatment, and shows that 10.4 g/dL equals 104 g/L. Another example is a fasting glucose of 5.9 mmol/L. That equals about 106 mg/dL, in the impaired fasting glucose range, so the tool explains that it is above normal but below the diabetes range and suggests discussing risk factors and repeat testing.

## Common mistakes and myths

- **Panicking over one number slightly outside the range.** Retesting and your symptoms usually decide the next step.
- **Taking comfort from a number inside the range when you feel unwell.** Tell your clinician your symptoms.
- **Comparing numbers in different units.** Check the unit first.
- **Using a random glucose as a fasting one.** The cut-offs differ.
- **Starting iron or supplements without finding the cause.** Too much iron can be harmful.
- **Ignoring the range on your own report.** Labs differ.

## Questions to ask your clinician

A few questions can turn a confusing report into a clear plan.

- Is this result outside the range because of a real change, or could it be a normal variation for me?
- Should the test be repeated, and when?
- Which other tests would help find the cause, such as iron studies, vitamin B12, folate or a fasting repeat?
- Could my medicines, recent illness, pregnancy, diet or hydration have affected the result?
- Are there changes in food, activity or sleep that could help?
- What symptoms mean I should come back sooner?

Bring the full report, not just the single number, and write down when and how the sample was taken, for example whether you had eaten.

## What to do with a result

Bring your report to your clinician, along with a list of symptoms and medicines. A single out-of-range value is a reason to talk, not a diagnosis. Repeat testing, other blood tests and your history usually decide what happens next. Seek urgent care for severe breathlessness, chest pain, fainting, a very low glucose with confusion, or very high blood sugar with vomiting, drowsiness or confusion.

## Limits of this tool

This tool uses common reference ranges and international criteria. It covers only four results, it uses adult thresholds, and it does not replace a clinician's interpretation. Children, older adults and people with long-term conditions often have different ranges.

## Your privacy

The numbers you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'valores-normales-analisis-de-sangre',
      title: 'Rangos de análisis de sangre: hemoglobina y glucosa',
      h1: 'Rangos de análisis de sangre explicados: hemoglobina, hematocrito y glucosa',
      description: 'Escribe tu hemoglobina, hematocrito, glucosa en ayunas o HbA1c en cualquier unidad y mira dónde queda frente a rangos habituales y qué puede significar.',
      intro: 'Elige la prueba, escribe tu valor y su unidad. Verás dónde se sitúa frente a los rangos habituales, con conversión de unidades y cuándo conviene consultar.',
      faqs: [
        { q: '¿Cuáles son los valores normales de hemoglobina?', a: 'Los rangos habituales de laboratorio son de unos 12 a 15,5 g/dL en mujeres adultas y de 13,5 a 17,5 g/dL en hombres adultos. La OMS define la anemia como menos de 12,0 g/dL en mujeres no embarazadas y menos de 13,0 g/dL en hombres, y menos de 11,0 g/dL durante la mayor parte del embarazo. Cada laboratorio fija sus propios rangos.' },
        { q: '¿Cuál es el hematocrito normal?', a: 'En adultos suele estar entre unos 36 y 46 % en mujeres y entre 41 y 53 % en hombres, aunque varía según el laboratorio. En el embarazo baja un poco de forma normal, por lo que el rango de adultos no se aplica.' },
        { q: '¿Cuál es una glucosa normal en ayunas?', a: 'Menos de 100 mg/dL (5,6 mmol/L) es normal. De 100 a 125 mg/dL (5,6 a 6,9 mmol/L) está elevada, y 126 mg/dL (7,0 mmol/L) o más en pruebas repetidas entra en el rango de diabetes.' },
        { q: '¿Qué muestra la HbA1c?', a: 'Refleja tu azúcar en sangre promedio de unos 3 meses. Por debajo de 5,7 % es normal, de 5,7 % a 6,4 % es prediabetes y 6,5 % o más entra en el rango de diabetes.' },
        { q: '¿Por qué el informe de mi laboratorio muestra otro rango?', a: 'Los rangos de referencia varían entre laboratorios, métodos, edades y poblaciones. Usa el rango impreso en tu informe y pregunta a tu profesional sanitario qué significa para ti.' },
      ],
      cta: 'Ava puede explicarte tus resultados en lenguaje sencillo y ayudarte a preparar preguntas para tu médico.',
      article: `## Qué es un rango de referencia

Un rango de referencia es el intervalo de valores que presentan la mayoría de las personas sanas en una analítica. Se calcula a partir de un grupo grande de personas sin enfermedad y se fija de forma que casi todas queden dentro. Eso tiene dos consecuencias. La primera: un valor que se sale un poco del rango no es un problema automático, porque una pequeña parte de personas sanas siempre queda fuera de cualquier rango. La segunda: un valor dentro del rango no asegura que todo esté bien, porque lo normal para ti puede no coincidir con el promedio.

Además, los rangos de análisis de sangre dependen del laboratorio, del método que usa, de tu edad, de tu sexo y, a veces, de si estás embarazada. Tu informe imprime el rango que usó ese laboratorio, y ese es el que debes mirar primero. Esta herramienta usa criterios ampliamente aceptados, como los de la Organización Mundial de la Salud (OMS) para la anemia y los de la Asociación Americana de Diabetes (ADA) para el azúcar en sangre, para ofrecer una lectura en lenguaje sencillo de cuatro resultados frecuentes. Los rangos varían según el laboratorio y cualquier resultado debe interpretarlo un profesional sanitario.

## Cómo funciona la herramienta

Eliges una de cuatro pruebas: hemoglobina, hematocrito (PCV), glucosa en ayunas o HbA1c. Escribes el resultado y su unidad, indicas si eres mujer u hombre y, para hemoglobina y hematocrito, si estás embarazada. La herramienta convierte el número a una unidad estándar, lo compara con los umbrales correspondientes, te muestra el valor también en la otra unidad habitual y enseña el rango que ha usado. Después ofrece una explicación breve y te dice cuánta prisa conviene darse. Nunca da un diagnóstico.

## Hemoglobina: valores normales

La hemoglobina es la proteína de los glóbulos rojos que transporta el oxígeno. Cuando está baja hablamos de anemia, que puede causar cansancio, falta de aire, mareos, dolor de cabeza y palidez. Si buscas valores normales de hemoglobina, estos son los umbrales de anemia de la OMS que usa la herramienta:

- por debajo de 12,0 g/dL en mujeres adultas no embarazadas,
- por debajo de 13,0 g/dL en hombres adultos,
- por debajo de 11,0 g/dL en el primer y el tercer trimestre del embarazo, y
- por debajo de 10,5 g/dL en el segundo trimestre.

Como referencia, muchos laboratorios manejan rangos habituales de unos 12 a 15,5 g/dL en mujeres adultas y de 13,5 a 17,5 g/dL en hombres adultos, pero cada laboratorio fija los suyos. La herramienta también describe los tramos leve, moderado y grave. La falta de hierro es una causa frecuente, pero también pueden causarla las reglas abundantes, la carencia de vitamina B12 o de folato, las infecciones, las enfermedades de larga duración y algunas condiciones hereditarias, así que un profesional debe buscar el motivo. Un resultado grave, o cualquier anemia con dolor en el pecho, desmayos o falta de aire en reposo, requiere atención urgente. En el embarazo, no empieces hierro en dosis altas sin consejo.

## Hematocrito normal

El hematocrito (PCV) es el porcentaje de tu sangre que corresponde a los glóbulos rojos. Los rangos típicos en adultos son de unos 36 a 46 % en mujeres y de 41 a 53 % en hombres, aunque los laboratorios difieren. Suele moverse junto con la hemoglobina: un valor bajo a menudo acompaña a la anemia. Un valor alto puede deberse a deshidratación, tabaquismo, vivir en altura u otras causas. En el embarazo el hematocrito baja un poco de forma normal porque aumenta el volumen de sangre, por lo que el rango de adultos no se aplica y la herramienta lo explica.

## Glucosa en ayunas

Estar en ayunas significa no haber tomado comida ni bebidas con calorías durante al menos 8 horas antes de la muestra. Los criterios de la ADA en ayunas son:

- **Menos de 100 mg/dL (5,6 mmol/L):** normal.
- **De 100 a 125 mg/dL (5,6 a 6,9 mmol/L):** glucosa alterada en ayunas, a veces llamada prediabetes.
- **126 mg/dL (7,0 mmol/L) o más:** rango de diabetes, que normalmente se confirma con una prueba repetida.

La herramienta también señala un resultado bajo, por debajo de 70 mg/dL (3,9 mmol/L), y uno muy alto, a partir de 300 mg/dL, que necesita consejo médico el mismo día. Las lecturas al azar usan otros límites, así que la herramienta solo sirve para muestras en ayunas.

## HbA1c

La HbA1c refleja tu azúcar en sangre promedio de los últimos tres meses aproximadamente. Se informa como porcentaje o en mmol/mol. Por debajo de 5,7 % (39 mmol/mol) es normal, de 5,7 % a 6,4 % es el rango de prediabetes y 6,5 % (48 mmol/mol) o más entra en el rango de diabetes. Algunas situaciones pueden volver la HbA1c menos fiable, como la anemia, una pérdida reciente de sangre, una transfusión, el embarazo o el rasgo de células falciformes; en esos casos el profesional puede usar otra prueba.

## Unidades y conversiones

Los laboratorios de distintos países informan en unidades diferentes, y eso provoca confusión real cuando buscas los rangos de tu análisis de sangre. La herramienta convierte entre los pares habituales:

- hemoglobina: g/dL y g/L (multiplica g/dL por 10 para obtener g/L),
- hematocrito: % y L/L (un hematocrito de 40 % equivale a 0,40 L/L),
- glucosa: mg/dL y mmol/L (divide mg/dL entre 18 aproximadamente para obtener mmol/L), y
- HbA1c: % y mmol/mol.

Si obtienes un resultado que parece imposible, por ejemplo una hemoglobina de 120, revisa primero la unidad: puede estar en g/L. La herramienta te avisa cuando un número cae fuera de lo posible.

## Un ejemplo resuelto

Imagina una mujer no embarazada con una hemoglobina de 10,4 g/dL. El umbral de la OMS para su grupo es 12,0 g/dL, así que está en el rango de anemia. Con 10,4 queda en el tramo moderado, que la herramienta sitúa entre 8 y 11 g/dL. Como 10,4 g/dL multiplicado por 10 da 104, el informe también puede decir 104 g/L. La herramienta explica que la anemia tiene varias causas, recomienda acudir a un profesional para encontrarla y hablar del tratamiento, y muestra la equivalencia entre unidades.

Otro ejemplo: una glucosa en ayunas de 5,9 mmol/L. Al multiplicar 5,9 por 18 se obtienen unos 106 mg/dL, que caen en el rango de glucosa alterada en ayunas. La herramienta explica que está por encima de lo normal pero por debajo del rango de diabetes, y sugiere hablar de factores de riesgo y de repetir la prueba.

## Errores y mitos frecuentes

- **Alarmarse por un número ligeramente fuera de rango.** Repetir la prueba y valorar tus síntomas suele decidir el siguiente paso.
- **Tranquilizarte con un número dentro del rango cuando te encuentras mal.** Cuéntale tus síntomas al profesional.
- **Comparar números en unidades distintas.** Mira siempre la unidad primero.
- **Usar una glucosa tomada al azar como si fuera en ayunas.** Los límites son diferentes.
- **Empezar hierro o suplementos sin conocer la causa.** Un exceso de hierro puede ser perjudicial.
- **Ignorar el rango que figura en tu propio informe.** Los laboratorios difieren.

## Preguntas útiles para tu consulta

Pregunta si el resultado refleja un cambio real o una variación normal en ti, si conviene repetir la prueba y cuándo, qué otras pruebas ayudarían a encontrar la causa (estudio de hierro, vitamina B12, folato, glucosa en ayunas repetida) y si tus medicamentos, el embarazo, la dieta o la hidratación pueden haber influido. Lleva el informe completo y anota cuándo y cómo se tomó la muestra, por ejemplo si habías comido.

## Qué hacer con un resultado

Lleva tu informe a un profesional sanitario, junto con la lista de síntomas y de medicamentos. Un valor fuera de rango es un motivo para hablar, no un diagnóstico. Lo que ocurra después suele decidirse con repetición de pruebas, otros análisis y tu historia clínica. Busca atención urgente si tienes falta de aire intensa, dolor en el pecho, desmayos, una glucosa muy baja con confusión, o una glucosa muy alta con vómitos, somnolencia o confusión.

## Límites de esta herramienta

Esta herramienta usa rangos de referencia habituales y criterios internacionales. Solo cubre cuatro resultados, aplica umbrales de adultos y no sustituye la interpretación de un profesional. Los niños, las personas mayores y quienes tienen enfermedades crónicas suelen tener rangos distintos. Recuerda que los rangos varían según el laboratorio y que los resultados deben ser leídos por un clínico que conozca tu situación.

## Tu privacidad

Los números que escribes se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
