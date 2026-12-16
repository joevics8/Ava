import type { Tool } from '../types';

export const tool: Tool = {
  id: 'perimenopause-symptom-checker',
  category: 'cycle',
  related: ['period-calculator', 'irregular-cycle-predictor', 'period-return-timeline', 'pregnancy-test-timing', 'lab-reference-ranges'],
  text: {
    en: {
      slug: 'perimenopause-symptom-checker',
      title: 'Perimenopause Symptom Checker: Am I in It?',
      h1: 'Perimenopause Symptom Checker',
      description: 'Answer a few questions about your age, periods, hot flushes, sleep and mood to see how closely they match perimenopause, and when to see a doctor.',
      intro: 'Answer a short checklist about your age, your periods and the symptoms you have noticed. You will see how closely the pattern resembles the menopause transition, what it does not explain, and when to see a doctor. It is not a diagnosis.',
      faqs: [
        { q: 'What are the first signs of perimenopause?', a: 'The most common first sign is a change in your periods, such as shorter or longer gaps, or lighter or heavier bleeding. Hot flushes, night sweats, poor sleep, mood changes and vaginal dryness often follow, but they vary a lot from woman to woman.' },
        { q: 'What age does perimenopause start?', a: 'It usually starts in the 40s, although some women notice changes in their late 30s. The average age at menopause in the UK is about 51, and symptoms commonly last several years, sometimes up to 7 to 9 years or longer.' },
        { q: 'What is the difference between perimenopause and menopause?', a: 'Perimenopause is the run-up, when hormones fluctuate and periods change. Menopause is a single point, confirmed when you have had no period for 12 months in a row. The years after that are called postmenopause.' },
        { q: 'Do I need a blood test to know if I am in perimenopause?', a: 'Usually not. If you are over 45 with typical symptoms, a doctor can usually recognise perimenopause without tests. Hormone levels swing from week to week, so one result can be misleading. Tests may be offered if you are under 45 or the picture is unclear.' },
        { q: 'Can I still get pregnant in perimenopause?', a: 'Yes. Fertility falls but ovulation can still happen, even with irregular periods. If you do not want a pregnancy, keep using contraception until a doctor advises you can stop, usually 2 years after your last period if under 50 and 1 year if over 50.' },
        { q: 'What else can cause symptoms like perimenopause?', a: 'Thyroid problems, anaemia, pregnancy, stress, depression, some medicines and hormonal contraception can all cause similar symptoms. That is why very heavy bleeding, bleeding after sex or between periods, and unexplained weight change should be checked rather than assumed to be perimenopause.' },
        { q: 'When should I see a doctor about perimenopause?', a: 'See a doctor if symptoms affect your sleep, mood, work or relationships, if bleeding is very heavy or lasts longer than 7 days, or if you bleed after 12 months without a period. Periods that skip or stop before 40 also need a proper check.' },
      ],
      cta: 'Ava, the Telegram bot, can help you track your cycle and symptoms to bring to your appointment.',
      article: `## What this perimenopause symptom checker does

This is a short checklist, not a test. You enter your age, describe what your periods have been doing, tick the symptoms you have noticed, and tick any warning features. The tool then shows how closely your pattern resembles the menopause transition, what is not explained by it, and when to see a doctor.

It never diagnoses. Only a doctor who knows your history can tell you what is behind your symptoms, and the answers stay in your browser.

## Perimenopause, menopause and postmenopause

These words describe different stages.

- **Perimenopause** is the transition before your periods stop. Hormones, especially oestrogen, rise and fall unpredictably, and symptoms begin.
- **Menopause** is a single point in time. It is confirmed when you have had no period for 12 months in a row, with no other reason such as pregnancy, hormonal contraception or surgery.
- **Postmenopause** is all the years after that.

## Average ages

- Menopause usually happens between 45 and 55. The average age in the UK is about 51.
- Perimenopause usually begins in the 40s, though some women notice changes in their late 30s.
- Symptoms commonly last several years. The NHS says 7 to 9 years or longer is common.
- Menopause between 40 and 45 is called early menopause. Before 40 it is called premature menopause or premature ovarian insufficiency. Both need a medical check.

Ages vary between women and between populations, so treat these as a guide. Smoking, some cancer treatments, removal of the ovaries and a family history can bring menopause earlier.

## Common symptoms

Not everyone has all of them, and some women have very few.

- Periods that change: shorter or longer gaps, skipped periods, lighter or heavier bleeding
- Hot flushes and night sweats
- Poor sleep, even without sweats
- Low mood, anxiety, irritability, brain fog
- Vaginal dryness, discomfort during sex, lower sex drive
- More urinary urgency or urine infections
- Aching joints, headaches, palpitations

Hot flushes, night sweats and vaginal dryness are the most typical of falling oestrogen. Poor sleep, low mood and brain fog are common in perimenopause but are also common for many other reasons, so the checker gives them less weight.

## How the checker works

Each answer adds points: your age band, the pattern of your periods, and the symptoms you ticked, with the more typical symptoms counting for more. The total is turned into one of four plain descriptions:

- the pattern does not strongly resemble the transition
- it partly resembles it
- it closely resembles it
- you have gone 12 months or more without a period, which fits the definition of menopause

The result is a description of a pattern, not a prediction or a diagnosis. Under 40 it never says closely, because other causes need to be looked at first. If your periods are hidden by hormonal contraception, a hormonal coil, hysterectomy, pregnancy or breastfeeding, the checker says periods are not a useful guide and stays modest.

## What perimenopause does not explain

This is the part many online quizzes skip. Some things are not simply "the change" and should be checked.

- **Very heavy bleeding**, such as soaking a pad or tampon every hour or two or passing large clots. This can cause anaemia and can be due to fibroids or polyps.
- **Bleeding between periods or after sex.**
- **Periods lasting longer than 7 days**, or cycles shorter than 21 days.
- **Any bleeding after 12 months without a period.** It is usually not serious, but it must always be checked.
- **Thyroid symptoms.** An overactive thyroid can cause a racing heart, trembling, heat intolerance and weight loss. An underactive one can cause tiredness, feeling cold, dry skin and low mood. A simple blood test can tell the difference.
- **Pelvic pain or bloating that does not settle.**
- **A late period when you could be pregnant.** Do a pregnancy test first.
- **Chest pain, fainting, or feeling hopeless or thinking of harming yourself.** These need help the same day.

## Do I need a blood test?

If you are over 45 and have typical symptoms, a doctor can usually recognise perimenopause from your story alone. Hormone tests are not usually needed, and one result can mislead because levels change from week to week. Tests are more useful under 45, when the picture is unclear, or to rule out other causes such as thyroid problems and anaemia.

## Contraception and pregnancy

Falling fertility does not mean no fertility. If you do not want to conceive, keep using contraception until a doctor says you can stop. The usual advice is 2 years after your last period if you are under 50, and 1 year if you are 50 or older. Hormonal methods can mask the signs, so a doctor can help you plan the right time to stop.

## Why symptoms can feel so different

Perimenopause is not a steady decline. Oestrogen can swing higher and lower than usual from month to month, so you may have a run of bad weeks followed by a calm spell. That is why many women doubt themselves, or are told it is stress. A pattern that keeps coming back over several months is more telling than a single bad week.

Other things can make the same symptoms feel worse: caring responsibilities, work pressure, a poor sleep routine, some medicines and low iron. Looking at the whole picture, rather than one symptom at a time, helps your doctor work out what to treat first.

## Talking to your doctor

It can be hard to raise these topics. A few lines can help:

- "My periods have changed over the last few months, and I would like to know if this could be perimenopause."
- "My sleep and mood have changed and it is affecting my work."
- "Can we check my thyroid and iron levels as well?"

If you feel dismissed, you can ask for the conversation to be noted in your records, or ask to see another doctor.

## What can help

You do not have to wait it out. Options include:

- hormone replacement therapy (HRT), which is the most effective treatment for hot flushes for most women
- non-hormonal medicines and talking therapies such as cognitive behavioural therapy
- vaginal oestrogen for dryness
- regular physical activity, not smoking, less alcohol and caffeine, and a cooler bedroom

A symptom diary is useful. Note period dates, flushes, sleep and mood for a few weeks and take it to your appointment.

## When to see a doctor

Get help the same day for chest pain, fainting, or thoughts of harming yourself. Book an appointment soon for very heavy bleeding, bleeding between periods or after sex, any bleeding after 12 months without a period, periods that skip or stop before 40, or thyroid-type symptoms. Book a routine appointment if symptoms affect your sleep, mood, work or relationships.

## Wherever you live

Menopause is a normal stage of life everywhere, but it is often not talked about. You can start with a general practitioner, a gynaecologist or a clinic you trust. Ask for a thyroid test and a blood count if you feel exhausted, and say clearly which symptoms bother you most. Take your symptom diary with you.`,
    },
    es: {
      slug: "test-de-perimenopausia",
      title: "Test de Perimenopausia: ¿Son Síntomas del Cambio?",
      h1: "Test de perimenopausia",
      description: "Responde unas preguntas sobre tu edad, tu regla, sofocos, sueño y ánimo para ver cuánto se parecen a la perimenopausia y cuándo ir al médico.",
      intro: "Responde una lista breve sobre tu edad, tu regla y los síntomas que has notado. Verás cuánto se parece tu patrón a la transición a la menopausia, qué cosas no se explican por ella y cuándo conviene consultar a un médico. No es un diagnóstico.",
      faqs: [
        { q: "¿Cuáles son los primeros signos de perimenopausia?", a: "El más común es un cambio en la regla: intervalos más cortos o más largos, o sangrado más ligero o más abundante. Suelen seguirle sofocos, sudores nocturnos, mal sueño, cambios de ánimo y sequedad vaginal, aunque varían mucho de una mujer a otra." },
        { q: "¿A qué edad empieza la perimenopausia?", a: "Suele empezar en la década de los 40, aunque algunas mujeres notan cambios al final de los 30. La edad media de la menopausia ronda los 51 años y los síntomas suelen durar varios años, a veces entre 7 y 9 o más." },
        { q: "¿Cuál es la diferencia entre perimenopausia y menopausia?", a: "La perimenopausia es la etapa previa, en la que las hormonas fluctúan y la regla cambia. La menopausia es un único momento que se confirma cuando llevas 12 meses seguidos sin regla. Los años posteriores se llaman posmenopausia." },
        { q: "¿Necesito un análisis de sangre para saber si estoy en la perimenopausia?", a: "Normalmente no. Si tienes más de 45 años y síntomas típicos, un médico suele reconocerla sin pruebas. Las hormonas oscilan de una semana a otra, así que un solo resultado puede confundir. Pueden pedirse análisis si tienes menos de 45 años o el cuadro no está claro." },
        { q: "¿Puedo quedarme embarazada durante la perimenopausia?", a: "Sí. La fertilidad baja, pero la ovulación aún puede producirse, incluso con reglas irregulares. Si no quieres un embarazo, sigue usando anticoncepción hasta que un médico te diga que puedes dejarla, normalmente 2 años tras la última regla si tienes menos de 50 años y 1 año si tienes más." },
        { q: "¿Qué otras cosas pueden causar síntomas parecidos?", a: "Problemas de tiroides, anemia, embarazo, estrés, depresión, algunos medicamentos y la anticoncepción hormonal pueden dar síntomas similares. Por eso el sangrado muy abundante, el sangrado tras el sexo o entre reglas y los cambios de peso sin explicación deben revisarse y no darse por perimenopausia." },
        { q: "¿Cuándo debo ir al médico por la perimenopausia?", a: "Si los síntomas afectan tu sueño, tu ánimo, tu trabajo o tus relaciones, si el sangrado es muy abundante o dura más de 7 días, o si sangras tras 12 meses sin regla. Una regla que se salta o desaparece antes de los 40 también necesita una revisión adecuada." },
      ],
      cta: "Ava, el bot de Telegram, te ayuda a registrar tu ciclo y tus síntomas para llevarlos a la consulta.",
      article: `## Qué hace este test de perimenopausia

Esta herramienta es una lista de comprobación breve, no una prueba médica. Indicas tu edad, describes cómo se ha comportado tu regla en el último año, marcas los síntomas que has notado y señalas si hay alguna señal de alerta. Con eso, te muestra cuánto se parece tu patrón a la transición a la menopausia, qué cosas no se explican por ella y cuándo conviene consultar a un médico.

No diagnostica: solo un profesional que conozca tu historia puede decir qué hay detrás de tus síntomas.

## Perimenopausia, menopausia y posmenopausia

- La perimenopausia es la transición previa a la última regla. Las hormonas, sobre todo los estrógenos, suben y bajan de forma impredecible y empiezan los síntomas.
- La menopausia es un momento concreto. Se confirma cuando llevas 12 meses seguidos sin regla y no hay otra razón, como embarazo, anticoncepción hormonal o cirugía.
- La posmenopausia es todo el tiempo que viene después.

## Edades de referencia

- La menopausia suele llegar entre los 45 y los 55 años. La edad media ronda los 51.
- La perimenopausia suele empezar en la década de los 40, aunque algunas mujeres notan cambios al final de los 30.
- Los síntomas suelen durar varios años. Se citan duraciones de entre 4 y 9 años, y en algunas mujeres es más.
- La menopausia entre los 40 y los 45 años se llama precoz. Antes de los 40 se habla de menopausia prematura o insuficiencia ovárica prematura. En ambos casos conviene una revisión médica.

Son cifras orientativas. El tabaco, algunos tratamientos oncológicos y la extirpación de los ovarios pueden adelantar la menopausia.

## Síntomas de la perimenopausia

No todas las mujeres tienen todos, y algunas tienen muy pocos. Los más frecuentes son:

- cambios en la regla: intervalos más cortos o más largos, reglas que se saltan, sangrado más ligero o más abundante
- sofocos y sudores nocturnos
- mal sueño, incluso sin sudores
- ánimo bajo, ansiedad, irritabilidad y niebla mental
- sequedad vaginal, molestias en las relaciones sexuales y menos deseo
- más urgencia al orinar o infecciones de orina
- dolor de articulaciones, dolores de cabeza y palpitaciones

Los primeros signos de perimenopausia casi siempre empiezan por la regla. Los sofocos, los sudores nocturnos y la sequedad vaginal son los más típicos de la bajada de estrógenos. El mal sueño, el ánimo bajo y la niebla mental aparecen en la perimenopausia, pero también por otras muchas razones, y por eso el test les da menos peso.

## Cómo funciona la comprobación

Cada respuesta suma puntos: tu franja de edad, el patrón de tu regla y los síntomas que marcas, con más peso para los más característicos. Por ejemplo, los sofocos, los sudores nocturnos y la sequedad vaginal suman 2 puntos cada uno, y el resto de síntomas, 1. El total se traduce en una de cuatro descripciones:

- tu patrón no se parece mucho a la transición
- se parece en parte
- se parece mucho
- llevas 12 meses o más sin regla, lo que encaja con la definición de menopausia

El resultado describe un patrón, no es una predicción ni un diagnóstico. Antes de los 40 años nunca dice que se parece mucho, porque primero hay que descartar otras causas. Y si tu regla queda oculta por anticoncepción hormonal, un DIU hormonal, una histerectomía, un embarazo o la lactancia, el test avisa de que la regla no sirve de guía y se mantiene prudente.

## Un ejemplo con números

Imagina a una mujer de 47 años cuya regla ha cambiado de ritmo y que tiene sofocos, sudores nocturnos y problemas para dormir. Los puntos serían: 2 por la edad (entre 45 y 55), 3 por el cambio en la regla, 2 por los sofocos, 2 por los sudores nocturnos y 1 por el sueño. Total: 2 + 3 + 2 + 2 + 1 = 10. Con 9 puntos o más, el test dice que las respuestas se parecen mucho a la transición.

Otra mujer de 43 años con la regla regular que solo marca mal sueño y ánimo bajo suma 1 + 0 + 1 + 1 = 3. Con menos de 5 puntos, el resultado es que no se parece mucho. Eso no significa que no le pase nada: significa que el patrón no es el típico y que conviene mirar otras causas. Entre 5 y 8 puntos, por ejemplo 47 años con la regla cambiada y ningún síntoma (2 + 3 = 5), hay algunos rasgos, pero no un patrón claro.

## Lo que la perimenopausia no explica

Algunas cosas no son simplemente el cambio y deben revisarse.

- El sangrado muy abundante, como empapar una compresa o un tampón cada una o dos horas o expulsar coágulos grandes. Puede causar anemia y deberse a miomas o pólipos.
- El sangrado entre reglas o después de las relaciones sexuales.
- Las reglas de más de 7 días o los ciclos de menos de 21 días.
- Cualquier sangrado tras 12 meses sin regla. Suele no ser grave, pero siempre hay que revisarlo.
- Los síntomas de tiroides. Un tiroides hiperactivo puede dar latidos acelerados, temblor, intolerancia al calor y pérdida de peso. Uno hipoactivo, cansancio, sensación de frío, piel seca y ánimo bajo. Un análisis de sangre sencillo permite distinguirlos.
- El dolor pélvico o la hinchazón que no se pasan.
- Un retraso de la regla cuando podrías estar embarazada: primero, una prueba de embarazo.
- El dolor en el pecho, los desmayos, la sensación de desesperanza o los pensamientos de hacerte daño. Necesitan ayuda el mismo día.

## ¿Hace falta un análisis de sangre?

Si tienes más de 45 años y síntomas típicos, un médico suele reconocer la perimenopausia solo con tu historia. Un único resultado hormonal puede confundir porque los niveles cambian de una semana a otra. Los análisis resultan más útiles antes de los 45, cuando el cuadro no está claro o para descartar tiroides o anemia.

## Anticoncepción y embarazo

Que baje la fertilidad no significa que desaparezca. Si no quieres un embarazo, sigue usando anticoncepción hasta que un médico te diga que puedes dejarla. La pauta habitual es esperar 2 años después de la última regla si tienes menos de 50 años y 1 año si tienes 50 o más.

## Por qué los síntomas se sienten tan distintos de una mujer a otra

La perimenopausia no es una bajada constante. Los estrógenos pueden subir y bajar de un mes a otro, así que puedes tener varias semanas malas seguidas de una etapa tranquila. Un patrón que se repite durante varios meses dice más que una sola mala semana.

## Errores y mitos frecuentes

- Pensar que solo cuenta si la regla desaparece: los síntomas pueden empezar años antes.
- Creer que ya no puedes quedarte embarazada porque tu ciclo es irregular.
- Atribuirlo todo a la perimenopausia, incluido el sangrado abundante o el que aparece entre reglas.
- Tomar el resultado de un test como un diagnóstico.

## Cómo prepararte para la consulta

Un diario de síntomas es muy útil. Apunta durante unas semanas las fechas de la regla, los sofocos, el sueño y el ánimo, y llévalo a la consulta. Puedes decir, por ejemplo: mi regla ha cambiado en los últimos meses y me gustaría saber si podría ser perimenopausia. Y preguntar si conviene revisar también el tiroides y el hierro.

## Qué puede ayudar

Entre las opciones están la terapia hormonal sustitutiva, que para la mayoría de las mujeres es el tratamiento más eficaz contra los sofocos, los medicamentos sin hormonas, las terapias psicológicas como la cognitivo-conductual, los estrógenos vaginales para la sequedad, la actividad física regular, no fumar, reducir el alcohol y la cafeína y mantener el dormitorio fresco. Un profesional debe valorar contigo las ventajas y los riesgos de cada una.

## Cuándo acudir al médico

Busca ayuda el mismo día si tienes dolor en el pecho, desmayos o pensamientos de hacerte daño. Pide cita pronto si tienes sangrado muy abundante, sangrado entre reglas o tras el sexo, cualquier sangrado tras 12 meses sin regla, una regla que se salta o desaparece antes de los 40 o síntomas de tiroides. Pide una cita de rutina si los síntomas afectan tu sueño, tu ánimo, tu trabajo o tus relaciones.

## Límites de esta herramienta

El test solo usa lo que tú indicas. No mide hormonas, no examina nada y no puede decirte la causa de tus síntomas ni cuánto durará tu transición. Úsalo como punto de partida para hablar con un profesional.

## Tu privacidad

Los datos que escribes se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
