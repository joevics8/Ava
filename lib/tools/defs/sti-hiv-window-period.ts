import type { Tool } from '../types';

export const tool: Tool = {
  id: 'sti-hiv-window-period',
  category: 'sexual-health',
  related: ['emergency-contraception-window', 'pregnancy-test-timing', 'missed-pill-calculator'],
  text: {
    en: {
      slug: 'sti-and-hiv-window-period-calculator',
      title: 'STI and HIV Window Period Calculator',
      h1: 'STI and HIV Window Period Calculator',
      description: 'Enter the date of a possible exposure to see when an HIV, chlamydia, gonorrhoea or syphilis test is reliable and when to retest. Private, no judgement.',
      intro: 'Choose the infection, the type of test and the date of the exposure. You will see when a result can be trusted and when to retest.',
      faqs: [
        { q: 'What is a window period?', a: 'It is the time between an exposure and the point when a test can reliably detect an infection. Testing inside this window can give a false negative.' },
        { q: 'How long should I wait to test for HIV?', a: 'It depends on the test. A lab antigen/antibody test can detect HIV from about 18 days and is conclusive by 45 days. Rapid and self-tests can take up to 90 days to be conclusive.' },
        { q: 'What is post-exposure prophylaxis (PEP)?', a: 'It is a short course of medicine that can prevent HIV after a possible exposure. It must be started within 72 hours, so seek care straight away if this applies to you.' },
        { q: 'Should I test earlier if I have symptoms?', a: 'Yes. If you have symptoms, get tested regardless of the dates, and repeat the test later if it is negative inside the window.' },
      ],
      cta: 'Ava can answer your health questions privately, without judgement.',
      article: `## What is a window period?

After a germ enters your body, it takes time before a test can detect it. Some tests look for the germ itself. Others look for proteins from the germ, or for antibodies, the proteins your immune system makes in response. The time between an exposure and the point when a test gives a reliable answer is called the window period. A negative result inside that window may be wrong, which is why the date of the exposure matters as much as the test you choose.

This tool takes the date of a possible exposure, the infection you are concerned about and, for HIV, the type of test, and shows the date from which a test can detect the infection and the date from which a negative result is conclusive. It also tells you where today falls: too early to test, testable, or past the conclusive date.

## Typical windows used by the calculator

The figures follow commonly published guidance, such as that from the CDC and the NHS.

- **HIV, NAT (RNA) blood test:** can detect HIV from about 10 days, and is conclusive by about 33 days.
- **HIV, lab antigen/antibody blood test:** can detect HIV from about 18 days, and is conclusive by about 45 days.
- **HIV, rapid antigen/antibody finger-prick test:** from about 18 days, with a conclusive result by about 90 days.
- **HIV, antibody-only home self-test:** from about 23 days, conclusive by about 90 days.
- **Chlamydia and gonorrhoea, swab or urine test:** reliable from about 14 days after exposure.
- **Syphilis, blood test:** can take up to about 3 months (90 days) to become conclusive.

The tool uses these numbers for the date maths. Your clinic may use slightly different time frames depending on its test, so follow its advice if it differs.

## How the calculator works

For the test and infection you choose, the tool adds the earliest and conclusive numbers of days to your exposure date. If today is before the earliest date, it says it is too early. If today is between the two dates, it says a test can pick up an infection, but a negative result should be repeated. If today is on or after the conclusive date, it says a negative test is conclusive for that exposure. For syphilis there is no firm earliest date, so the tool shows only the conclusive date.

For HIV, the tool also checks whether the exposure was within about 3 days, and if so it flags that post-exposure prophylaxis, often called PEP, may still work and that you should seek urgent care.

## A worked example

Suppose you had condomless sex 20 days ago and you are worried about HIV. You plan to use a lab antigen/antibody blood test. The tool shows that the earliest reliable date was day 18 and the conclusive date is day 45. Today is day 20, so a test is possible and a positive would be real, but a negative result would not be final. The tool suggests repeating the test on or after day 45. If the test were an antibody-only home kit instead, day 20 would still be too early, because the earliest date for that test is day 23.

## HIV: act within 72 hours

If you think you may have been exposed to HIV in the last 72 hours, go to an emergency department or a sexual health clinic straight away and ask about PEP. It is a short course of medicine that can prevent HIV from taking hold, and it works best the sooner it is started. Do not wait for a test result before asking. Many places also offer PEP through pharmacies or helplines, so ask a local health service where to go.

## Choosing a test and where to go

If you can choose, a lab antigen/antibody blood test is a good option for HIV, because it detects infection earlier and reaches a conclusive result sooner than most rapid and home tests. A NAT test is the earliest, but it is usually used only in particular situations, such as after a high-risk exposure, and a clinician decides when it is needed. Rapid tests and home self-tests are convenient and private, and they are very useful as long as you wait until the conclusive date before treating a negative result as final.

You can usually get tested at a sexual health clinic, a family planning clinic, a general practice, a community health centre, a hospital, or a pharmacy that offers tests. Many services are free or low-cost and confidential. Staff are used to these questions and will not judge you. If you are not sure where to go, phone a local health line and ask where to be tested.

Bring the date of the exposure and, if you can, the type of exposure, such as vaginal, anal or oral sex or a needle injury. This helps the clinician choose which tests and which time frames fit your situation.

## What a result can and cannot tell you

A positive test needs to be confirmed by a clinic, and then treatment can start. A negative test taken after the conclusive date, with no new exposures since, is a reliable result. A negative test taken earlier cannot rule out infection. If you have had other exposures since the first one, count from the most recent. If you have symptoms, test whatever the dates say, and tell the clinician what you are experiencing.

Some infections often cause no symptoms. Chlamydia and gonorrhoea in particular can be silent, so absence of symptoms is not a reason to skip testing.

## Other infections

Hepatitis B and C, herpes, HPV, trichomoniasis and mycoplasma genitalium have different tests and different windows, and some are not part of routine screens. Ask a clinic which tests suit your situation. Vaccines against hepatitis B and HPV are available in many places and are worth asking about.

## Protecting yourself and others while you wait

Until you have a conclusive result, use condoms or avoid sex, and consider telling recent partners if you test positive so they can get tested too. Many clinics can help with partner notification without sharing your name. Treatment is available for most sexually transmitted infections, many of which are cured with a short course of antibiotics, and HIV is now a manageable long-term condition when treated.

## Common mistakes and myths

- **Testing the day after an exposure.** It is far too early for any test.
- **Treating one negative as the final answer.** A negative inside the window should be repeated.
- **Skipping testing because you feel fine.** Many infections cause no symptoms.
- **Waiting for test results before seeking PEP.** PEP is time-critical.
- **Believing home tests are always as early as lab tests.** Antibody-only tests have longer windows.
- **Ignoring new exposures.** The clock restarts from your latest exposure.

## When to seek care

Seek care urgently if you may have been exposed to HIV in the last 72 hours, or have been sexually assaulted. Also see a clinician promptly if you have unusual discharge, pain when passing urine, sores, a rash, lower belly pain, pain during sex or swollen glands. If you are pregnant, tell your clinician about any exposure, because some infections can affect the baby.

## Limits of this tool

This tool lists typical windows only. It cannot tell you whether you are infected, and it does not replace testing or advice from a clinician. Follow the guidance of the service that ordered your test.

## Your privacy

Your dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: 'periodo-ventana-vih-its-calculadora',
      title: 'Periodo Ventana del VIH y las ITS: Calculadora',
      h1: 'Calculadora del periodo ventana del VIH y las ITS',
      description: "Indica la fecha de una posible exposición y mira cuándo es fiable una prueba de VIH, clamidia, gonorrea o sífilis y cuándo repetirla. Privado.",
      intro: 'Elige la infección, el tipo de prueba y la fecha de la exposición. Verás cuándo puedes fiarte del resultado y cuándo repetirlo.',
      faqs: [
        { q: "¿Qué es el periodo ventana del VIH?", a: "Es el tiempo entre una exposición y el momento en que una prueba puede detectar la infección de forma fiable. Una prueba dentro de ese periodo puede dar un falso negativo." },
        { q: "¿Cuándo hacerse la prueba de VIH tras una exposición?", a: "Depende de la prueba. Un análisis de laboratorio de antígeno/anticuerpo puede detectarlo desde unos 18 días y es concluyente hacia los 45. Las pruebas rápidas y los autotests pueden tardar hasta 90 días en ser concluyentes." },
        { q: "¿Qué es la profilaxis posexposición (PEP)?", a: "Es un tratamiento corto que puede prevenir el VIH tras una posible exposición. Hay que empezarlo en las primeras 72 horas, así que busca atención de inmediato si es tu caso." },
        { q: "¿Debo hacerme la prueba antes si tengo síntomas?", a: "Sí. Si tienes síntomas, hazte la prueba sea cual sea la fecha y repítela más adelante si el resultado es negativo dentro del periodo ventana." },
        { q: "¿Cuánto tarda en detectarse la clamidia o la gonorrea?", a: "Las pruebas de exudado u orina son fiables desde unos 14 días después de la exposición. Si te las haces antes, conviene repetirlas." },
      ],
      cta: 'Ava puede resolver tus dudas de salud de forma privada y sin juzgarte.',
      article: `## Qué es el periodo ventana

Después de que un microorganismo entra en tu cuerpo, pasa un tiempo hasta que una prueba puede detectarlo. Algunas pruebas buscan el propio microorganismo; otras, proteínas suyas o los anticuerpos, las proteínas que fabrica tu sistema inmunitario como respuesta. El tiempo entre la exposición y el momento en que una prueba da una respuesta fiable se llama periodo ventana. Un resultado negativo dentro de ese periodo puede ser erróneo, por eso la fecha de la exposición importa tanto como la prueba que elijas.

Si te preguntas cuándo hacerte la prueba de VIH tras una exposición, esta herramienta toma la fecha de la posible exposición, la infección que te preocupa y, en el VIH, el tipo de prueba. Te muestra desde qué fecha una prueba puede detectar la infección y desde cuándo un negativo es concluyente, y dónde cae hoy: demasiado pronto, ya se puede hacer la prueba, o ya pasó la fecha concluyente.

## Periodos que usa la calculadora

Las cifras siguen las pautas publicadas habitualmente, como las de los CDC y el NHS.

- **VIH, análisis de sangre NAT (ARN):** puede detectar el VIH desde unos 10 días y es concluyente hacia los 33 días.
- **VIH, análisis de sangre de laboratorio de antígeno/anticuerpo:** detecta desde unos 18 días y es concluyente hacia los 45 días.
- **VIH, prueba rápida de antígeno/anticuerpo con pinchazo en el dedo:** desde unos 18 días, con resultado concluyente hacia los 90 días.
- **VIH, autotest casero solo de anticuerpos:** desde unos 23 días y concluyente hacia los 90 días.
- **Clamidia y gonorrea, exudado u orina:** fiables desde unos 14 días después de la exposición.
- **Sífilis, análisis de sangre:** puede tardar hasta unos 3 meses (90 días) en ser concluyente.

La herramienta usa estos números para calcular las fechas. Tu centro puede emplear plazos algo distintos según su prueba; si es así, sigue su consejo.

## Cómo funciona

Para la prueba y la infección que elijas, la herramienta suma a la fecha de exposición los días del primer momento fiable y de la fecha concluyente. Si hoy es antes de la primera fecha, indica que es pronto. Si hoy está entre las dos, indica que una prueba puede detectar la infección, pero que un negativo debe repetirse. Si hoy es la fecha concluyente o posterior, indica que un negativo es concluyente para esa exposición. En la sífilis no hay una primera fecha firme, así que solo se muestra la concluyente.

En el VIH, además, la herramienta comprueba si la exposición fue hace unos 3 días o menos. En ese caso avisa de que la profilaxis posexposición, conocida como PEP, aún puede funcionar y de que debes buscar atención urgente.

## Un ejemplo con números

Imagina que tuviste una relación sin preservativo el 1 de marzo y hoy es 21 de marzo, es decir, han pasado 20 días. Te preocupa el VIH y planeas hacerte un análisis de laboratorio de antígeno/anticuerpo. La primera fecha fiable es el día 18, o sea el 19 de marzo; la fecha concluyente es el día 45, que cae el 15 de abril, porque 1 de marzo más 45 días es el 15 de abril. Hoy es el día 20: la prueba ya es posible y un positivo sería real, pero un negativo no sería definitivo. La herramienta sugiere repetirla a partir del 15 de abril. Si en cambio usaras un autotest casero solo de anticuerpos, el día 20 seguiría siendo pronto, porque su primera fecha es el día 23, es decir, el 24 de marzo.

## VIH: actúa en las primeras 72 horas

Si crees que pudiste exponerte al VIH en las últimas 72 horas, acude cuanto antes a urgencias o a un centro de salud sexual y pregunta por la PEP. Es un tratamiento de corta duración que puede evitar que el VIH se establezca, y funciona mejor cuanto antes se empieza. No esperes a un resultado de prueba para preguntar. En muchos lugares también se ofrece a través de farmacias o líneas de ayuda, así que consulta con el servicio de salud de tu zona.

## Qué prueba elegir y dónde hacerla

Si puedes elegir, el análisis de sangre de laboratorio de antígeno/anticuerpo es una buena opción para el VIH, porque detecta la infección antes y llega a un resultado concluyente antes que la mayoría de las pruebas rápidas y caseras. La prueba NAT es la más temprana, pero suele reservarse para situaciones concretas, como tras una exposición de alto riesgo, y es un profesional quien decide cuándo hace falta. Las pruebas rápidas y los autotests son cómodos y privados, y resultan muy útiles siempre que esperes a la fecha concluyente antes de dar un negativo por definitivo.

Normalmente puedes hacerte la prueba en un centro de salud sexual, en planificación familiar, en tu centro de atención primaria, en un hospital, en una ONG o en una farmacia que las ofrezca. Muchos servicios son gratuitos o de bajo coste y confidenciales. El personal está acostumbrado a estas consultas y no te juzgará. Si no sabes adónde ir, llama a la línea de salud de tu zona.

Lleva la fecha de la exposición y, si puedes, el tipo de exposición, por ejemplo relación vaginal, anal u oral, o un pinchazo con aguja. Eso ayuda a elegir qué pruebas y qué plazos encajan con tu situación.

## Qué puede y qué no puede decirte un resultado

Un positivo debe confirmarse en un centro sanitario y, a partir de ahí, puede empezar el tratamiento. Un negativo hecho después de la fecha concluyente, sin nuevas exposiciones desde entonces, es un resultado fiable. Un negativo anterior no descarta la infección. Si ha habido otras exposiciones después de la primera, cuenta desde la más reciente. Si tienes síntomas, hazte la prueba sea cual sea la fecha y cuéntale al profesional lo que notas.

Algunas infecciones no dan síntomas con frecuencia. La clamidia y la gonorrea, en particular, pueden pasar desapercibidas, así que no tener síntomas no es motivo para saltarte la prueba.

## Otras infecciones

La hepatitis B y C, el herpes, el VPH, la tricomoniasis y el Mycoplasma genitalium tienen pruebas y periodos distintos, y algunas no forman parte de los controles habituales. Pregunta en un centro qué pruebas se ajustan a tu situación. En muchos lugares hay vacunas contra la hepatitis B y el VPH, y vale la pena informarse.

## Cómo protegerte y proteger a otros mientras esperas

Hasta tener un resultado concluyente, usa preservativo o evita las relaciones, y si das positivo valora avisar a tus parejas recientes para que también se hagan la prueba. Muchos centros pueden ayudar a avisarlas sin revelar tu nombre. Para la mayoría de las infecciones de transmisión sexual existe tratamiento, y muchas se resuelven con un ciclo corto de antibióticos; el VIH, con tratamiento, es hoy una condición crónica controlable.

## Errores y mitos frecuentes

- **Hacerte la prueba al día siguiente de una exposición.** Es demasiado pronto para cualquier prueba.
- **Tomar un único negativo como respuesta final.** Un negativo dentro del periodo ventana debe repetirse.
- **No hacerte la prueba porque te encuentras bien.** Muchas infecciones no dan síntomas.
- **Esperar al resultado para pedir la PEP.** La PEP depende del tiempo.
- **Creer que un autotest es tan temprano como uno de laboratorio.** Los de solo anticuerpos tienen periodos más largos.
- **Ignorar nuevas exposiciones.** El reloj se reinicia desde la última exposición.

## Cuándo buscar atención

Busca atención urgente si pudiste exponerte al VIH en las últimas 72 horas o si has sufrido una agresión sexual. Consulta pronto con un profesional si tienes flujo inusual, dolor al orinar, llagas, sarpullido, dolor en la parte baja del abdomen, dolor en las relaciones o ganglios inflamados. Si estás embarazada, cuéntale a tu profesional cualquier exposición, porque algunas infecciones pueden afectar al bebé.

## Límites de esta herramienta

La herramienta solo muestra periodos ventana habituales. No puede decirte si estás infectada o infectado y no sustituye a la prueba ni al consejo de un profesional sanitario. Sigue las indicaciones del servicio que te pidió la prueba.

## Tu privacidad

Tus fechas se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
