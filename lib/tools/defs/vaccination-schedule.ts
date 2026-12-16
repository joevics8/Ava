import type { Tool } from '../types';

export const tool: Tool = {
  id: 'vaccination-schedule',
  category: 'baby',
  related: ['corrected-age-calculator', 'pregnancy-weeks-to-months', 'due-date-calculator'],
  text: {
    en: {
      slug: 'child-vaccination-schedule-calculator',
      title: 'Child Vaccination Schedule Calculator by Birth Date',
      h1: 'Child Vaccination Schedule Calculator',
      description: 'Enter your child’s date of birth to see a dated vaccine schedule with what is due now and what is coming up. WHO-style and US-style schedules.',
      intro: 'Add your child’s date of birth and pick a schedule. You will see each routine vaccine, the dates it is usually given, and what is due now.',
      faqs: [
        { q: 'Which schedule should I choose?', a: 'Use the one that is closest to your country’s programme, or your clinic’s card. Schedules differ between countries, so your child’s vaccination card and local clinic always take priority.' },
        { q: 'My child missed a vaccine. Do we start again?', a: 'Usually not. Most vaccines can be given late and the series continues from where it stopped. Ask your clinic what is due and when.' },
        { q: 'Can my baby have more than one vaccine at the same visit?', a: 'Yes. Giving several vaccines at one visit is safe and is standard practice in routine schedules.' },
        { q: 'Are vaccines given by corrected age for premature babies?', a: 'No. Premature babies are normally vaccinated by their age since birth, not their corrected age. Ask the clinic about your baby’s own plan.' },
      ],
      cta: 'Ava can remind you about your child’s checkups and answer questions in plain language.',
      article: `## Why a vaccination schedule matters

Routine childhood vaccines protect against serious infections such as measles, polio, whooping cough, tetanus, diphtheria, hepatitis B, pneumonia, meningitis and severe diarrhoea caused by rotavirus. Many of these illnesses are most dangerous in the first months and years of life, so vaccines are timed to protect babies before they are most likely to meet the germs. They are also timed so that the immune system responds well, and so that several doses build protection step by step.

Keeping track of all the doses can be hard, especially with several different vaccines, boosters and clinic visits in the first two years. A dated schedule helps you plan visits, notice what is coming up and ask your clinic about anything that looks overdue.

## How the calculator works

You enter your child's date of birth and choose one of two simplified schedules. The tool lists every routine vaccine on that schedule with the date its usual window opens and the date it closes. Then it labels each line with one of three statuses based on today's date:

- **Upcoming:** the window has not opened yet, and the tool shows how many days remain.
- **Due now:** today falls inside the window.
- **Past:** the window has ended. The tool does not know which doses your child has already had, so "past" does not mean "missed". It means the usual time has gone by, so check your child's card.

For a vaccine that has no stated end date, the tool allows four weeks after the window opens. The list is sorted by date, so the soonest doses appear first.

## The two schedules

**WHO-style routine schedule.** This follows the pattern used by the immunisation programmes of many countries. It includes doses at birth, a series at 6, 10 and 14 weeks, a malaria vaccine in places where it is offered, vitamin A supplements where they are recommended, measles-rubella at 9 months and later, a yellow fever dose in countries where it occurs, boosters in the second year, and school-age boosters and HPV vaccine. Items given only in some countries are labelled so you can tell which ones may not apply to you.

**US CDC-style schedule.** This pattern uses visits at 2, 4 and 6 months, then doses at 12 to 15 months, a booster around 15 to 18 months, and a set of doses at 4 to 6 years, followed by adolescent vaccines such as Tdap, HPV and meningococcal vaccine at 11 to 12 years. It also notes yearly flu vaccine from 6 months, and that COVID-19 and RSV protection follow current national advice.

Many countries use a different mix of vaccines, brands and dose numbers. The United Kingdom, Australia, India, Brazil and others each publish their own. If your country is not one of the two choices, pick whichever is closest and treat the dates as a rough guide.

## A worked example

Take a baby born on 1 June who is following the WHO-style schedule. The tool shows a birth dose of BCG and hepatitis B, which are due in the first days. It then shows the first doses of the pentavalent, pneumococcal and rotavirus vaccines at 6 weeks, which is about 13 July, with the second doses at 10 weeks and third doses at 14 weeks. Measles-rubella starts at 9 months. If today is when the baby is 8 weeks old, the 6-week items show as due now or past, depending on whether the four-week window has closed, and the 10-week items as upcoming. You can then compare that with the card from the clinic to see which doses have been given.

## What changes the dates

A schedule is based on your child's age since birth. Premature babies are vaccinated by their age since birth, not by their corrected age, and the tool follows that approach. Your clinic may also change the plan for a child with a health condition, a child who has a fever on the day, or a child who has already had a dose elsewhere. Brands differ, and some need fewer or more doses, so the number of doses listed here is a general guide only.

## Vaccination or immunisation?

Vaccination schedule, immunisation schedule and shots schedule all mean the same thing here: the ages at which a child is due each vaccine. Different countries use different names and slightly different timings, which is why the tool lets you pick a schedule.

## Late or missed doses

If a dose is overdue, do not wait for the next routine visit. Contact your clinic. In most cases the dose is given as soon as possible and the series carries on from where it stopped, so there is usually no need to start again. A few vaccines have an upper age limit for the first dose, such as rotavirus, which is why it is worth asking early. If you have moved country or changed clinic, take the vaccination card with you so the new clinic can see which doses are done.

## Before and after a vaccine

Mild fever, soreness where the needle went in, a little crying or sleepiness for a day or two is common. Many clinics advise giving extra feeds and keeping the baby comfortable. Mild illness such as a cold is often not a reason to postpone, but ask your clinic. Several vaccines can safely be given at one visit, and this is standard practice in routine schedules.

## Making the most of each clinic visit

A little preparation makes visits easier and keeps the record accurate.

- **Bring the card or booklet** every time, even for a sick visit. If your child is seen somewhere new, the staff can see what has been given.
- **Check the card before you leave.** Make sure the date, vaccine name and batch or stamp are written for each dose, and ask when the next visit is due.
- **Ask what to expect.** Staff can tell you which side effects are common, what to do for fever, and when to come back.
- **Mention anything relevant.** Tell the clinic about allergies, illness on the day, medicines, a previous reaction or a premature birth.
- **Comfort your baby.** Feeding, cuddles and skin-to-skin contact during and after the injection can help many babies settle.
- **Plan the next date.** Put the next window in your phone or ask Ava to remind you, so a dose is not forgotten.

If your child is older and joined a programme late, for example after moving country, ask for a catch-up plan. Clinics have standard ways of fitting the remaining doses into fewer visits.

## Common mistakes and myths

- **Using corrected age for premature babies.** Vaccines follow the age since birth.
- **Starting the series again after a delay.** The series normally continues.
- **Thinking the baby is too small for several vaccines at once.** Giving several at one visit is routine.
- **Treating "past" as proof of a missed dose.** The tool does not know which doses were given.
- **Losing the card.** Keep it safe and take a photo as a backup.
- **Skipping boosters.** Protection from some vaccines fades without them.

## When to seek urgent help

Seek urgent medical help after a vaccine if your child has difficulty breathing, a seizure, a swollen face or lips, a high fever in a very young baby, becomes very floppy or unresponsive, or if you are worried for any reason.

## Limits of this tool

This tool is a guide. It cannot know your country's current programme, your child's health, earlier doses or the brands in use. Your child's vaccination card and your local health service decide what is given and when.

## Your privacy

Your child's date of birth stays on your device while you use the page. It is not saved or sent anywhere.`,
    },
    es: {
      slug: 'calendario-vacunacion-infantil-por-fecha-de-nacimiento',
      title: 'Calendario de vacunación infantil por fecha',
      h1: 'Calculadora del calendario de vacunación infantil',
      description: 'Introduce la fecha de nacimiento de tu hijo y consulta un calendario de vacunas con fechas: qué toca ahora y qué viene después. Estilo OMS y estilo EE. UU.',
      intro: 'Añade la fecha de nacimiento de tu hijo o hija y elige un calendario. Verás cada vacuna de rutina, las fechas en que suele ponerse y lo que toca ahora.',
      faqs: [
        { q: '¿Qué calendario debo elegir?', a: 'Elige el que más se parezca al programa de tu país o a la cartilla de tu centro de salud. Los calendarios varían de un país a otro, así que la cartilla de vacunación de tu hijo y tu centro local siempre mandan.' },
        { q: 'Mi hijo se saltó una vacuna. ¿Hay que empezar de nuevo?', a: 'Normalmente no. La mayoría de las vacunas se pueden poner con retraso y la serie continúa donde se quedó. Pregunta en tu centro de salud qué toca y cuándo.' },
        { q: '¿Puede mi bebé recibir varias vacunas en la misma visita?', a: 'Sí. Poner varias vacunas en una misma visita es seguro y es la práctica habitual en los calendarios de rutina.' },
        { q: '¿Se vacuna por edad corregida a los bebés prematuros?', a: 'No. A los bebés prematuros se les vacuna normalmente según su edad desde el nacimiento, no según su edad corregida. Pregunta en el centro por el plan de tu bebé.' },
        { q: '¿Este calendario sustituye al calendario oficial de mi país?', a: 'No. Es una guía simplificada con edades típicas. Para saber qué vacunas y cuántas dosis corresponden en tu país, sigue el calendario nacional y las indicaciones de tu pediatra.' },
        { q: '¿Qué significa que una vacuna aparezca como pasada?', a: 'Que su ventana habitual ya terminó. La herramienta no sabe qué dosis ha recibido tu hijo, así que revisa su cartilla y consulta en tu centro de salud si falta alguna.' },
      ],
      cta: 'Ava puede recordarte las revisiones de tu hijo y responder tus dudas con palabras sencillas.',
      article: `## Por qué importa un calendario de vacunación infantil

Las vacunas de rutina de la infancia protegen frente a infecciones graves como el sarampión, la polio, la tos ferina, el tétanos, la difteria, la hepatitis B, la neumonía, la meningitis y la diarrea grave por rotavirus. Muchas de estas enfermedades son más peligrosas durante los primeros meses y años de vida, por eso las vacunas se programan para proteger al bebé antes de que sea más probable que se encuentre con los gérmenes. También se espacian para que el sistema inmunitario responda bien y para que varias dosis vayan construyendo la protección paso a paso.

Llevar la cuenta de todas las dosis no es fácil, sobre todo con varias vacunas, refuerzos y visitas al centro de salud en los dos primeros años. Un calendario de inmunización con fechas te ayuda a planificar las citas, a ver qué viene después y a preguntar en tu centro por cualquier dosis que parezca pendiente.

## Cómo funciona la calculadora

Escribes la fecha de nacimiento de tu hijo o hija y eliges uno de los dos calendarios simplificados. Esta calculadora de vacunas por fecha de nacimiento muestra cada vacuna de rutina de ese calendario con la fecha en que suele abrirse su ventana y la fecha en que se cierra. Después marca cada línea con uno de tres estados, según la fecha de hoy:

- **Próxima:** la ventana aún no se ha abierto, y la herramienta cuenta los días que faltan.
- **Toca ahora:** hoy está dentro de la ventana.
- **Pasada:** la ventana ya terminó. La herramienta no sabe qué dosis ha recibido tu hijo, así que "pasada" no significa "olvidada". Significa que el momento habitual ya pasó, por lo que conviene comprobarlo en su cartilla.

Cuando una vacuna no tiene fecha de fin indicada, la herramienta da cuatro semanas desde que se abre la ventana. La lista está ordenada por fecha, de modo que las dosis más cercanas aparecen primero.

## Los dos calendarios

**Calendario rutinario estilo OMS.** Sigue el patrón que usan los programas de inmunización de muchos países. Incluye dosis al nacer, una serie a las 6, 10 y 14 semanas, la vacuna contra la malaria donde se ofrece, suplementos de vitamina A donde se recomiendan, sarampión-rubéola a los 9 meses y más adelante, una dosis de fiebre amarilla en los países donde existe, refuerzos en el segundo año y refuerzos en edad escolar junto con la vacuna del VPH. Los elementos que solo se dan en algunos países llevan una etiqueta para que veas cuáles quizá no te correspondan.

**Calendario estilo CDC de EE. UU.** Este patrón usa visitas a los 2, 4 y 6 meses, después dosis entre los 12 y los 15 meses, un refuerzo hacia los 15 a 18 meses y un conjunto de dosis entre los 4 y los 6 años, seguido de vacunas de la adolescencia como Tdpa, VPH y meningococo a los 11 o 12 años. También recuerda la vacuna anual de la gripe desde los 6 meses y que la protección frente a la COVID-19 y al VRS sigue las recomendaciones nacionales vigentes.

Los calendarios cambian de un país a otro: varían las vacunas, las marcas, el número de dosis y las edades. Cada país publica el suyo, así que sigue siempre tu calendario nacional y las indicaciones de tu pediatra. Si tu país no es ninguna de las dos opciones, elige la más parecida y toma las fechas como una referencia aproximada.

## Un ejemplo con cuentas

Imagina un bebé nacido el 1 de junio con el calendario estilo OMS. La herramienta muestra una dosis al nacer de BCG y de hepatitis B, que corresponden a los primeros días. Después muestra las primeras dosis de la pentavalente, el neumococo y el rotavirus a las 6 semanas: 42 días después del nacimiento, es decir, el 13 de julio. Las segundas dosis llegan a las 10 semanas (70 días, el 10 de agosto) y las terceras a las 14 semanas (98 días, el 7 de septiembre). El sarampión-rubéola empieza a los 9 meses, el 1 de marzo del año siguiente.

Si hoy el bebé tiene 8 semanas, o sea, 56 días (el 27 de julio), las vacunas de las 6 semanas aparecen como "toca ahora" porque su ventana va del 13 de julio al 10 de agosto, y las de las 10 semanas como "próxima", dentro de 14 días. Con ese resultado puedes comparar la cartilla del centro de salud y comprobar qué dosis ya se han puesto.

## Qué cambia las fechas

El calendario se basa en la edad de tu hijo desde el nacimiento. A los bebés prematuros se les vacuna según su edad desde el nacimiento y no según su edad corregida, y la herramienta sigue ese criterio. Tu centro de salud puede además modificar el plan si el niño tiene un problema de salud, si ese día tiene fiebre o si ya recibió una dosis en otro lugar. Las marcas son distintas y algunas necesitan menos o más dosis, de modo que el número de dosis que aparece aquí es solo una orientación general.

## Dosis retrasadas o perdidas

Si una dosis se ha retrasado, no esperes a la siguiente revisión de rutina: contacta con tu centro de salud. En la mayoría de los casos la dosis se pone lo antes posible y la serie continúa donde se había quedado, así que normalmente no hace falta empezar de nuevo. Algunas vacunas tienen una edad máxima para la primera dosis, como la del rotavirus, y por eso conviene preguntar pronto. Si te has mudado de país o cambiado de centro, lleva la cartilla de vacunación para que el nuevo equipo vea qué dosis están puestas.

## Antes y después de una vacuna

Es frecuente que haya algo de fiebre, dolor en el lugar del pinchazo, un poco de llanto o de sueño durante uno o dos días. Muchos centros recomiendan ofrecer tomas extra y mantener al bebé cómodo. Una enfermedad leve, como un resfriado, a menudo no es motivo para posponer la vacuna, pero consúltalo con tu centro. Se pueden poner varias vacunas en la misma visita sin problema, y es una práctica habitual en los calendarios de rutina.

## Cómo aprovechar cada visita

Un poco de preparación facilita las visitas y mantiene el registro al día.

- **Lleva la cartilla o el carné** siempre, incluso a una consulta por enfermedad. Si atienden a tu hijo en otro lugar, el personal podrá ver qué dosis se han puesto.
- **Revisa la cartilla antes de irte.** Comprueba que consten la fecha, el nombre de la vacuna y el lote o sello de cada dosis, y pregunta cuándo toca la siguiente.
- **Cuenta lo relevante.** Informa de alergias, enfermedad ese día, medicamentos, una reacción anterior o un nacimiento prematuro.

## Errores y mitos frecuentes

- **Usar la edad corregida en un bebé prematuro.** Las vacunas siguen la edad desde el nacimiento.
- **Empezar la serie de cero tras un retraso.** Lo normal es que la serie continúe.
- **Pensar que el bebé es demasiado pequeño para varias vacunas a la vez.** Ponerlas en una misma visita es lo habitual.
- **Tomar "pasada" como prueba de una dosis perdida.** La herramienta no sabe qué dosis se pusieron.
- **Perder la cartilla.** Guárdala bien y haz una foto como copia de seguridad.
- **Saltarse los refuerzos.** La protección de algunas vacunas disminuye sin ellos.

## Cuándo buscar ayuda urgente

Busca atención médica urgente tras una vacuna si tu hijo tiene dificultad para respirar, una convulsión, hinchazón de la cara o de los labios, fiebre alta siendo un bebé muy pequeño, se queda muy flojo o no responde, o si te preocupa cualquier cosa.

## Límites de esta herramienta

Esta herramienta es una guía. No puede conocer el programa vigente de tu país, la salud de tu hijo, las dosis anteriores ni las marcas que se usan. La cartilla de vacunación de tu hijo, tu pediatra y tu servicio de salud local deciden qué se pone y cuándo.

## Tu privacidad

La fecha de nacimiento de tu hijo se queda en tu dispositivo mientras usas la página. No se guarda ni se envía a ningún sitio.`,
    },
  },
};
