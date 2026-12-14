import type { Tool } from '../types';

export const tool: Tool = {
  id: 'lochia-postpartum-bleeding-timeline',
  category: 'pregnancy',
  related: ['period-return-timeline', 'lam-postpartum-fertility', 'pregnancy-weeks-to-months'],
  text: {
    en: {
      slug: 'lochia-postpartum-bleeding-timeline',
      title: 'Lochia Timeline: Bleeding After Birth by Day',
      h1: 'Lochia Timeline: How Long Does Bleeding After Birth Last?',
      description: 'Enter your delivery date to see which stage of postpartum bleeding (lochia) you are likely in, what is normal, and the warning signs that need urgent care.',
      intro: 'Enter your baby\'s birth date and type of birth to see where you are in the lochia timeline, with date windows for each stage. You can also tick any warning signs you have noticed.',
      faqs: [
        { q: 'How long does postpartum bleeding last?', a: 'Lochia usually lasts up to about 6 weeks after birth, and some people have light traces until 8 weeks. It should get lighter and change colour over that time. Bleeding that stays heavy or bright red needs checking.' },
        { q: 'What are the stages of lochia?', a: 'Lochia rubra is red and heaviest in roughly the first 3 to 4 days. Lochia serosa is pink to brown from about day 4 to day 12. Lochia alba is yellowish white and can continue to about 6 weeks.' },
        { q: 'Is bleeding after a C-section different?', a: 'You still bleed from the womb after a caesarean, usually following the same pattern and length. Some people notice it is lighter. Use maternity pads rather than tampons or a cup.' },
        { q: 'When is postpartum bleeding an emergency?', a: 'Get urgent care if you soak a pad every hour, feel dizzy or faint, have a racing heartbeat, or have a fever with a sore tummy. These can be signs of haemorrhage or infection.' },
        { q: 'What size clots are normal after birth?', a: 'Small clots, smaller than a 50p coin or a quarter, can be normal early on. Clots bigger than a golf ball, or lots of clots, should be checked the same day by your midwife or doctor.' },
        { q: 'Why did my bleeding get heavier again?', a: 'A short increase after a lot of activity, or during breastfeeding, can happen as the womb contracts. If bleeding turns bright red again after easing, gets steadily heavier, or smells bad, call your midwife or doctor the same day.' },
        { q: 'Can I use tampons or a menstrual cup after birth?', a: 'It is advised to use maternity pads, not tampons or cups, until your postnatal check at around 6 to 8 weeks. The womb and cervix are healing and there is a higher infection risk.' },
        { q: 'Is lochia the same as my period returning?', a: 'No. Lochia is the womb lining and blood from where the placenta was attached. A true period can return from about 6 weeks if you are not breastfeeding, or much later if you are.' },
      ],
      cta: 'Ava, the Telegram bot, can help you track your recovery and remind you when to check in with your midwife.',
      article: `## What this lochia timeline does

Lochia is the vaginal bleeding and discharge you have after giving birth. It is blood, womb lining and mucus from where the placenta was attached, and it happens whether you had a vaginal birth or a caesarean.

Enter the date of birth and the type of birth. The tool shows the day you are on, which stage of postpartum bleeding is most likely now, and the date window for each stage. You can also tick any warning signs. If any need urgent care, the page will say so clearly.

## The stages of lochia: rubra, serosa and alba

Bleeding after birth usually moves through three stages. The days below count from the day of birth.

| Stage | Typical days | Colour | Flow |
|---|---|---|---|
| Lochia rubra | Day 0 to about 3 or 4 | Dark or bright red | Heaviest, like a heavy period |
| Lochia serosa | About day 4 to 12 | Pink to brown | Lighter and thinner |
| Lochia alba | About day 12 to 6 weeks | Yellowish white or cream | Light discharge or spotting |

These are typical windows from sources such as Cleveland Clinic and the NHS. The stages blend into each other, so you may see a mix of colours for a few days. The tool uses the middle of the usual ranges and does not know your own body.

## How long does postpartum bleeding last?

Most people stop bleeding at around 6 weeks, and some have light traces for up to 8 weeks. The red blood usually fades within the first 1 to 2 weeks. Most health services say it should be gone by about 12 weeks at the latest, though bleeding that goes on past 8 weeks is worth mentioning to your doctor.

Bleeding rarely falls in a straight line. It is normal to have a gush when you stand up after resting, after a feed, or after a lot of activity. Breastfeeding makes the womb contract, which can bring a little extra red blood for a short time. If it settles when you rest, that is usually fine.

## Lochia by day: a quick reference

These are typical patterns, and every body varies:

- Days 1 to 3 or 4: lochia rubra, bright or dark red, like a heavy period, with small clots.
- Days 4 to 10: lochia serosa, thinner and pink or brown.
- From about day 10 to weeks 2 to 4: lochia alba, creamy, yellow or white, and often light.

Bleeding can taper off and then come back lighter for a few days, and total postpartum bleeding commonly lasts up to six weeks. The stages of lochia look much the same after a vaginal birth and after a C-section, although some people bleed a little less after a caesarean. If you are soaking a pad every hour, passing large clots or smelling a foul odour, do not wait for the next stage. Call your midwife or doctor.

## Bleeding after a C-section

Bleeding after a caesarean usually follows the same pattern and length as after a vaginal birth. Some people find it a little lighter, and others find it just as heavy, so do not worry if yours is different from a friend's. You may also have pain or tenderness around the wound, which is separate from the bleeding. Check the wound for redness, swelling or discharge too, and report anything unusual.

## What is normal in the first weeks

- Bleeding heaviest in the first days, needing a thick pad every few hours.
- Small clots early on, smaller than a 50p coin.
- Period-like cramps (afterpains) as the womb shrinks, especially while breastfeeding.
- A mild, earthy or musty smell, similar to a period.
- Colour changing from red to pink to brown to cream.
- Spotting that comes and goes in the later weeks.

Use very absorbent maternity pads. Avoid tampons and menstrual cups until your postnatal check, because of infection risk. Wash your hands before and after changing pads and rest as much as you can. Heavy lifting and long periods on your feet can make bleeding heavier.

## Warning signs: when to get help

Heavy bleeding after birth, called postpartum haemorrhage, can happen in the first 24 hours and also later, up to 12 weeks. Later bleeding is often due to infection or a small piece of placenta left behind, and it is treatable when seen quickly.

Get urgent care now (call your maternity unit, an ambulance or go to the emergency department) if you have:

- Soaking a pad every hour.
- Feeling dizzy, faint or weak, or a racing heartbeat.
- Fever, chills or feeling flu-like, especially with a sore tummy.
- Sudden, heavy blood loss.

Call your midwife or doctor the same day if you have:

- Clots bigger than a golf ball, or lots of clots.
- Foul-smelling discharge, or a green colour.
- Bleeding that turns bright red again after it had faded, or that gets heavier instead of lighter.
- Red bleeding continuing beyond about a week.
- Increasing pain in your tummy, vagina or around a wound.
- Bleeding that stops completely and then starts again.

If you are not sure, ask. Midwives and doctors would always rather check than have you wait at home.

## Looking after yourself while you bleed

Rest when the baby rests, drink enough water and eat regular meals, including iron-rich foods such as beans, eggs, leafy greens and meat or fish. Ask for help with lifting and housework in the first weeks. Sex and exercise can wait until the bleeding has eased and you feel ready, and many doctors advise waiting until after the postnatal check. Gentle walking is usually fine.

## How accurate is this timeline?

The tool counts days from the date you enter and applies standard ranges. It is as accurate as those ranges, which describe most people and not everyone. It cannot see how much you are bleeding or tell whether something is wrong. After a long labour, twins, a big baby, a haemorrhage or an assisted delivery, your recovery may take longer.

The timeline is a guide to what is typical, not a diagnosis. What you feel and see matters more than the date. If something worries you, trust it and ask for help, even if the tool says you are in a normal window.

## What to track

If you are unsure what is normal for you, write down a few details each day:

- How many pads you use and how full they are.
- The colour and any clots, with a rough size.
- Any smell, fever, pain or dizziness.

This helps a midwife or doctor decide what is going on if you call.

## Lochia and your period returning

Lochia is not a period. It comes from the healing womb. A real period can return from around 6 weeks if you are not breastfeeding, and often much later if you are. Light bleeding after the first few weeks can be hard to tell apart from either. If you see fresh red bleeding after you thought lochia had finished, it is worth asking your midwife or doctor, particularly in the first 8 weeks. The period return timeline tool on this site explains what to expect.

## Wherever you live

If you gave birth at home or in a clinic far from a hospital, keep the emergency number and the route to the nearest facility with blood available somewhere easy to find. Have someone with you in the first days who can call for help if you feel faint. Do not wait for the postnatal visit if you have any urgent signs above. If you have anaemia or low iron, ask about iron supplements and iron-rich foods, because blood loss can leave you more tired and breathless than you expect.

## When to see a doctor

Go to your postnatal check at the time you are given, usually 6 to 8 weeks after birth, and mention your bleeding. Go sooner if bleeding is still heavy at 2 weeks, if you are still bleeding at 8 weeks, or if you feel unwell in any way. This page is general information and not medical advice.`,
    },
    es: {
      slug: 'loquios-sangrado-posparto-cronologia',
      title: 'Loquios: Cronología del Sangrado Posparto',
      h1: 'Loquios: ¿Cuánto Dura el Sangrado Después del Parto?',
      description: 'Indica tu fecha de parto para ver en qué fase del sangrado posparto (loquios) estás, qué es normal y qué signos de alarma requieren atención urgente.',
      intro: 'Indica la fecha de nacimiento de tu bebé y el tipo de parto para ver en qué fase de los loquios estás, con las fechas de cada etapa. También puedes marcar los signos de alarma que hayas notado.',
      faqs: [
        { q: '¿Cuánto dura el sangrado después del parto?', a: 'Los loquios suelen durar hasta unas 6 semanas, y algunas personas tienen restos ligeros hasta las 8. Deben ir haciéndose más ligeros y cambiar de color. Un sangrado que sigue abundante o rojo vivo necesita revisión.' },
        { q: '¿Cuáles son las etapas de los loquios?', a: 'Los loquios rubra son rojos y más abundantes, más o menos los primeros 3 o 4 días. Los serosos son de rosados a marrones, del día 4 al 12 aproximadamente. Los alba son blanco amarillentos y pueden seguir hasta las 6 semanas.' },
        { q: '¿Es distinto el sangrado después de una cesárea?', a: 'También sangras por el útero, normalmente con el mismo patrón y duración. Algunas personas lo notan más ligero. Usa compresas de maternidad y no tampones ni copa.' },
        { q: '¿Cuándo es una urgencia el sangrado posparto?', a: 'Busca atención urgente si empapas una compresa cada hora, tienes mareos o desmayos, el corazón te late muy rápido o tienes fiebre con dolor de vientre. Pueden ser señales de hemorragia o infección.' },
        { q: '¿Qué tamaño de coágulos es normal después del parto?', a: 'Los coágulos pequeños, menores que una moneda, pueden ser normales al principio. Los coágulos más grandes que una pelota de golf, o muchos coágulos, deben revisarse el mismo día con tu matrona o médico.' },
        { q: '¿Por qué mi sangrado aumentó otra vez?', a: 'Un aumento breve tras mucha actividad, o al dar el pecho, puede ocurrir porque el útero se contrae. Si vuelve a ser rojo vivo tras haber disminuido, aumenta poco a poco u huele mal, llama a tu matrona o médico el mismo día.' },
      ],
      cta: 'Ava, el bot de Telegram, puede ayudarte a seguir tu recuperación y recordarte cuándo consultar con tu matrona.',
      article: `## Qué son los loquios

Los loquios son el sangrado y el flujo que tienes después del parto. Está formado por sangre, restos del revestimiento del útero y tejido del lugar donde estaba unida la placenta. Todas las personas que dan a luz los tienen, tanto tras un parto vaginal como después de una cesárea. Es la forma que tiene el cuerpo de limpiar el útero mientras se recupera. Esta cronología de los loquios te ayuda a saber en qué fase estás según los días que han pasado desde el parto y qué suele ser normal.

Introduce la fecha de nacimiento de tu bebé y el tipo de parto. La herramienta te muestra las fechas aproximadas de cada fase. También puedes marcar los signos de alarma que hayas notado, para saber si conviene llamar hoy o buscar atención urgente.

## Las etapas de los loquios: rubra, serosa y alba

El sangrado posparto cambia de color y de cantidad con el tiempo:

- **Loquios rubra (días 0 a 3 o 4).** Rojo oscuro o vivo. Es la fase más abundante, parecida a una regla fuerte, y necesitas una compresa gruesa que cambias cada pocas horas. Pueden salir coágulos pequeños, menores que una moneda.
- **Loquios serosos (aproximadamente del día 4 al 11).** Rosados o marrones, más ligeros, finos y acuosos. El flujo es moderado y va disminuyendo.
- **Loquios alba (aproximadamente del día 12 a la semana 6).** Blancos amarillentos o color crema. El flujo es ligero, a veces solo manchado, y suele bastar un salvaslip.
- **Restos ligeros (hasta las 8 semanas).** Algunas personas siguen teniendo un manchado muy ligero hasta las 8 semanas.

Estas fases son orientativas. Cada cuerpo es distinto, y que tu sangrado no siga exactamente la tabla no significa que algo vaya mal.

## Cuánto dura el sangrado posparto

Los loquios suelen durar hasta unas seis semanas después del parto. Algunas personas tienen restos ligeros hasta las ocho semanas. A lo largo de ese tiempo, el sangrado debe ir haciéndose más ligero y cambiando de color. Un sangrado que se mantiene abundante o rojo vivo necesita revisión.

Es posible que el sangrado parezca irse y volver unos días, sobre todo si has hecho mucho esfuerzo o has estado mucho de pie. Si ese aumento es breve y vuelve a disminuir al descansar, suele ser normal.

## Sangrado después de una cesárea

Después de una cesárea también sangras por el útero, normalmente con el mismo patrón y la misma duración que tras un parto vaginal. Algunas personas notan que es algo más ligero, porque durante la cirugía se retira parte del contenido del útero. Usa compresas de maternidad y no tampones ni copa menstrual.

## Qué es normal en las primeras semanas

- Un sangrado abundante los primeros días, con compresa gruesa.
- Pequeños coágulos al principio, sobre todo al levantarte tras estar tumbada o sentada.
- Un chorrito de sangre más roja al dar el pecho, porque la lactancia hace que el útero se contraiga.
- Un olor parecido al de la regla.
- Calambres o "entuertos", sobre todo al dar el pecho, que suelen mejorar en pocos días.

## Signos de alarma: cuándo pedir ayuda

Busca atención urgente ahora, llamando a tu matrona, a la unidad de maternidad o al número de emergencias, si:

- Empapas una compresa cada hora.
- Tienes mareos, te desmayas o notas el corazón muy rápido.
- Tienes fiebre, escalofríos o te sientes como con gripe, sobre todo con dolor en el abdomen.

Llama a tu matrona o a tu médico el mismo día si:

- Expulsas coágulos más grandes que una pelota de golf, o muchos coágulos.
- El flujo huele mal.
- El sangrado vuelve a ser rojo vivo después de haber disminuido, o aumenta poco a poco.

Estos signos pueden indicar una hemorragia o una infección, y ambas se tratan mejor si se detectan pronto.

## Cómo cuidarte mientras sangras

Descansa cuando puedas y evita el esfuerzo intenso, porque un aumento del sangrado suele aparecer tras un día de mucha actividad. Cambia la compresa con frecuencia y lávate las manos antes y después. Bebe líquidos y come de forma equilibrada. No uses tampones ni copa menstrual hasta la revisión posparto, de las seis a las ocho semanas, porque el útero y el cuello del útero están cicatrizando y el riesgo de infección es mayor.

## Qué fiabilidad tiene esta cronología

La cronología se basa en los rangos habituales que dan las guías de salud para el posparto. Son ventanas típicas y no reglas. Tu sangrado puede ser más corto, más largo, más ligero o más abundante y seguir siendo normal. La herramienta no puede ver tu sangrado ni valorar tu estado, así que no sustituye a la matrona.

## Qué conviene anotar

- Cuántas compresas usas al día y si están empapadas.
- El color del sangrado.
- El tamaño de los coágulos.
- Si notas olor, fiebre o dolor.
- Si el sangrado aumenta después de moverte mucho.

Estos datos ayudan a tu matrona o a tu médico a valorar cómo va tu recuperación.

## Loquios y el regreso de la regla

Los loquios no son lo mismo que la regla. Una regla verdadera puede volver a partir de las seis semanas si no das el pecho, o mucho más tarde si lo das. Si el sangrado vuelve a ser abundante y rojo vivo después de varias semanas de flujo ligero, comenta con tu profesional si es una regla o un problema.

## Cuándo consultar con un profesional

Habla con tu matrona o tu médico si pasas de las ocho semanas con sangrado, aunque sea ligero, si los loquios no cambian de color con el tiempo, si tienes dolor intenso en el abdomen o si algo te preocupa. En cualquier caso, acude a la revisión posparto.

## Límites de esta herramienta

La cronología es orientativa y no diagnostica. No puede detectar una hemorragia ni una infección. La información es general y de bienestar y no sustituye la atención de una profesional sanitaria.

## Loquios por día: referencia rápida

- Día 0 a 3 o 4: loquios rubra, rojos, como una regla fuerte, con coágulos pequeños.
- Día 4 a 11: loquios serosos, rosados o marrones y más finos.
- Día 12 hasta la semana 6: loquios alba, color crema o amarillento, con flujo ligero.
- Semana 6 a 8: manchado muy ligero en algunas personas.
- Más allá de las 8 semanas: conviene comentarlo con tu médico o matrona, aunque sea ligero.

La duración de los loquios después de una cesárea es parecida: la mayoría de las personas los notan hasta las seis semanas. Si has tenido una cesárea y el sangrado se hace más abundante de repente, o aparece fiebre o dolor en la herida, llama a tu profesional.

## Cómo hablar con tu matrona

Cuando llames, es útil poder decir cuántos días han pasado desde el parto, cómo es el color y la cantidad del sangrado, si hay coágulos y de qué tamaño, y si tienes fiebre, mareos o dolor. La herramienta calcula el día posparto por ti, así que puedes tenerlo a mano. No esperes a que se te pase si te preocupa: las matronas reciben estas llamadas a diario y prefieren que consultes pronto.

## Tu privacidad

La fecha que escribes y los signos que marcas se quedan en tu dispositivo mientras usas la página. No se guardan, no se envían y no aparecen en la dirección de la página.`,
    },
  },
};
