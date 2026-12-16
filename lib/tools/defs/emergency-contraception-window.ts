import type { Tool } from '../types';

export const tool: Tool = {
  id: 'emergency-contraception-window',
  category: 'contraception',
  related: ['missed-pill-calculator', 'pregnancy-test-timing', 'sti-hiv-window-period'],
  text: {
    en: {
      slug: 'emergency-contraception-window-calculator',
      title: 'Emergency Contraception Window Calculator',
      h1: 'Emergency Contraception Window Calculator',
      description: 'See which emergency contraception options still work, by hours since unprotected sex: copper IUD, ulipristal and levonorgestrel. Free and private.',
      intro: 'Enter how long ago the unprotected sex happened and, if you wish, your weight. You will see which options are still possible.',
      faqs: [
        { q: 'How long after sex can I take the morning-after pill?', a: 'Levonorgestrel works best within 72 hours (3 days) and ulipristal within 120 hours (5 days). Both work better the sooner they are taken.' },
        { q: 'What is the most effective emergency contraception?', a: 'The copper IUD, which can be fitted up to 5 days after sex. It is more effective than any pill and can stay in as ongoing contraception.' },
        { q: 'Does my weight affect the emergency pill?', a: 'Levonorgestrel may work less well above about 70 kg or a BMI above 26. Ulipristal or a copper IUD is usually preferred. A pharmacist can advise.' },
        { q: 'When should I take a pregnancy test?', a: 'About 3 weeks after the sex, or sooner if your period is more than 7 days late, is unusually light or you have other signs of pregnancy.' },
      ],
      cta: 'Ava can answer your contraception questions privately, at any hour.',
      article: `## Emergency contraception in brief

Emergency contraception lowers the chance of pregnancy after sex without a condom, after a condom failure, or after missed contraceptive pills. It is not an abortion method and it does not end an existing pregnancy. The pills work mainly by delaying or preventing ovulation, and the copper IUD works mainly by stopping sperm and egg from meeting and, as a back-up, by making the womb a poor place for an embryo to attach. None of the options protects against sexually transmitted infections.

Timing matters. The sooner emergency contraception is used after sex, the better it works, and each option has a licensed window. This tool takes the number of hours since sex, and optionally your weight or BMI, and shows which options are still within their window and how many hours are left. It is designed to help you act quickly, not to replace a pharmacist or clinician.

## The three options

- **Copper IUD (coil).** This is the most effective option. It must be fitted by a trained clinician, within 5 days (120 hours) of unprotected sex, or within 5 days of the earliest expected ovulation. It can then stay in as regular contraception for several years, or be removed at your next period if you prefer.
- **Ulipristal acetate pill.** A single tablet that can be taken up to 120 hours (5 days) after sex. It is generally considered more effective than levonorgestrel, particularly in the later days of the window and at higher body weight. It can make hormonal contraception less effective, so you need to wait 5 days before starting or restarting hormonal methods and use condoms in that time.
- **Levonorgestrel pill.** A single tablet licensed for up to 72 hours (3 days). It is widely available over the counter and works best when taken as soon as possible.

## How the calculator works

You enter how long ago the sex happened, in hours, and, if you wish, your weight or body mass index. The tool compares the hours with each option's window:

- Up to 72 hours: all three options are possible.
- From 72 to 120 hours: the copper IUD and ulipristal are possible, and levonorgestrel is past its usual window.
- After 120 hours: the usual windows have passed, but you should still speak to a clinic today, because a copper IUD can sometimes still be fitted and you may need a pregnancy test.

It also shows the hours left for each option, notes on each, and a general list of reminders. If you enter a weight above 70 kg or a BMI above 26, the tool adds a note that levonorgestrel may work less well, and that ulipristal or the copper IUD is usually preferred.

## A worked example

Suppose sex without a condom happened 30 hours ago and you weigh 78 kg. The tool shows that all three options are available. It lists about 42 hours left for levonorgestrel and about 90 hours for the copper IUD and ulipristal. Because the weight is above 70 kg, it explains that levonorgestrel may be less effective and suggests ulipristal or a copper IUD, and recommends that you speak to a pharmacist or clinic today.

In another example, sex was 100 hours ago. Levonorgestrel is past its window, so the tool shows only the copper IUD and ulipristal, with about 20 hours left for each, and its headline says to act today.

## Does weight matter?

Studies suggest levonorgestrel may be less effective at higher body weight. UK guidance mentions a weight above 70 kg or a BMI above 26 as the point to consider another option. The evidence is not perfect, and weight does not make the pill useless, but if ulipristal or a copper IUD is available, these are usually preferred. A pharmacist or clinic can advise on the best choice for you.

## Medicines, breastfeeding and vomiting

Some medicines can make emergency pills less effective. These include rifampicin, some epilepsy medicines and the herbal remedy St John's wort, so tell the pharmacist what you take. Levonorgestrel is considered safe while breastfeeding. With ulipristal, the usual advice is to pause breastfeeding for about a week, and expressed milk can be discarded during that time, so ask a pharmacist for advice. If you vomit within 3 hours of taking a pill, contact a pharmacist or clinic to ask whether you need another dose.

## After taking emergency contraception

Your next period may come earlier or later than usual, and some people have light spotting. Take a pregnancy test if your period is more than 7 days late, unusually light or short, or if you have lower belly pain. Take a test about 3 weeks after the sex in any case. Emergency pills only protect against the sex that has already happened, so use condoms or another method until your next period. After ulipristal, wait 5 days before starting or restarting hormonal contraception.

## Infections

Emergency contraception does not prevent infections. If you are worried, see a sexual health clinic. The window period tool on this site explains when different tests are reliable. If the sex was not consensual, you can seek care, support and confidentiality from a clinic or a specialist service.

## Where to get it

Many pharmacies sell emergency pills without a prescription. Sexual health clinics, family planning services, some doctors and some hospital departments fit copper IUDs and provide pills, often free of charge. If you are not sure where to go, phone a local health line. If you are past the usual window, still contact a clinic.

## Talking to a pharmacist or clinic

You do not need to explain more than you are comfortable with. Useful things to say are how many hours ago the sex happened, the date of your last period, whether you use any regular contraception, your weight if you know it, any medicines or herbal remedies you take, and whether you are breastfeeding. Staff are used to these conversations, they keep them confidential, and they will not judge you. If you are under the age of consent where you live, many services still offer confidential care, so ask what applies locally.

## Common mistakes and myths

- **Waiting until the next day to decide.** Earlier is better for every option.
- **Believing the pill works like an abortion pill.** It does not end an existing pregnancy.
- **Using it as regular contraception.** It is less effective and less convenient than regular methods.
- **Skipping the pregnancy test.** Test 3 weeks later or sooner if your period is late.
- **Thinking weight does not matter.** It can change which pill is best.
- **Ignoring other medicines.** Some reduce the effect.

## When to seek urgent help

Seek urgent medical care for severe one-sided lower belly pain, heavy bleeding, fainting or dizziness after emergency contraception, because these can be signs of an ectopic pregnancy. See a clinician if you have a fever, a foul-smelling discharge or pain after a copper IUD was fitted.

## Limits of this tool

This tool uses the licensed windows. It does not replace advice from a pharmacist or clinician, and it cannot tell you whether you are pregnant or whether a method will work for you.

## Your privacy

Your answers stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
    es: {
      slug: "plazo-anticoncepcion-de-emergencia",
      title: "Píldora del Día Después: Plazo y Opciones",
      h1: "Calculadora del plazo de anticoncepción de emergencia",
      description: "Descubre qué opciones de anticoncepción de emergencia siguen disponibles según las horas desde la relación: DIU de cobre, ulipristal y levonorgestrel.",
      intro: "Indica hace cuánto tiempo ocurrió la relación sin protección y, si quieres, tu peso. Verás qué opciones siguen siendo posibles.",
      faqs: [
        { q: "¿Hasta cuándo puedo tomar la píldora del día después?", a: "El levonorgestrel funciona mejor en las primeras 72 horas (3 días) y el ulipristal hasta 120 horas (5 días). Ambos funcionan mejor cuanto antes se toman." },
        { q: "¿Cuál es la anticoncepción de emergencia más eficaz?", a: "El DIU de cobre, que puede colocarse hasta 5 días después de la relación. Es más eficaz que cualquier pastilla y puede quedarse como método anticonceptivo habitual." },
        { q: "¿El peso influye en la pastilla de emergencia?", a: "El levonorgestrel puede funcionar peor por encima de unos 70 kg o con un IMC superior a 26. Suele preferirse el ulipristal o el DIU de cobre. Un farmacéutico puede orientarte." },
        { q: "¿Cuándo debo hacerme la prueba de embarazo?", a: "Unas 3 semanas después de la relación, o antes si la regla se retrasa más de 7 días, es inusualmente escasa o notas otros signos de embarazo." },
        { q: "¿La pastilla de emergencia protege de infecciones?", a: "No. Si te preocupan las infecciones de transmisión sexual, acude a un centro de salud sexual para una revisión." },
      ],
      cta: "Ava puede resolver tus dudas sobre anticoncepción de forma privada, a cualquier hora.",
      article: `## La anticoncepción de emergencia en breve

La anticoncepción de emergencia reduce la probabilidad de embarazo después de una relación sin preservativo, de un fallo del preservativo o de olvidar pastillas anticonceptivas. No es un método abortivo y no interrumpe un embarazo ya existente. Las pastillas actúan sobre todo retrasando o impidiendo la ovulación, y el DIU de cobre actúa sobre todo evitando que espermatozoide y óvulo se encuentren y, como apoyo, haciendo que el útero sea un lugar poco favorable para que un embrión se implante. Ninguna de las opciones protege frente a las infecciones de transmisión sexual.

El tiempo importa. Cuanto antes se use después de la relación, mejor funciona, y cada opción tiene un plazo autorizado. Si buscas la píldora del día después y su plazo, esta herramienta toma las horas transcurridas desde la relación y, si quieres, tu peso o tu IMC, y muestra qué opciones siguen dentro de plazo y cuántas horas quedan. Sirve para ayudarte a actuar con rapidez, no para sustituir a un farmacéutico o a un profesional sanitario.

## Las tres opciones

- **DIU de cobre.** Es la opción más eficaz. Debe colocarlo un profesional con formación en los 5 días (120 horas) siguientes a la relación sin protección. Después puede quedarse como anticoncepción habitual durante varios años, o retirarse en tu próxima regla si lo prefieres.
- **Pastilla de acetato de ulipristal.** Es una sola pastilla que puede tomarse hasta 120 horas (5 días) después de la relación. En general se considera más eficaz que el levonorgestrel, sobre todo en los últimos días del plazo y con un peso corporal mayor. Puede reducir la eficacia de la anticoncepción hormonal, así que hay que esperar 5 días antes de empezar o reanudar un método hormonal y usar preservativo mientras tanto.
- **Pastilla de levonorgestrel.** Es una sola pastilla autorizada hasta 72 horas (3 días) después. En muchos países se vende en farmacias sin receta y funciona mejor cuanto antes se toma.

## Cómo funciona la calculadora

Indicas hace cuántas horas ocurrió la relación y, si quieres, tu peso o tu índice de masa corporal. La herramienta compara las horas con el plazo de cada opción.

- Hasta 72 horas: las tres opciones son posibles.
- De 72 a 120 horas: son posibles el DIU de cobre y el ulipristal; el levonorgestrel ya pasó su plazo habitual.
- Pasadas 120 horas: los plazos habituales han terminado, pero conviene consultar hoy con un centro sanitario, porque a veces aún se puede colocar un DIU de cobre y puede hacer falta una prueba de embarazo.

También muestra las horas que quedan para cada opción, notas sobre cada una y una lista de recordatorios. Si introduces un peso superior a 70 kg o un IMC superior a 26, añade un aviso de que el levonorgestrel puede funcionar peor y de que suele preferirse el ulipristal o el DIU de cobre.

## Un ejemplo con números

Supón que la relación sin preservativo fue hace 30 horas y pesas 78 kg. Las tres opciones están disponibles. Al levonorgestrel le quedan 72 menos 30, es decir, 42 horas; al DIU de cobre y al ulipristal les quedan 120 menos 30, es decir, 90 horas. Como el peso supera los 70 kg, la herramienta explica que el levonorgestrel puede ser menos eficaz y sugiere el ulipristal o el DIU de cobre, y te recomienda hablar hoy con una farmacia o un centro sanitario.

En otro caso, la relación fue hace 100 horas. El levonorgestrel ya está fuera de plazo, así que solo aparecen el DIU de cobre y el ulipristal, con 120 menos 100, o sea 20 horas, para cada uno. El mensaje principal es actuar hoy.

## ¿Influye el peso?

Los estudios indican que el levonorgestrel puede ser menos eficaz con un peso corporal mayor. Las guías británicas mencionan un peso superior a 70 kg o un IMC superior a 26 como el punto a partir del cual conviene valorar otra opción. La evidencia no es perfecta y el peso no hace que la pastilla sea inútil, pero si hay ulipristal o un DIU de cobre disponibles, suelen preferirse. Un farmacéutico o un centro sanitario puede ayudarte a decidir.

## Medicamentos, lactancia y vómitos

Algunos medicamentos pueden reducir la eficacia de las pastillas de emergencia, como la rifampicina, ciertos medicamentos para la epilepsia y la hierba de San Juan, así que cuéntale al farmacéutico qué tomas. El levonorgestrel se considera compatible con la lactancia. Con el ulipristal, lo habitual es hacer una pausa en la lactancia de aproximadamente una semana, y la leche extraída durante ese tiempo puede desecharse; pide consejo en la farmacia. Si vomitas en las 3 horas siguientes a tomar la pastilla, pregunta a un farmacéutico o a un centro sanitario si necesitas otra dosis.

## Después de tomarla

Tu próxima regla puede adelantarse o retrasarse, y algunas personas notan un ligero manchado. Hazte una prueba de embarazo si la regla se retrasa más de 7 días, si es inusualmente escasa o corta, o si tienes dolor en la parte baja del abdomen. En cualquier caso, repite la prueba unas 3 semanas después de la relación. Las pastillas de emergencia solo cubren la relación que ya ocurrió, así que usa preservativo u otro método hasta tu próxima regla. Tras el ulipristal, espera 5 días antes de empezar o reanudar la anticoncepción hormonal.

## Infecciones

La anticoncepción de emergencia no previene infecciones. Si te preocupan, acude a un centro de salud sexual. La herramienta del periodo ventana de VIH e ITS de este sitio explica cuándo son fiables las distintas pruebas. Si la relación no fue consentida, puedes buscar atención, apoyo y confidencialidad en un centro sanitario o en un servicio especializado, y en los servicios de emergencias.

## Dónde conseguirla

Muchas farmacias dispensan las pastillas de emergencia sin receta. Los centros de salud sexual, los servicios de planificación familiar, algunos médicos y algunos servicios hospitalarios colocan el DIU de cobre y dan las pastillas, a menudo de forma gratuita. Si no sabes adónde ir, llama a la línea de salud de tu zona. Incluso si ya pasó el plazo habitual, consulta con un centro sanitario.

## Cómo hablar con la farmacia o el centro

No tienes que dar más explicaciones de las que quieras. Lo útil es decir cuántas horas han pasado desde la relación, la fecha de tu última regla, si usas algún método anticonceptivo, tu peso si lo sabes, qué medicamentos o plantas tomas y si das el pecho. El personal está acostumbrado a estas consultas, las trata con confidencialidad y no te juzgará. Si eres menor de la edad de consentimiento en tu país, muchos servicios ofrecen igualmente atención confidencial, así que pregunta qué se aplica donde vives.

## Errores y mitos frecuentes

- **Esperar al día siguiente para decidir.** Cuanto antes, mejor en todas las opciones.
- **Creer que la pastilla es una pastilla abortiva.** No interrumpe un embarazo ya existente.
- **Usarla como método habitual.** Es menos eficaz y menos cómoda que los métodos regulares.
- **Saltarte la prueba de embarazo.** Hazla unas 3 semanas después, o antes si la regla se retrasa.
- **Pensar que el peso no importa.** Puede cambiar qué pastilla conviene más.
- **Olvidar otros medicamentos.** Algunos reducen su efecto.

## Cuándo buscar ayuda urgente

Acude a urgencias si tienes dolor intenso en un lado de la parte baja del abdomen, sangrado abundante, desmayo o mareo después de la anticoncepción de emergencia, porque pueden ser señales de un embarazo ectópico. Consulta con un profesional si tienes fiebre, flujo con mal olor o dolor tras la colocación de un DIU de cobre.

## Límites de esta herramienta

La herramienta usa los plazos autorizados de cada opción. No sustituye el consejo de un farmacéutico o de un profesional sanitario y no puede decirte si estás embarazada ni si un método te funcionará a ti.

## Tu privacidad

Tus respuestas se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
