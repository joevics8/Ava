import type { Tool } from '../types';

export const tool: Tool = {
  id: 'missed-pill-calculator',
  category: 'contraception',
  related: ['emergency-contraception-window', 'pregnancy-test-timing', 'period-return-timeline'],
  text: {
    en: {
      slug: 'missed-pill-calculator',
      title: 'Missed Pill Calculator: What to Do Next',
      h1: 'Missed Pill Calculator',
      description: 'Missed a pill? Choose your pill type and how many you missed to see what to do, how long to use condoms and whether you need emergency contraception.',
      intro: 'Choose your pill type, how late you are and which week of the pack you are in. You get clear steps based on standard sexual health guidance.',
      faqs: [
        { q: 'What should I do if I miss one combined pill?', a: 'Take it as soon as you remember, even if that means two pills in one day, and carry on as usual. For a single missed pill you are still protected and do not need extra contraception.' },
        { q: 'What if I miss two or more combined pills?', a: 'Take the most recent missed pill now, keep taking the rest, and use condoms or avoid sex until you have taken pills for 7 days in a row. Depending on the week of the pack and whether you had sex, you may need emergency contraception.' },
        { q: 'How late is too late for the progestogen-only pill?', a: 'It depends on the type. A traditional progestogen-only pill has a 3-hour window, desogestrel pills have a 12-hour window and the drospirenone pill has a 24-hour window. If you are later than that, take the missed pill and use condoms.' },
        { q: 'Do I need a pregnancy test after missing pills?', a: 'If you had sex without a condom after missing pills, take a pregnancy test about 3 weeks later, or sooner if your period is late or unusually light.' },
      ],
      cta: 'Ava can answer your contraception questions and remind you to take your pill.',
      article: `## Why missed pills matter

Birth control pills work by keeping hormone levels steady enough to stop ovulation, which is the release of an egg. They also thicken the mucus at the neck of the womb, which makes it harder for sperm to get through. When a pill is missed or taken late, the hormone level can fall and ovulation may be able to restart. How much risk that creates depends on the type of pill, how late you are, how many pills were missed and where you are in the pack.

This tool follows mainstream guidance from bodies such as the FSRH, the NHS and the CDC, and it is deliberately cautious. When in doubt, the advice is to use condoms and ask a pharmacist or clinician. It asks about the type of pill, how late you are and, for the combined pill, where in the pack the missed pills fell. It then gives a clear set of steps, the number of days of backup protection and whether to ask about emergency contraception.

## Which pill do you take?

There are two main kinds.

- **Combined pill.** It contains oestrogen and progestogen. It comes in 21-day packs with a 7-day break, or 28-day packs with 7 inactive pills.
- **Progestogen-only pill.** It contains only progestogen. The time window to take it is narrower and depends on the type: a traditional pill has a 3-hour window, a desogestrel pill has a 12-hour window and a drospirenone pill has a 24-hour window.

Check the leaflet in your pack if you are not sure which you have. The tool uses these windows to decide whether you are still protected.

## Combined pill: what the tool advises

- **Taken late but inside the window, or one pill missed (less than 48 hours late):** take the pill as soon as you remember, even if that means two pills on the same day, and carry on as usual. You are still protected, and you do not need condoms or emergency contraception.
- **Two or more pills missed (48 hours or more):** take the most recent missed pill now, and leave any earlier ones. Carry on with the pack at your usual time, and use condoms or avoid sex until you have taken pills for 7 days in a row.
- **Week 1 of the pack:** if you had sex without a condom in the pill-free break or since, you may need emergency contraception, so ask a pharmacist or clinic the same day.
- **Week 2:** emergency contraception is not usually needed if you took the previous 7 pills correctly.
- **Week 3:** finish the active pills and start the next pack straight away. With a 28-day pack, skip the inactive pills. With a 21-day pack, skip the 7-day break. You may not have a period until the end of the next pack, and light spotting is common.

## Progestogen-only pill: what the tool advises

If you are later than your pill's window, take one missed pill now. If you missed several, take just one. Take the next pill at your usual time, even if that means two on one day. Then use condoms, or avoid sex, for 2 days with the traditional and desogestrel pills, and for 7 days with the drospirenone pill. If you had sex without a condom since the missed pill, you may need emergency contraception.

## A worked example

Suppose you take a combined pill from a 28-day pack, and you realise that you missed the pills on days 9 and 10, in the second week. You have not missed any pills before. The tool says to take the day 10 pill now, take the rest of the pack as normal, and use condoms for 7 days from today. It adds that emergency contraception is not usually needed in week 2 if the previous 7 pills were taken correctly.

Now suppose the missed pills were days 2 and 3, which is week 1, and you had sex without a condom last night. The tool advises you to take the missed pill now, use condoms for 7 days, and ask a pharmacist or clinic today about emergency contraception. It also suggests a pregnancy test about 3 weeks after the sex.

## When emergency contraception may be needed

Emergency contraception can prevent pregnancy after sex without a condom, and it works best when taken as soon as possible. The copper IUD works for up to 5 days and is the most effective option. A tablet can work for up to 3 days for levonorgestrel or up to 5 days for ulipristal, but it is less effective the later it is taken. A pharmacist, sexual health clinic or doctor can advise which is suitable for you. Do not wait for symptoms.

## Vomiting, diarrhoea and other medicines

If you vomit within 3 hours of taking a pill, or have severe diarrhoea for more than 24 hours, count the pill as missed and use the steps above. Some other medicines, including some medicines for seizures, tuberculosis and HIV, and the herbal remedy St John's wort, can reduce how well the pill works. Tell any prescriber or pharmacist that you use the pill, and ask whether you need extra protection.

## Building habits that make missed pills less likely

Most missed pills come from a break in routine, so a few small habits help.

- **Tie the pill to a daily habit,** such as brushing your teeth, and keep the pack where you will see it.
- **Set a phone alarm** at the same time every day, and ask Ava or your phone to remind you.
- **Keep a spare pack or strip** in your bag for travel or nights away from home.
- **Order your next pack early,** so you do not run out. Ask about getting several months at a time.
- **Plan for time zones.** If you travel across time zones, ask a pharmacist how to adjust.
- **Check your timing after illness.** Vomiting and diarrhoea count as missed pills.

If you often forget pills, talk to a clinician about longer-acting options such as the implant, the injection or a coil, which do not depend on a daily routine.

## Common mistakes and myths

- **Doubling up on every missed pill.** Follow the steps for your pill type, since taking extra pills is not always right.
- **Treating the pill-free break as part of a longer break.** Do not lengthen the break.
- **Assuming a light bleed means you are protected.** Bleeding does not prove the pill is working.
- **Ignoring the pill's window.** A progestogen-only pill has a strict window.
- **Skipping condoms after a missed pill.** Backup is needed for the stated number of days.
- **Waiting for a missed period to test.** Test 3 weeks after sex without a condom.

## When to seek help

Ask a pharmacist, clinic or doctor if you are unsure which advice applies, if you have missed pills more than once, if you have vomited, if you are taking other medicines, or if you think you could be pregnant. Seek urgent medical care for severe one-sided belly pain, heavy bleeding, dizziness or fainting, because these can be signs of an ectopic pregnancy. If you are on the pill and have chest pain, a swollen painful leg, sudden breathlessness or a severe headache with vision changes, seek urgent care.

## Limits of this tool

This tool follows general guidance. Your brand, health conditions and other medicines may change what is right for you. It cannot confirm that you are protected or that you are not pregnant. Check the leaflet in your pack and ask a clinician if you are unsure.

## Your privacy

Your answers stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: "que-hacer-si-olvido-una-pastilla-anticonceptiva",
      title: "Olvidé la Píldora: Qué Hacer Según Tu Caso",
      h1: "Calculadora de píldora olvidada",
      description: "¿Olvidaste una pastilla anticonceptiva? Elige tu píldora y cuántas olvidaste para ver qué hacer, cuántos días usar preservativo y si necesitas emergencia.",
      intro: "Elige tu tipo de píldora, cuánto te has retrasado y en qué semana del envase estás. Verás unos pasos claros basados en las pautas habituales de salud sexual.",
      faqs: [
        { q: "¿Qué hago si olvido una pastilla de la píldora combinada?", a: "Tómala en cuanto te acuerdes, aunque eso signifique tomar dos pastillas el mismo día, y sigue como siempre. Con una sola pastilla olvidada sigues protegida y no necesitas método adicional." },
        { q: "¿Y si olvido dos o más pastillas de la píldora combinada?", a: "Toma ahora la última que olvidaste, sigue con las demás y usa preservativo o evita las relaciones hasta haber tomado pastillas 7 días seguidos. Según la semana del envase y si hubo relaciones, puede que necesites anticoncepción de emergencia." },
        { q: "¿Cuánto retraso admite la píldora solo de progestágeno?", a: "Depende del tipo: la tradicional tiene un margen de 3 horas, la de desogestrel de 12 horas y la de drospirenona de 24 horas. Si te retrasas más, toma la pastilla olvidada y usa preservativo." },
        { q: "¿Necesito una prueba de embarazo si olvidé pastillas?", a: "Si tuviste relaciones sin preservativo tras olvidar pastillas, hazte una prueba unas 3 semanas después, o antes si la regla se retrasa o es inusualmente escasa." },
        { q: "¿Los vómitos o la diarrea afectan a la píldora?", a: "Sí. Si vomitas en las 3 horas siguientes a tomarla o tienes diarrea intensa más de 24 horas, cuenta esa pastilla como olvidada y sigue los pasos de la herramienta." },
      ],
      cta: "Ava puede resolver tus dudas sobre anticoncepción y recordarte cuándo tomar la píldora.",
      article: `## Por qué importa una pastilla olvidada

La píldora anticonceptiva funciona manteniendo las hormonas en un nivel lo bastante estable como para impedir la ovulación, es decir, la salida del óvulo. Además espesa el moco del cuello del útero, lo que dificulta el paso de los espermatozoides. Cuando una pastilla se olvida o se toma tarde, el nivel hormonal puede bajar y la ovulación podría reiniciarse. Cuánto riesgo supone depende del tipo de píldora, del retraso, de cuántas pastillas se han olvidado y de en qué punto del envase estás.

Si buscas qué hacer si olvidas una pastilla anticonceptiva, esta calculadora sigue las pautas habituales de organismos como la FSRH, el NHS y los CDC, y es deliberadamente prudente: ante la duda, la recomendación es usar preservativo y consultar con un farmacéutico o un profesional sanitario. Te pregunta qué píldora tomas, cuánto te has retrasado y, si es combinada, en qué semana del envase caen las pastillas olvidadas. Con eso te muestra unos pasos claros, los días de protección adicional y si conviene preguntar por la anticoncepción de emergencia.

## Qué píldora tomas

Hay dos grandes tipos.

- **Píldora combinada.** Contiene estrógeno y progestágeno. Viene en envases de 21 días con un descanso de 7 días, o de 28 días con 7 pastillas inactivas.
- **Píldora solo de progestágeno.** Contiene únicamente progestágeno y su margen horario es más estrecho, según el tipo: la tradicional tiene un margen de 3 horas, la de desogestrel de 12 horas y la de drospirenona de 24 horas.

Si no estás segura o seguro de cuál es la tuya, mira el prospecto del envase o pregunta en la farmacia. La herramienta usa estos márgenes para decidir si sigues protegida.

## Píldora combinada: qué indica la herramienta

- **Retraso de menos de 24 horas, o una sola pastilla olvidada (menos de 48 horas desde la última):** tómala en cuanto te acuerdes, aunque tengas que tomar dos el mismo día, y sigue como siempre. Continúas protegida y no necesitas preservativo ni anticoncepción de emergencia.
- **Dos o más pastillas olvidadas (48 horas o más):** toma ahora la última que olvidaste y deja las anteriores. Sigue con el envase a tu hora habitual y usa preservativo, o evita las relaciones, hasta haber tomado pastillas 7 días seguidos.
- **Semana 1 del envase:** si tuviste relaciones sin preservativo en el descanso o después, puede que necesites anticoncepción de emergencia, así que consulta ese mismo día con una farmacia o un centro de salud.
- **Semana 2:** normalmente no hace falta anticoncepción de emergencia si tomaste bien las 7 pastillas anteriores.
- **Semana 3:** termina las pastillas activas y empieza el siguiente envase de inmediato. En un envase de 28 días, salta las inactivas; en uno de 21, salta el descanso de 7 días. Puede que no tengas la regla hasta el final del siguiente envase, y es frecuente un ligero manchado.

## Píldora solo de progestágeno: qué indica la herramienta

Si te retrasas más que el margen de tu píldora, toma ahora una pastilla olvidada; si olvidaste varias, basta con una. Toma la siguiente a tu hora habitual, aunque sean dos el mismo día. Después usa preservativo, o evita las relaciones, durante 2 días con la píldora tradicional y la de desogestrel, y durante 7 días con la de drospirenona. Si tuviste relaciones sin preservativo desde la pastilla olvidada, puede que necesites anticoncepción de emergencia.

## Un ejemplo con números

Imagina que tomas una píldora combinada de un envase de 28 días y te das cuenta de que olvidaste las pastillas de los días 2 y 3, es decir, de la semana 1. Anoche tuviste relaciones sin preservativo. Hoy es 10 de marzo y te tomas ahora la del día 3. La herramienta te indica que uses preservativo 7 días: 10 de marzo más 7 días es el 17 de marzo, y esa es la fecha desde la que puedes volver a confiar en la píldora. Como estás en la semana 1 y hubo relaciones sin preservativo, te sugiere consultar hoy con una farmacia o un centro sanitario sobre la anticoncepción de emergencia, y hacerte una prueba de embarazo unas 3 semanas después de la relación. Si la relación fue el 9 de marzo, esas 3 semanas son 21 días y caen el 30 de marzo.

Ahora un caso distinto: olvidaste las pastillas de los días 9 y 10, en la semana 2, y las 7 anteriores las tomaste bien. La herramienta indica tomar la del día 10 ahora, seguir con el envase y usar preservativo 7 días. La anticoncepción de emergencia no suele hacer falta en la semana 2 si las 7 pastillas previas fueron correctas.

## Cuándo puede hacer falta anticoncepción de emergencia

La anticoncepción de emergencia puede reducir el riesgo de embarazo tras una relación sin preservativo, y funciona mejor cuanto antes se use. El DIU de cobre sirve hasta 5 días después y es la opción más eficaz. Entre las pastillas, el levonorgestrel se asocia a un plazo de hasta 3 días y el ulipristal de hasta 5 días, y ambas son menos eficaces cuanto más tarde se toman. Si lo que buscas es la píldora del día después o su plazo, la herramienta de anticoncepción de emergencia de este sitio calcula qué opciones siguen disponibles según las horas transcurridas. Una farmacia, un centro de salud sexual o tu médico te dirán cuál te conviene. No esperes a tener síntomas.

## Vómitos, diarrea y otros medicamentos

Si vomitas en las 3 horas siguientes a tomar la pastilla, o tienes diarrea intensa durante más de 24 horas, cuenta esa pastilla como olvidada y sigue los pasos anteriores. Algunos medicamentos, entre ellos ciertos fármacos para las convulsiones, la tuberculosis o el VIH, y la hierba de San Juan, pueden reducir la eficacia de la píldora. Avisa a quien te recete o te dispense medicamentos de que tomas anticonceptivos y pregunta si necesitas protección adicional.

## Hábitos para olvidar menos pastillas

La mayoría de los olvidos se deben a un cambio de rutina, así que ayudan unos pequeños hábitos.

- **Asocia la pastilla a algo diario,** como lavarte los dientes, y deja el envase donde lo veas.
- **Pon una alarma en el móvil** a la misma hora todos los días.
- **Lleva una tira de repuesto** en el bolso para viajes o noches fuera de casa.
- **Pide el siguiente envase con tiempo** para no quedarte sin pastillas, y pregunta si puedes recogerlos para varios meses.
- **Si cruzas husos horarios,** pregunta a un farmacéutico cómo ajustar la hora.
- **Recuerda que vómitos y diarrea cuentan** como pastillas olvidadas.

Si te olvidas a menudo, habla con un profesional sanitario sobre métodos de acción prolongada, como el implante, la inyección o el DIU, que no dependen de una rutina diaria.

## Errores y mitos frecuentes

- **Duplicar la dosis ante cualquier olvido.** Sigue los pasos de tu tipo de píldora: tomar pastillas de más no siempre es lo correcto.
- **Alargar el descanso sin pastillas.** No prolongues el descanso del envase.
- **Pensar que un ligero sangrado prueba que estás protegida.** El sangrado no demuestra que la píldora esté funcionando.
- **Ignorar el margen de la píldora de solo progestágeno.** Es estricto.
- **Saltarte el preservativo tras un olvido.** La protección adicional hace falta durante los días indicados.
- **Esperar a que falte la regla para hacer la prueba.** Hazla unas 3 semanas después de la relación sin preservativo, o antes si la regla se retrasa.

## Cuándo pedir ayuda

Consulta con un farmacéutico, un centro de salud o tu médico si no sabes qué pauta te corresponde, si has olvidado pastillas más de una vez, si has vomitado, si tomas otros medicamentos o si crees que podrías estar embarazada. Busca atención urgente si notas dolor intenso en un lado del abdomen, sangrado abundante, mareo o desmayo, porque pueden ser señales de un embarazo ectópico. Y si tomas la píldora y aparece dolor en el pecho, una pierna hinchada y dolorosa, falta de aire repentina o un dolor de cabeza muy fuerte con alteraciones de la vista, acude a urgencias.

## Límites de esta herramienta

La herramienta se basa en pautas generales. Tu marca, tus problemas de salud y otros medicamentos pueden cambiar lo que te conviene. No puede confirmar que estés protegida ni que no estés embarazada. Revisa el prospecto de tu envase y consulta con un profesional si tienes dudas.

## Tu privacidad

Tus respuestas se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
