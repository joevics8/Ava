import type { Tool } from '../types';

export const tool: Tool = {
  id: 'widal-test-explainer',
  category: 'labs',
  related: ['lab-reference-ranges', 'sti-hiv-window-period', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'widal-test-result-explained',
      title: 'Widal Test Result Explained: O and H Titres',
      h1: 'Widal Test Result Explained',
      description: 'Enter your Widal O and H titres to see what the numbers can and cannot tell you about typhoid fever, with clear warning signs and next steps.',
      intro: 'Pick the O and H titres from your Widal report. You will see a plain-language reading, why the test is hard to interpret, and when to seek care.',
      faqs: [
        { q: 'What does a positive Widal test mean?', a: 'It means your blood has antibodies that react with typhoid germs. This can happen with a current typhoid infection, but also after past infection, vaccination or other illnesses, so a single result cannot confirm typhoid.' },
        { q: 'What titre is considered significant?', a: 'Many laboratories treat 1:160 or higher as suggestive, but the right cut-off varies by region and population. A rise in titres between two tests a week or so apart is more meaningful than one result.' },
        { q: 'What is the best test for typhoid?', a: 'A blood culture, ideally taken before antibiotics, is the more reliable test. Your clinician may also use other tests along with your symptoms.' },
        { q: 'Can I treat typhoid at home with antibiotics?', a: 'No. Taking antibiotics without a diagnosis can hide the infection, make cultures negative and cause resistance. See a clinician who can decide what you need.' },
      ],
      cta: 'Ava can help you prepare questions for your doctor and explain your results in plain language.',
      article: `## What is the Widal test?

The Widal test is a blood test that looks for antibodies against Salmonella Typhi, the bacteria that cause typhoid fever. Antibodies are proteins your immune system makes when it meets a germ. In the test, the laboratory mixes your blood serum with typhoid antigens and dilutes it step by step to see how far it can be diluted before the reaction fades. The last dilution that still reacts is reported as a titre, written as a ratio such as 1:80, 1:160 or 1:320. A bigger second number means more antibodies were present.

The report usually lists two sets of results. The **O titre** looks at antibodies to the body (somatic) antigen of the bacteria. The **H titre** looks at antibodies to the flagellar antigen, the tail-like part. Some reports also list A and B antigens for paratyphoid. This tool focuses on the O and H titres, which are the ones most people are given.

## Why it is hard to interpret

The Widal test has been used for more than a century and it is still common in many places, but it has real limits.

- **Old infection or vaccination.** Antibodies can stay in the blood for months or years after typhoid or a typhoid vaccine.
- **Background levels.** In areas where typhoid or related germs are common, many healthy people have titres that look raised.
- **Cross-reactions.** Some other infections can make the test react.
- **Early illness.** Antibodies usually take about a week to rise, so the test can be negative or low in the first days of a fever.
- **Differences between labs.** Cut-offs vary by laboratory, region and population.

Because of these limits, a single result almost never settles the question. A clear rise between two tests taken several days apart is more meaningful than one number.

## How the calculator works

You choose your O titre and your H titre from the usual steps, from 1:20 up to 1:640, and you can add how many days you have had a fever. The tool does not diagnose. It sorts the result into one of three plain bands and explains what that band usually means:

- **Raised:** an O titre of 1:160 or higher. Many labs treat this as suggestive of typhoid exposure. It does not confirm typhoid.
- **Borderline:** an O titre of 1:80, or an H titre of 1:160 or higher with a lower O titre. A raised H titre alone often reflects an old infection or a vaccine, and an O titre of 1:80 can be a low background level or an early rise.
- **Low:** both titres below those levels. Recent typhoid is less likely, though not ruled out.

If you enter that your fever has lasted under a week, the tool adds a reminder that the test can still be negative early on and that a repeat test 5 to 7 days later is more useful. If you enter a fever of more than 3 days, it reminds you to see a clinician. It also reminds you that blood culture taken before antibiotics is the more reliable test.

## A worked example

Suppose your report shows an O titre of 1:160 and an H titre of 1:80, and you have had a fever for four days. The O titre is at the level many labs treat as raised, so the band is raised. The tool explains that this is suggestive but not conclusive, notes that the fever has lasted more than 3 days and recommends a clinician review. A doctor might take a blood culture and compare the Widal result with your symptoms and where you live.

In a second example, the O titre is 1:40 and the H titre is 1:160, with no fever. The H titre is raised on its own, which often reflects an old infection or a vaccination, and the O titre is low. The tool shows a borderline band and explains that this combination is hard to read and often not a sign of current illness.

## What is a titre in the Widal test?

A titre is the highest dilution of your blood serum at which the test still shows clumping, called agglutination. A result of 1:80 means the serum still reacted after being diluted 80 times. A higher second number means more antibodies, so 1:320 is a stronger reaction than 1:80.

There is no single significant titre. Many laboratories treat an O titre of 1:160 or higher as worth attention, but the cut-off depends on the lab and on how common typhoid is where you live. People in areas with a lot of typhoid often carry some antibodies already, which is why a single result can mislead. Rising titres on two samples taken days apart are more convincing.

You may also see the phrase O positive. In this test, O means the O antigen of the Salmonella bacteria, not your blood group.

## How doctors confirm typhoid

Blood culture, taken before antibiotics are started, is the more reliable test, because it finds the bacteria themselves. Stool, urine or bone marrow cultures and some newer rapid tests may also be used. A clinician combines these with your symptoms, how long you have had fever, any travel or exposure and the results of other blood tests. Typhoid usually causes a fever that rises slowly over days, with headache, tiredness, belly discomfort, constipation or diarrhoea, but symptoms vary and several other illnesses, including malaria, can look similar.

## Common mistakes and myths

- **Treating a positive Widal as proof.** It is a clue, not a diagnosis.
- **Treating a negative Widal as proof of no typhoid.** Early illness can still show a negative or low result.
- **Starting antibiotics at home.** This can hide the infection, make cultures negative and add to antibiotic resistance.
- **Comparing results from different laboratories.** Methods and cut-offs differ.
- **Ignoring symptoms because the test looks low.** Seek care if you are unwell.
- **Assuming the H titre alone shows current illness.** It often reflects a past infection or vaccine.

## Questions to ask your clinician

A short list can make the appointment more useful.

- Which tests do you recommend for me, and should a blood culture be done before any treatment?
- Does my Widal result fit my symptoms, and would a repeat test in about a week help?
- Could something else, such as malaria, be causing the fever?
- What warning signs mean I should come back or go to the emergency department?
- How can I protect the rest of my household while someone is ill?
- Do I need a typhoid vaccine in the future, and how long does it protect?

Bring your lab report, the date your fever began, a list of any medicines you have taken and notes about recent travel or unsafe food or water. If you took antibiotics before the blood was drawn, say so, because this can affect culture results.

## Warning signs

Seek medical care promptly for fever lasting more than 3 days, severe belly pain, repeated vomiting or dehydration, confusion, blood in the stool, black stools or extreme weakness. Typhoid can cause serious complications if untreated, and early treatment is effective. Children, older adults, pregnant women and people with other health conditions should be seen early.

## What you can do while you wait for care

Drink plenty of safe fluids, rest, and take fever medicine only as directed on the label or by a clinician. Wash your hands often with soap and clean water, especially before preparing food, and avoid preparing food for others while you are ill. Drink safe water and eat food that has been well cooked. Do not share eating utensils.

## Limits of this tool

This tool explains how to read a Widal result in general terms. It does not diagnose typhoid and does not replace a clinician. The cut-offs it uses are common ones, but your own laboratory's reference ranges and your doctor's judgement take priority.

## Your privacy

The numbers you choose stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'prueba-de-widal-resultados-explicados',
      title: 'Prueba de Widal: resultados y títulos O y H',
      h1: 'Prueba de Widal: resultados explicados',
      description: 'Escribe tus títulos O y H de la prueba de Widal y mira qué pueden y qué no pueden decirte sobre la fiebre tifoidea, con señales de alarma y próximos pasos.',
      intro: 'Elige los títulos O y H de tu informe de Widal. Verás una lectura en lenguaje sencillo, por qué es una prueba difícil de interpretar y cuándo buscar atención.',
      faqs: [
        { q: '¿Qué significa un Widal positivo?', a: 'Significa que tu sangre tiene anticuerpos que reaccionan con los gérmenes de la fiebre tifoidea. Puede ocurrir con una infección actual, pero también tras una infección pasada, una vacuna u otras enfermedades, así que un solo resultado no puede confirmar la tifoidea.' },
        { q: '¿Qué título se considera significativo?', a: 'Muchos laboratorios consideran sugestivo un título de 1:160 o más, pero el punto de corte correcto varía según la región y la población. Un aumento de los títulos entre dos pruebas separadas por una semana más o menos es más significativo que un solo resultado.' },
        { q: '¿Cuál es la mejor prueba para la fiebre tifoidea?', a: 'El hemocultivo, idealmente tomado antes de los antibióticos, es la prueba más fiable. Tu profesional puede usar además otras pruebas junto con tus síntomas.' },
        { q: '¿Qué significa el título en la prueba de Widal?', a: 'Es la mayor dilución de tu suero en la que la prueba aún reacciona. Un 1:80 significa que reaccionó tras diluirlo 80 veces; cuanto mayor es el segundo número, más anticuerpos hay.' },
        { q: '¿Puedo tratar la fiebre tifoidea en casa con antibióticos?', a: 'No. Tomar antibióticos sin diagnóstico puede ocultar la infección, negativizar los cultivos y generar resistencia. Acude a un profesional que decida lo que necesitas.' },
      ],
      cta: 'Ava puede ayudarte a preparar preguntas para tu médico y a entender tus resultados en lenguaje sencillo.',
      article: `## Qué es la prueba de Widal

La prueba de Widal es un análisis de sangre que busca anticuerpos contra Salmonella Typhi, la bacteria que causa la fiebre tifoidea. Los anticuerpos son proteínas que fabrica tu sistema inmune cuando se encuentra con un microbio. En el laboratorio se mezcla el suero de tu sangre con antígenos de la bacteria y se va diluyendo paso a paso para ver hasta qué dilución sigue habiendo reacción. La última dilución que aún reacciona se informa como título, escrito como una proporción, por ejemplo 1:80, 1:160 o 1:320. Cuanto mayor es el segundo número, más anticuerpos había.

Si estás buscando prueba de Widal resultados, verás que el informe suele traer dos series de datos. El **título O** mide los anticuerpos frente al antígeno somático, el del cuerpo de la bacteria. El **título H** mide los anticuerpos frente al antígeno flagelar, la parte parecida a una cola. Algunos informes añaden también antígenos A y B, relacionados con el paratifus. Esta herramienta se centra en los títulos O y H, que son los que se entregan a la mayoría de las personas.

## Por qué es difícil de interpretar

La prueba de Widal se usa desde hace más de un siglo y sigue siendo común en muchos lugares, pero tiene límites reales.

- **Infección antigua o vacunación.** Los anticuerpos pueden permanecer en la sangre meses o años después de haber pasado la fiebre tifoidea o de haberte vacunado.
- **Niveles de fondo.** En zonas donde la tifoidea o gérmenes parecidos son frecuentes, muchas personas sanas tienen títulos que parecen elevados.
- **Reacciones cruzadas.** Otras infecciones pueden hacer que la prueba reaccione.
- **Enfermedad reciente.** Los anticuerpos suelen tardar alrededor de una semana en subir, así que la prueba puede salir negativa o baja en los primeros días de fiebre.
- **Diferencias entre laboratorios.** Los puntos de corte cambian según el laboratorio, la región y la población.

Por todo esto, un único resultado casi nunca resuelve la duda. Un aumento claro entre dos pruebas hechas con varios días de diferencia vale más que un solo número.

## Cómo funciona la calculadora

Eliges tu título O y tu título H entre los escalones habituales, de 1:20 a 1:640, y puedes añadir cuántos días llevas con fiebre. La herramienta no diagnostica. Clasifica el resultado en una de tres franjas sencillas y explica lo que suele significar cada una:

- **Elevado:** un título O de 1:160 o más. Muchos laboratorios lo consideran sugestivo de exposición a la fiebre tifoidea. No la confirma.
- **Dudoso:** un título O de 1:80, o un título H de 1:160 o más con un título O más bajo. Un título H elevado por sí solo suele reflejar una infección antigua o una vacuna, y un título O de 1:80 puede ser un nivel de fondo bajo o un aumento inicial.
- **Bajo:** ambos títulos por debajo de esos niveles. Una tifoidea reciente es menos probable, aunque no queda descartada.

Si indicas que la fiebre lleva menos de una semana, la herramienta añade un recordatorio: al principio la prueba aún puede ser negativa y resulta más útil repetirla de 5 a 7 días después. Si indicas más de 3 días de fiebre, te recuerda que debes consultar a un profesional. Y siempre señala que el hemocultivo, tomado antes de los antibióticos, es la prueba más fiable.

## Qué significa el título en la prueba de Widal

Un título es la mayor dilución de tu suero en la que la prueba sigue mostrando aglutinación, es decir, grumos. Un resultado de 1:80 quiere decir que el suero aún reaccionó después de diluirlo 80 veces. Un segundo número mayor indica más anticuerpos, así que 1:320 es una reacción más intensa que 1:80.

No existe un único título significativo. Muchos laboratorios prestan atención a un título O de 1:160 o más, pero el punto de corte depende del laboratorio y de lo frecuente que sea la tifoidea donde vives. En zonas con mucha tifoidea es habitual que la gente ya tenga algunos anticuerpos, y por eso un resultado aislado puede inducir a error. Convence más ver títulos que suben en dos muestras tomadas con días de diferencia.

Quizá encuentres la expresión O positivo. En esta prueba, la O se refiere al antígeno O de la bacteria Salmonella, no a tu grupo sanguíneo.

## Un ejemplo resuelto

Supón que tu informe muestra un título O de 1:160 y un título H de 1:80, y que llevas cuatro días con fiebre. El título O está en el nivel que muchos laboratorios consideran elevado, así que la franja es elevada. La herramienta explica que es sugestivo pero no concluyente, observa que la fiebre supera los 3 días y recomienda que te vea un profesional. Un médico podría pedir un hemocultivo y comparar el Widal con tus síntomas y con el lugar donde vives.

En un segundo ejemplo, el título O es 1:40 y el título H es 1:160, sin fiebre. El H está elevado por sí solo, algo que a menudo refleja una infección antigua o una vacuna, y el O es bajo. La herramienta muestra la franja dudosa y explica que esa combinación es difícil de leer y con frecuencia no indica una enfermedad actual.

Para ver cómo se leen las diluciones, piensa en la serie 1:20, 1:40, 1:80, 1:160. Cada paso duplica la dilución: 20 por 2 es 40, 40 por 2 es 80 y 80 por 2 es 160. Por eso pasar de 1:80 a 1:160 es un salto de un solo escalón, pero cruza el límite que muchos laboratorios usan como punto de atención.

## Cómo confirman los médicos la fiebre tifoidea

El hemocultivo, tomado antes de empezar los antibióticos, es la prueba más fiable porque encuentra la propia bacteria. También pueden usarse cultivos de heces, de orina o de médula ósea y algunas pruebas rápidas más recientes. El profesional lo combina con tus síntomas, con el tiempo que llevas con fiebre, con viajes o exposiciones y con otros análisis. La fiebre tifoidea suele causar una fiebre que sube poco a poco a lo largo de días, con dolor de cabeza, cansancio, molestias abdominales, estreñimiento o diarrea, pero los síntomas varían y otras enfermedades, como el paludismo, pueden parecerse.

## Errores y mitos frecuentes

- **Tratar un Widal positivo como una prueba definitiva.** Es una pista, no un diagnóstico.
- **Tratar un Widal negativo como prueba de que no hay tifoidea.** Al principio de la enfermedad el resultado puede seguir negativo o bajo.
- **Empezar antibióticos en casa.** Puede ocultar la infección, negativizar los cultivos y aumentar la resistencia a los antibióticos.
- **Comparar resultados de laboratorios distintos.** Los métodos y los puntos de corte cambian.
- **Ignorar los síntomas porque la prueba sale baja.** Busca atención si te encuentras mal.
- **Pensar que el título H por sí solo indica enfermedad actual.** A menudo refleja una infección pasada o una vacuna.

## Preguntas útiles para tu consulta

Pregunta qué pruebas te recomiendan y si conviene un hemocultivo antes de cualquier tratamiento, si tu resultado encaja con tus síntomas y si repetirlo en una semana ayudaría, si otra causa como el paludismo podría explicar la fiebre, qué señales de alarma implican volver o ir a urgencias y cómo proteger al resto del hogar. Lleva el informe, la fecha en que empezó la fiebre, los medicamentos que has tomado y notas sobre viajes recientes o sobre alimentos y agua poco seguros. Si tomaste antibióticos antes de la extracción de sangre, dilo, porque puede afectar al cultivo.

## Señales de alarma

Busca atención médica pronto si la fiebre dura más de 3 días, o si hay dolor abdominal intenso, vómitos repetidos o deshidratación, confusión, sangre en las heces, heces negras o debilidad extrema. La fiebre tifoidea sin tratar puede causar complicaciones graves, y el tratamiento temprano es eficaz. Los niños, las personas mayores, las mujeres embarazadas y quienes tienen otras enfermedades deben ser valorados cuanto antes.

## Qué puedes hacer mientras esperas atención

Bebe abundantes líquidos seguros, descansa y usa medicamentos para la fiebre solo como indique el prospecto o un profesional. Lávate las manos con frecuencia con jabón y agua limpia, sobre todo antes de preparar comida, y evita cocinar para otras personas mientras estés enfermo. Bebe agua segura, come alimentos bien cocinados y no compartas cubiertos.

## Límites de esta herramienta

Esta herramienta explica en términos generales cómo leer un resultado de Widal. No diagnostica la fiebre tifoidea ni sustituye a un profesional. Los puntos de corte que usa son habituales, pero los rangos de tu propio laboratorio y el criterio de tu médico tienen prioridad.

## Tu privacidad

Los valores que eliges se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
