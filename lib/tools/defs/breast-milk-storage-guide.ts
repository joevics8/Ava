import type { Tool } from '../types';

export const tool: Tool = {
  id: 'breast-milk-storage-guide',
  category: 'baby',
  related: ['corrected-age-calculator', 'vaccination-schedule', 'lam-postpartum-fertility'],
  text: {
    en: {
      slug: 'breast-milk-storage-guide',
      title: 'Breast Milk Storage Guide and Discard-By Time',
      h1: 'Breast Milk Storage Guide: How Long Is It Safe?',
      description: 'How long can breast milk sit out, last in the fridge or freezer, or stay safe after thawing? Pick your milk and storage to get a discard-by time.',
      intro: 'Choose the state of your milk and where it is kept to see how long it is safe, with a discard-by time from when you expressed it. It uses the cautious figure from CDC, NHS, La Leche League and the Academy of Breastfeeding Medicine.',
      faqs: [
        { q: 'How long can breast milk sit out at room temperature?', a: 'Freshly expressed milk is safe for up to 4 hours at 25C or cooler, and some guidance allows up to 6 to 8 hours. In a hot room it spoils faster, so refrigerate it sooner.' },
        { q: 'How long does breast milk last in the fridge?', a: 'Up to 4 days is the cautious figure (CDC, ABM). The NHS says up to 5 days at 4C or colder, and La Leche League allows longer in very clean conditions. Keep it at the back of the fridge, not the door.' },
        { q: 'How long does breast milk last in the freezer?', a: 'Six months is best (CDC, NHS, ABM), and up to 12 months is acceptable. Milk stays safe longer but may lose some quality. Label each bag with the date.' },
        { q: 'How long is thawed breast milk good for?', a: 'In the fridge, use thawed milk within 24 hours of it being fully thawed, not from when it was expressed. If it has been brought to room temperature, use it within about 2 hours.' },
        { q: 'Can I refreeze breast milk?', a: 'No. Never refreeze milk that has fully thawed. Milk that still has ice crystals can go back in the freezer, for example after a power cut.' },
        { q: 'What do I do with leftover milk from a feed?', a: 'Use it within 1 to 2 hours of the end of the feed (we use 1 hour to be cautious), then throw it away. Baby\'s saliva adds bacteria, so leftover milk cannot be stored again.' },
        { q: 'How do I keep breast milk safe during a power cut?', a: 'Keep the fridge and freezer doors shut. A full freezer stays frozen for about 48 hours and a fridge stays cold for about 4 hours. After that, move milk to a cooler with frozen ice packs.' },
        { q: 'How do I tell if breast milk has gone bad?', a: 'Sour or soapy smell can mean spoiled milk. Separating into cream and watery layers is normal. If you are unsure, throw it away.' },
      ],
      cta: 'Ava, the Telegram bot, can remind you when milk needs to be used and help with your pumping routine.',
      article: `## What this breast milk storage guide does

Pick the state of your milk and where you are keeping it. The guide tells you how long it is safe and, if you add a time, gives you a discard-by time. It also lists the rules for thawing, warming and refreezing.

The four states are freshly expressed, thawed from frozen, previously warmed, and leftover from a feed. The four places are room temperature, an insulated cooler with frozen ice packs, the fridge and the freezer.

## How the guide gets its times

Different organisations give slightly different figures. We looked at the CDC, the NHS (which follows NICE), La Leche League and the Academy of Breastfeeding Medicine, and use the shortest sensible time for each situation. The ranges are shown so you can see where the guidance differs.

## Storage times at a glance

| Milk | Room (25C or cooler) | Cooler with ice packs | Fridge | Freezer |
|---|---|---|---|---|
| Freshly expressed | 4 hours (up to 6 to 8 hours in some guidance) | Up to 24 hours | 4 days (up to 5 days NHS) | 6 months (up to 12 acceptable) |
| Thawed from frozen | About 2 hours | Treat as room temperature | 24 hours from fully thawed | Do not refreeze |
| Previously warmed | About 2 hours | About 2 hours | Do not store | Do not store |
| Leftover from a feed | 1 to 2 hours | 1 to 2 hours | Do not store | Do not store |

Fresh milk that sits at room temperature for longer than 4 hours is not automatically harmful, but bacteria multiply over time, and young babies are more vulnerable. This is why the cautious figure is used.

## Hot weather and power cuts

Many storage guides were written for cool homes. Rooms above 25C, a lack of air conditioning or an unreliable power supply change the picture. Warm rooms make milk spoil faster, so no guideline gives longer than the 4-hour figure at warm temperatures. If it is hot, we use a cautious 2 hours. That is our own precaution, not a published figure, so refrigerate or cool the milk as soon as you can.

If you have regular power cuts:

- Keep the fridge and freezer doors closed. The CDC says a full freezer stays frozen for about 48 hours and a half-full one for about 24. A fridge stays cold for about 4 hours.
- Use a cooler bag with frozen ice packs for expressed milk. It is safe for up to 24 hours as long as the ice packs stay frozen.
- Milk that still has ice crystals can go back in the freezer. Milk that has thawed but is still cold should go in the fridge and be used within a day, or thrown away.
- Express into clean, sealed containers, and fill smaller amounts to cut waste if you have to throw some away.

## Thawing, warming and refreezing

- Thaw in the fridge overnight, in a container of warm water, or under lukewarm running water.
- Do not use a microwave or the hob. They heat unevenly and can scald your baby's mouth.
- Warming is optional. Baby can drink milk cold or at room temperature.
- If you warm it, keep the container sealed in warm water for a few minutes and test a few drops on your wrist.
- Swirl to mix the fat. Do not shake hard.
- Never refreeze milk that has fully thawed.
- Use the oldest milk first.

Thawed milk has a clock that starts when it is fully thawed, not when it was expressed. This is the part people most often get wrong. A bag that was frozen 3 months ago is still counted as 24 hours once thawed in the fridge.

## Leftover milk and warmed milk

When a baby feeds from a bottle, saliva gets into the milk. After the feed ends, leftover milk should be used within 1 to 2 hours, and then thrown away. This is hard when milk is precious, so store it in small amounts (60 to 120 ml) and warm only what you need.

Milk that has been warmed but not offered can be used within about 2 hours. It should not be put back in the fridge or freezer.

## Containers and labelling

Use clean glass or hard food-grade plastic containers with tight lids, or breast milk bags made for freezing. Wash your hands before you express. Label each container with the date and time. Leave a little space at the top because milk expands when frozen. You can add chilled milk to a container of milk already in the fridge on the same day, once it has cooled to the same temperature.

## Travelling, work and childcare

If you pump at work or travel, chill the milk as soon as you can. A small insulated bag with frozen ice packs works well for the journey, and the milk can then go straight into a fridge or freezer when you arrive. Carry frozen milk in the cooler as well, so it stays frozen. If you are giving milk to a childminder or nursery, send it in clearly labelled, single-feed containers with the date and time, and ask them to follow the thawed and leftover rules above. Tell them to offer the oldest milk first.

## Wherever you live

In warm climates, a flask or cooler with ice from a clean source can bridge a gap during power cuts, but ice melts quickly in a hot room, so check it often. If you do not have a fridge at all, express only what the baby is likely to take in one feed, offer it within the cautious time above and discard the rest. Washing your hands and equipment with clean water and soap matters more than any gadget. Never store milk in a container that has held anything other than food or drink.

## How accurate is the discard-by time?

The time is simply the start time you enter plus the storage limit. It assumes your fridge is at 4C or colder and your freezer is at -18C or colder, and that the milk was expressed with clean hands and equipment. If your fridge is warm or often opened, the real safe time is shorter. It does not apply to donor milk or milk for premature or sick babies. Hospitals and milk banks have their own stricter rules, so follow their advice.

## What is normal for stored milk

- Milk separates into a creamy layer and a thinner layer. Swirl to mix.
- Colour can be bluish, yellowish or slightly orange.
- Frozen milk can smell a little soapy or metallic due to fat breaking down. It is usually still safe, but if baby refuses it, you may try to use smaller batches that are used sooner.

## When to see a doctor or pharmacist

See a healthcare professional if your baby has diarrhoea, vomiting, a fever or is unusually sleepy or not feeding well after a feed from stored milk. Call a lactation consultant, midwife or health visitor if you are worried about your supply, pumping, or storage. This guide is general information, not medical advice, and does not replace advice for your baby's own situation.`,
    },
    es: {
      slug: 'conservar-leche-materna-guia',
      title: 'Cuánto dura la leche materna: guía de conservación',
      h1: 'Conservar leche materna: ¿cuánto tiempo es segura?',
      description: '¿Cuánto dura la leche materna fuera, en la nevera o en el congelador, y tras descongelarla? Elige tu leche y dónde la guardas y obtén una hora límite.',
      intro: 'Elige el estado de tu leche y dónde la guardas para ver cuánto tiempo es segura, con una hora límite desde que la extrajiste. Usa la cifra prudente de los CDC, el NHS, La Leche League y la Academy of Breastfeeding Medicine.',
      faqs: [
        { q: '¿Cuánto tiempo puede estar la leche materna fuera de la nevera?', a: 'La leche recién extraída es segura hasta 4 horas a 25 °C o menos, y alguna guía admite 6 a 8 horas. En una habitación calurosa se estropea antes, así que refrigérala cuanto antes.' },
        { q: '¿Cuánto dura la leche materna en la nevera?', a: 'Hasta 4 días es la cifra prudente (CDC, ABM). El NHS indica hasta 5 días a 4 °C o menos, y La Leche League admite más tiempo en condiciones muy limpias. Guárdala al fondo, no en la puerta.' },
        { q: '¿Cuánto dura la leche materna en el congelador?', a: 'Lo mejor son 6 meses (CDC, NHS, ABM) y hasta 12 meses es aceptable. La leche sigue siendo segura más tiempo, pero puede perder algo de calidad. Etiqueta cada bolsa con la fecha.' },
        { q: '¿Cuánto dura la leche materna descongelada?', a: 'En la nevera, úsala en 24 horas desde que está del todo descongelada, no desde que se extrajo. Si ya ha llegado a temperatura ambiente, úsala en unas 2 horas.' },
        { q: '¿Se puede volver a congelar la leche materna?', a: 'No. No vuelvas a congelar nunca leche que se haya descongelado del todo. La que aún tiene cristales de hielo puede volver al congelador, por ejemplo tras un corte de luz.' },
        { q: '¿Qué hago con la leche que sobra de una toma?', a: 'Úsala en 1 a 2 horas desde el final de la toma (usamos 1 hora por prudencia) y luego tírala. La saliva del bebé aporta bacterias, así que no puede guardarse de nuevo.' },
        { q: '¿Cómo sé si la leche materna se ha estropeado?', a: 'Un olor agrio o a jabón puede indicar que está estropeada. Que se separe en una capa de crema y otra acuosa es normal. Si dudas, tírala.' },
      ],
      cta: 'Ava, el bot de Telegram, puede recordarte cuándo usar la leche y ayudarte con tu rutina de extracción.',
      article: `## Qué hace esta guía para conservar leche materna

Elige el estado de tu leche y dónde la guardas. La guía te dice cuánto tiempo es segura y, si añades una hora, te da la hora límite para usarla o desecharla. También recoge las normas para descongelar, calentar y volver a congelar.

Los cuatro estados son: recién extraída, descongelada, ya calentada y sobrante de una toma. Los cuatro lugares son: temperatura ambiente, nevera portátil con bloques de hielo congelados, nevera y congelador.

## De dónde salen los tiempos

Cada organización da cifras algo distintas. Hemos revisado los CDC, el NHS (que sigue a NICE), La Leche League y la Academy of Breastfeeding Medicine, y usamos el tiempo razonable más corto para cada situación. Se muestran los rangos para que veas dónde difieren las guías.

## Tiempos de conservación de un vistazo

| Leche | Ambiente (25 °C o menos) | Nevera portátil con hielo | Nevera | Congelador |
|---|---|---|---|---|
| Recién extraída | 4 horas (hasta 6 a 8 horas en algunas guías) | Hasta 24 horas | 4 días (hasta 5 días según el NHS) | 6 meses (hasta 12 es aceptable) |
| Descongelada | Unas 2 horas | Trátala como a temperatura ambiente | 24 horas desde que está del todo descongelada | No la vuelvas a congelar |
| Ya calentada | Unas 2 horas | Unas 2 horas | No la guardes | No la guardes |
| Sobrante de una toma | 1 a 2 horas | 1 a 2 horas | No la guardes | No la guardes |

Si te preguntas cuánto dura la leche materna en la nevera, la cifra prudente son 4 días, y el NHS admite hasta 5 días a 4 °C o menos. La leche fresca que pasa más de 4 horas a temperatura ambiente no se vuelve dañina de golpe, pero las bacterias se multiplican con el tiempo y los bebés pequeños son más vulnerables. Por eso se usa la cifra prudente.

## Calor y cortes de luz

Muchas guías de conservación se escribieron pensando en casas frescas. Las habitaciones de más de 25 °C, la falta de aire acondicionado o un suministro eléctrico poco fiable cambian el panorama. El calor hace que la leche se estropee antes, de modo que ninguna guía da más de las 4 horas a temperaturas cálidas. Si hace calor, usamos una cifra prudente de 2 horas. Es una precaución propia, no una cifra publicada, así que refrigera o enfría la leche en cuanto puedas.

Si sufres cortes de luz con frecuencia:

- Mantén cerradas las puertas de la nevera y del congelador. Según los CDC, un congelador lleno se mantiene congelado unas 48 horas y uno medio lleno, unas 24. Una nevera conserva el frío unas 4 horas.
- Usa una bolsa o nevera portátil con bloques de hielo congelados para la leche extraída. Es segura hasta 24 horas mientras los bloques sigan congelados.
- La leche que aún tiene cristales de hielo puede volver al congelador. La que se ha descongelado pero sigue fría debe ir a la nevera y usarse en un día, o tirarse.
- Extrae la leche en recipientes limpios y cerrados, y llena cantidades pequeñas para desperdiciar menos si tienes que tirar alguna.

## Descongelar, calentar y volver a congelar

Si quieres congelar leche materna, hazlo en cantidades pequeñas y con fecha. Y al descongelarla, ten en cuenta lo siguiente:

- Descongela en la nevera durante la noche, en un recipiente con agua tibia o bajo el grifo con agua tibia.
- No uses el microondas ni el fuego: calientan de forma desigual y pueden quemar la boca del bebé.
- Calentarla es opcional. El bebé puede tomar la leche fría o a temperatura ambiente.
- Si la calientas, mantén el recipiente cerrado en agua tibia unos minutos y prueba unas gotas en la muñeca.
- Mézclala con suavidad para integrar la grasa. No la agites con fuerza.
- No vuelvas a congelar leche que se haya descongelado del todo.
- Usa primero la leche más antigua.

La leche descongelada tiene un reloj que empieza cuando está del todo descongelada, no cuando se extrajo. Es lo que más suele confundirse. Una bolsa que se congeló hace 3 meses cuenta igualmente como 24 horas una vez descongelada en la nevera.

## Leche sobrante y leche calentada

Cuando el bebé toma del biberón, la saliva pasa a la leche. Al terminar la toma, la leche sobrante debe usarse en 1 a 2 horas y después desecharse. Es duro cuando la leche cuesta tanto de conseguir, así que guárdala en cantidades pequeñas (60 a 120 ml) y calienta solo lo que vayas a necesitar.

La leche que se ha calentado pero no se ha ofrecido puede usarse en unas 2 horas. No debe volver a la nevera ni al congelador.

## Recipientes y etiquetas

Usa recipientes limpios de vidrio o de plástico duro apto para alimentos, con tapa hermética, o bolsas para leche materna pensadas para congelar. Lávate las manos antes de extraer. Etiqueta cada recipiente con la fecha y la hora. Deja un poco de espacio arriba, porque la leche se expande al congelarse. Puedes añadir leche enfriada a un recipiente que ya esté en la nevera el mismo día, cuando haya alcanzado la misma temperatura.

## Viajes, trabajo y guardería

Si te extraes leche en el trabajo o viajas, enfríala en cuanto puedas. Una bolsa isotérmica pequeña con bloques de hielo congelados funciona bien durante el trayecto, y al llegar la leche puede pasar directamente a una nevera o a un congelador. Transporta también la leche congelada en la bolsa para que siga congelada. Si la dejas con una cuidadora o en una guardería, envíala en recipientes de una sola toma, bien etiquetados con la fecha y la hora, y pídeles que sigan las reglas de leche descongelada y sobrante que has leído arriba y que ofrezcan primero la más antigua.

## En cualquier lugar donde vivas

En climas cálidos, un termo o una nevera portátil con hielo de una fuente limpia puede ayudar durante un corte de luz, pero el hielo se derrite rápido en una habitación calurosa, así que revísalo a menudo. Si no tienes nevera, extrae solo lo que el bebé probablemente tomará en una toma, ofrécelo dentro del tiempo prudente indicado y desecha el resto. Lavar las manos y el material con agua limpia y jabón importa más que cualquier aparato. No guardes nunca leche en un recipiente que haya contenido algo que no sea comida o bebida.

## Qué tan exacta es la hora límite

La hora límite es simplemente la hora de inicio que escribes más el tiempo máximo de conservación. Supone que tu nevera está a 4 °C o menos y tu congelador a -18 °C o menos, y que la leche se extrajo con las manos y el material limpios. Si tu nevera está templada o se abre mucho, el tiempo seguro real es menor. Por ejemplo, si extraes leche a las 08:00 y la dejas en la nevera, 4 días son 96 horas, así que el límite sería las 08:00 del cuarto día siguiente. La guía no se aplica a leche de donante ni a leche para bebés prematuros o enfermos: los hospitales y los bancos de leche tienen normas más estrictas y debes seguir sus indicaciones.

## Qué es normal en la leche guardada

- La leche se separa en una capa cremosa y otra más fina. Mézclala con suavidad.
- El color puede ser azulado, amarillento o ligeramente anaranjado.
- La leche congelada puede oler un poco a jabón o a metal por la descomposición de la grasa. Suele seguir siendo segura, pero si el bebé la rechaza puedes probar con lotes más pequeños que se usen antes.
- Un olor agrio puede indicar que está estropeada. Si dudas, tírala.

## Cuándo acudir al médico

Consulta con un profesional sanitario si tu bebé tiene diarrea, vómitos, fiebre, está muy somnoliento o come mal después de tomar leche guardada. Habla con una asesora de lactancia, una matrona o la enfermera pediátrica si te preocupa tu producción, la extracción o la conservación. Esta guía es información general, no consejo médico, y no sustituye las indicaciones para la situación concreta de tu bebé.

## Tu privacidad

Los datos que escribes se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
