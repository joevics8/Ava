import { ENABLED_LANGS, Lang, toolPath } from '@/lib/site';

// One entry per tool. Copy lives here (data), pages are generic — adding a
// tool or a language is a data change, not a new page file. Translations must
// be written natively per language (not machine-pasted) before the language is
// added to ENABLED_LANGS.

export type { ToolId, ToolText, Tool } from './types';
import type { ToolId, ToolText, Tool } from './types';
import { NEW_TOOLS } from './defs';

/* (types live in ./types so tool definitions in ./defs can import them without a cycle) */
export const TOOLS: Tool[] = [
  {
    id: 'period-calculator',
    related: ['ovulation-calculator', 'due-date-calculator'],
    text: {
      en: {
        slug: 'period-calculator',
        title: 'Period Calculator: Predict Your Next 3 Periods',
        h1: 'Period Calculator',
        description: 'Enter your last period date and cycle length to see when your next 3 periods are likely to start. Free, private, no sign-up.',
        intro: 'Add the first day of your last period and your usual cycle length. You get your next three expected periods, each with a normal window of two days either side.',
        article: `## How the period calculator works

This calculator predicts when your next three periods are likely to start. You enter the first day of your last period and the usual length of your cycle. It adds the cycle length to that first day to find your next expected start date, then repeats the same step twice more for the following two periods. It also shows a window of two days either side of each date, because real cycles rarely run to the exact day.

Everything is worked out in your browser. The dates you type are not saved, not sent to a server and not placed in the web address.

## What counts as a cycle and a period

Your menstrual cycle is counted from the first day of one period to the day before the next period starts. Day one is the first day of real bleeding, not light spotting beforehand. If you spot on Monday and the flow begins on Tuesday, Tuesday is day one.

The period itself is the days of bleeding. For most people it lasts between two and seven days. The cycle is longer than the period because it also includes the time before ovulation and the time after it, when the body prepares for a possible pregnancy and then lets go of the lining if there is none.

## Normal cycle length

The cycle length people quote most often is 28 days, but that is an average, not a rule. Most adult cycles fall somewhere between 21 and 35 days. In the first few years after periods begin, longer cycles of up to about 45 days are common while the body settles into a pattern. Cycles also tend to shift again in the years before menopause.

It is normal for your own cycle to vary by a few days from month to month. A person with a 29-day average might have cycles of 27, 30 and 28 days in a row. This natural drift is why the calculator shows a window and not a single promise.

## How to find your own cycle length

The most useful number is your personal average, not the textbook figure. Here is a simple way to find it:

1. Write down the first day of your period for the last three to six months.
2. Count the days from each first day to the next first day.
3. Add the counts together and divide by the number of cycles.

If your cycles are 27, 30 and 29 days, the total is 86, and 86 divided by 3 is about 29. Use 29 in the calculator. Apps and paper calendars both work, as long as you record the first day each time.

If your cycles vary by more than about seven days, a single average is less reliable. In that case, run the calculator twice, once with your shortest cycle and once with your longest, to see the range your next period is likely to fall in.

## A worked example

Suppose your last period began on the 3rd of the month and your cycle is 28 days. The next period is expected 28 days later, on the 31st of that month, with a window from two days before to two days after. The period after that is expected another 28 days on. If your cycle is 32 days instead, the same start date points to a date four days later, and every following date moves with it. A few days of difference in cycle length shifts every later date, which is why an accurate cycle length matters more than anything else you enter.

## Why a period can come early or late

A period that arrives a few days off your prediction is usually nothing to worry about. Common reasons include:

- Stress, a big life change or poor sleep.
- Illness, especially one with a fever.
- Travel, time zone changes or shift work.
- Large changes in weight or a sudden jump in exercise.
- Starting, changing or stopping hormonal contraception.
- Breastfeeding, and the months after having a baby.
- Medical conditions such as polycystic ovary syndrome or thyroid problems.
- The years leading up to menopause.

Ovulation is the part of the cycle that changes most. If ovulation happens later than usual, the whole cycle runs longer, because the time between ovulation and the next period stays fairly steady, at roughly two weeks.

## If your period is late

A late period is worth a pregnancy test if there is any chance you could be pregnant. A home test is reliable from the first day of a missed period. If it is negative and your period still has not come, wait three to seven days and test again, since testing too early can miss a pregnancy. A positive result should be followed up with a doctor or midwife.

If you are not pregnant and your period is late, look at the list above for an obvious cause. One late period is rarely a concern. Missing several periods in a row, when pregnancy has been ruled out, is a reason to see a clinician.

## Using the dates for planning

Many people use period predictions for practical things: packing supplies for a trip, planning around a holiday or exam, timing a medical appointment or knowing when to expect mood and energy changes. The window is more useful than the single date. If a trip falls inside the window, carry supplies as if the period could start any day.

The same dates can help you notice patterns. Some people see headaches, breast tenderness, cramps or low mood in a regular spot in their cycle. A short note each day, kept for a few months, often shows a pattern that is hard to see in the moment.

## What this tool cannot do

This is a calendar estimate. It does not measure your hormones and it cannot tell you whether you are ovulating. It should not be used to prevent pregnancy. Sperm can survive for several days, and ovulation can move, so counting days is not a reliable method of contraception. If avoiding pregnancy matters to you, talk to a clinician or pharmacist about a method that suits you.

## When to talk to a doctor

Seek medical advice if:

- Your periods have stopped for three months or more and you are not pregnant.
- Your cycles are regularly shorter than 21 days or longer than 35 days.
- Bleeding lasts longer than seven days, or you soak through a pad or tampon every hour or two for several hours.
- You have severe pain that stops you from doing normal things.
- You bleed between periods or after sex.
- You have any bleeding after menopause.
- Your periods have not started by about age 15.

Go to emergency care for very heavy bleeding with dizziness or fainting, or for sudden severe pain on one side of the lower belly, especially if you might be pregnant.

## Keeping a better record

The more accurate your records, the better your predictions. Record the first day of each period, how heavy the flow was and any symptoms. Note anything unusual, such as illness, travel or a change in medication, because it can explain a shifted cycle. After three to six cycles you will know your own pattern far better than any average can tell you.

If you want reminders instead of doing the counting yourself, Ava on Telegram can learn your real cycle from the dates you share and message you before your period is due. The calculator here stays free and private either way.`,
        faqs: [
          { q: 'How is the next period date calculated?', a: 'We add your cycle length to the first day of your last period. The window is two days either side because cycles naturally vary by a few days.' },
          { q: 'What counts as a normal cycle length?', a: 'Most adult cycles fall between 21 and 35 days. A cycle that varies by a few days from month to month is common.' },
          { q: 'Is my data stored?', a: 'No. The calculation happens in your browser. Nothing you enter is saved or sent anywhere.' },
          { q: 'When is a period considered late?', a: 'Usually when it is more than a couple of days past your most likely date. Stress, illness, travel and sleep can all shift it. If you could be pregnant, a test is reliable from the first day of a missed period.' },
        ],
        cta: 'Want Ava to learn your real cycle and remind you before it starts?',
      },
      es: {
        slug: 'calculadora-de-periodo',
        title: 'Calculadora de Periodo: Predice tus Próximas 3 Reglas',
        h1: 'Calculadora de Periodo',
        description: 'Introduce la fecha de tu última regla y la duración de tu ciclo para ver cuándo vendrán tus próximas 3 reglas. Gratis, privada y sin registro.',
        intro: 'Indica el primer día de tu última regla y la duración habitual de tu ciclo. Verás tus próximas tres reglas previstas, cada una con una ventana normal de dos días antes y después.',
        faqs: [
          { q: '¿Cómo se calcula la fecha de la próxima regla?', a: 'Sumamos la duración de tu ciclo al primer día de tu última regla. La ventana es de dos días antes y después porque los ciclos varían de forma natural.' },
          { q: '¿Qué duración de ciclo es normal?', a: 'La mayoría de los ciclos adultos duran entre 21 y 35 días. Es habitual que varíe unos días de un mes a otro.' },
          { q: '¿Se guardan mis datos?', a: 'No. El cálculo se hace en tu navegador. Nada de lo que escribes se guarda ni se envía.' },
          { q: '¿Cuándo se considera que la regla se retrasa?', a: 'Normalmente cuando pasan más de un par de días de tu fecha más probable. El estrés, la enfermedad, los viajes o el sueño pueden desplazarla. Si podrías estar embarazada, una prueba es fiable desde el primer día de retraso.' },
        ],
        cta: '¿Quieres que Ava aprenda tu ciclo real y te avise antes de que empiece?',
      },
    },
  },
  {
    id: 'ovulation-calculator',
    related: ['period-calculator', 'due-date-calculator'],
    text: {
      en: {
        slug: 'ovulation-calculator',
        title: 'Ovulation Calculator: Find Your Fertile Window',
        h1: 'Ovulation Calculator',
        description: 'Estimate your ovulation day and 7-day fertile window from your last period and cycle length. Free, private and based on standard medical guidance.',
        intro: 'Ovulation usually happens about 14 days before your next period. Your fertile window is the five days before ovulation, ovulation day, and the day after.',
        article: `## How the ovulation calculator works

This calculator estimates the day you are most likely to ovulate and your fertile window for the cycle. You enter the first day of your last period and the usual length of your cycle. It finds your next expected period, counts back 14 days to estimate ovulation, and then marks the days around it when pregnancy is most likely.

The calculation runs in your browser. Nothing you enter is saved or sent anywhere.

## What ovulation is

Ovulation is the moment an ovary releases a mature egg. The egg travels into the fallopian tube, where it can be fertilised by sperm for roughly 12 to 24 hours. If it is not fertilised, it breaks down and the womb lining is shed about two weeks later as a period.

Ovulation happens once per cycle in most cycles. Some cycles have no ovulation at all, which is more common when cycles are very irregular, after childbirth, while breastfeeding and in the years before menopause.

## The fertile window

Pregnancy is possible on more days than the day of ovulation itself. Sperm can survive in the body for up to five days, while the egg survives for about a day. So the fertile window is the five days before ovulation, ovulation day and the day after. The calculator shows this as a seven-day window.

The days just before ovulation, and ovulation day itself, are the most fertile. The last days of the window carry a much lower chance, because the egg is close to the end of its life.

## Why the calculator counts back 14 days

The time between ovulation and the next period, called the luteal phase, is fairly steady for most people, at around 12 to 16 days and often close to 14. The time before ovulation is the part that varies. So ovulation is found by counting backwards from the next period, not forwards from the last one.

That is why a longer or shorter cycle moves the date. A person with a 35-day cycle does not ovulate on day 14. Their ovulation comes much later, because the extra days are added before it, not after.

## Worked examples

- **28-day cycle:** the next period is due 28 days after your last one began. Counting back 14 days puts ovulation on day 15, with day one as the first day of your last period. The fertile window runs from about day 10 to day 16.
- **35-day cycle:** ovulation is estimated 14 days before the next period, which puts it around day 22. The fertile window is roughly day 17 to day 23.
- **24-day cycle:** ovulation is estimated around day 11, and the fertile window starts as early as day 6. For people who bleed for six or seven days, the window can begin before the period has even finished.

If your cycle varies a lot, try the calculator with your shortest and longest cycle. The overlap of the two windows shows the days that are fertile in almost any case.

## How accurate is it

A calendar estimate is a good starting point, not a measurement. Stress, illness, travel and changes in sleep can all delay ovulation within a cycle, and the calculator cannot see that. It works best when your cycles are regular and you know your average length. It works poorly when cycles are irregular, after stopping hormonal contraception, after a pregnancy or in the years before menopause.

## Signs that ovulation is close

You can combine the calculator with your body's signals to narrow the dates:

- **Cervical mucus:** it often becomes clear, slippery and stretchy, like raw egg white, in the days before ovulation.
- **Ovulation test kits:** these urine tests detect the rise in luteinising hormone that comes about a day or two before the egg is released. A positive result suggests ovulation is near, not that it has happened.
- **Basal body temperature:** your resting temperature rises slightly after ovulation and stays higher until your period. It confirms ovulation after the fact, so it helps you learn your pattern over several cycles.
- **Mild one-sided pelvic pain:** some people feel a brief twinge around ovulation.
- **Increased desire:** some notice a change in sex drive around this time.

None of these signs is perfect on its own, and not everyone notices them.

## Common mistakes with ovulation dates

A few habits make the estimate less useful than it could be:

- **Using the wrong first day.** Count from the first day of full bleeding, not from the end of the period and not from earlier spotting.
- **Assuming day 14 for everyone.** Day 14 only works for a 28-day cycle. Use your own cycle length.
- **Trusting one cycle.** If your cycle length was unusually long or short this month, use your average instead of that single number.
- **Waiting for a positive test before having sex.** The most fertile days come before the egg is released, so waiting for the surge can mean missing part of the window.
- **Treating the estimate as proof.** A date on a screen does not show that an egg was released. Body signs, test kits and temperature charts can add evidence over time.

## If you are trying to get pregnant

Having sex regularly, every day or two through the fertile window, gives the best chance, and there is no need to time it to a single day. Sex before ovulation is just as important as sex on the day, because sperm can wait for the egg.

It also helps to take folic acid before you conceive and through the early weeks of pregnancy. Many health services advise 400 micrograms a day, and some people are advised a higher dose, so ask a pharmacist or doctor. Avoiding alcohol and smoking, and checking that any medicines are safe in pregnancy, are sensible steps too.

If you have been trying for a year without success, see a doctor. If you are 35 or older, or you know of a condition that affects fertility, such as very irregular periods, endometriosis or a past pelvic infection, it is reasonable to ask for help after about six months.

## If you are trying to avoid pregnancy

Do not use this calculator as contraception. Cycles can change from month to month, and sperm can survive for days, so a window worked out from a calendar can be wrong. People who rely on fertility awareness for contraception use trained methods that combine several signs, and even then they need to follow the method very carefully. For dependable protection, speak to a clinician or pharmacist about the options. If you have had unprotected sex and want to prevent pregnancy, emergency contraception works best the sooner it is taken, so seek advice quickly.

## Using the results with a pregnancy test

The calculator also shows the day your next period is due. A home pregnancy test is reliable from the first day of a missed period. If you test earlier, you may get a false negative. If the test is negative but your period still has not arrived, test again after three to seven days.

## When to see a doctor

Speak to a clinician if your periods are very irregular or have stopped for three months or more, if you have severe period pain or pain during sex, if you have bleeding between periods, or if you have concerns about getting pregnant. Seek urgent care for sudden severe pain on one side of your lower belly or heavy bleeding, especially if you might be pregnant.

If you would like help tracking your cycle, Ava on Telegram can learn your pattern from your dates and message you when your fertile window is near.`,
        faqs: [
          { q: 'How accurate is an ovulation calculator?', a: 'It is an estimate from calendar maths. Ovulation can shift with stress, illness or irregular cycles, so treat the dates as a guide, not a measurement.' },
          { q: 'Why is the fertile window longer than one day?', a: 'Sperm can survive for up to five days, and an egg survives about a day, so pregnancy is possible from roughly five days before ovulation until the day after.' },
          { q: 'Can I use this to avoid pregnancy?', a: 'Calendar estimates alone are not a reliable method of contraception. Talk to a clinician about methods that suit you.' },
          { q: 'When can I take a pregnancy test?', a: 'A home test is reliable from the first day of a missed period. If it is negative and your period is still late, retest in 3 to 7 days.' },
        ],
        cta: 'Want Ava to track this for you and message you when your window opens?',
      },
      es: {
        slug: 'calculadora-de-ovulacion',
        title: 'Calculadora de Ovulación: Encuentra tus Días Fértiles',
        h1: 'Calculadora de Ovulación',
        description: 'Calcula tu día de ovulación y tu ventana fértil de 7 días a partir de tu última regla y la duración del ciclo. Gratis, privada y sin registro.',
        intro: 'La ovulación suele producirse unos 14 días antes de tu próxima regla. Tu ventana fértil son los cinco días anteriores a la ovulación, el día de la ovulación y el día siguiente.',
        faqs: [
          { q: '¿Qué tan precisa es una calculadora de ovulación?', a: 'Es una estimación basada en el calendario. La ovulación puede cambiar con el estrés, la enfermedad o los ciclos irregulares, así que úsala como guía, no como medición.' },
          { q: '¿Por qué la ventana fértil dura más de un día?', a: 'Los espermatozoides pueden sobrevivir hasta cinco días y el óvulo cerca de un día, por eso el embarazo es posible desde unos cinco días antes de la ovulación hasta el día siguiente.' },
          { q: '¿Puedo usarla para evitar el embarazo?', a: 'Las estimaciones de calendario por sí solas no son un método anticonceptivo fiable. Consulta con un profesional qué método te conviene.' },
          { q: '¿Cuándo puedo hacerme una prueba de embarazo?', a: 'Una prueba casera es fiable desde el primer día de retraso. Si sale negativa y la regla sigue sin llegar, repítela a los 3 a 7 días.' },
        ],
        cta: '¿Quieres que Ava lo siga por ti y te escriba cuando empiece tu ventana?',
      },
    },
  },
  {
    id: 'due-date-calculator',
    related: ['ovulation-calculator', 'period-calculator'],
    text: {
      en: {
        slug: 'due-date-calculator',
        title: 'Due Date Calculator: Estimate Your Baby’s Due Date',
        h1: 'Due Date Calculator',
        description: 'Enter the first day of your last period to estimate your due date, how many weeks pregnant you are, and when each trimester starts.',
        intro: 'This uses the standard method: your due date is 280 days (40 weeks) after the first day of your last period.',
        article: `## How the due date calculator works

This calculator estimates your baby's due date from the first day of your last menstrual period. It also shows how many weeks and days pregnant you are today and the dates when the second and third trimesters begin. The calculation runs in your browser. The date you enter is not saved or sent anywhere.

## The method: Naegele's rule

The standard method adds 280 days, which is 40 weeks, to the first day of your last period. You may also hear it described as adding one year, subtracting three months and adding seven days to that date. Both give the same result.

Pregnancy is counted from the last period and not from conception, even though conception happens about two weeks later. This is because the first day of the last period is a date most people know, while the day of conception is usually not. It means that at the time you conceive, you are already about two weeks pregnant by this count. Counted from conception, a full-term pregnancy lasts about 38 weeks.

## What the method assumes

Naegele's rule assumes a 28-day cycle with ovulation around day 14. If your cycles are longer or shorter, ovulation happens later or earlier, and the date shifts with it. A common adjustment is to add the number of days by which your cycle is longer than 28, or subtract the days by which it is shorter. For example, if your cycle is usually 32 days, your due date is about four days later than the standard calculation.

If you do not know the date of your last period, if your cycles are very irregular, or if you conceived soon after stopping hormonal contraception or while breastfeeding, the date from the last period may not be reliable. A dating scan is more useful in those cases.

## Dating scans

An ultrasound scan in the first trimester is the most accurate way to date a pregnancy, because early embryos grow at a very similar rate. The scan measures the length of the embryo or fetus, and the result gives an estimated gestational age.

If the scan date and the date from your last period are close, the original date is usually kept. If they differ by more than about a week in early pregnancy, clinicians commonly use the scan date instead. Whichever date your midwife or doctor gives you after a scan is the one to follow, and it may differ from this calculator.

## Reading weeks and days

Pregnancy is described in completed weeks and days. If you are told you are 12+3, you are 12 weeks and 3 days pregnant. The calculator shows this on the day you use it, so you can come back any time to see your current week.

## The trimesters

The calculator uses these ranges:

- **First trimester:** from the start of pregnancy until the end of week 13.
- **Second trimester:** from week 14 until the end of week 27.
- **Third trimester:** from week 28 until birth.

Different sources draw the lines a day or a week apart, so you may see slightly different dates elsewhere. They are rough guides to stages of pregnancy, not medical cut-offs.

## How likely is it that the baby arrives on the due date

A due date is the middle of a range, not a deadline. Only a small share of babies arrive on that exact day. Most are born within a couple of weeks either side. Clinicians describe the timing like this:

- **Early term:** 37 weeks to 38 weeks and 6 days.
- **Full term:** 39 weeks to 40 weeks and 6 days.
- **Late term:** 41 weeks to 41 weeks and 6 days.
- **Post-term:** 42 weeks or more.
- **Preterm:** before 37 weeks.

Timing varies widely from one pregnancy to the next. If you reach about 41 weeks, your midwife or doctor will usually talk to you about monitoring or induction.

## Why your due date may change

It is common for the date to move once, early on. A first-trimester scan may place you a few days ahead of or behind the date from your last period, and your care team will usually update the date to match the scan. After that, the date is normally kept for the rest of the pregnancy, even if the baby seems bigger or smaller in later scans, because babies grow at different rates and size alone does not show that the date was wrong. If you are ever unsure which date is the official one, ask your midwife or doctor and note it down.

## Using the date for planning

The due date is useful for practical planning even though most babies do not arrive on it. You can work out when to book antenatal appointments and scans, when your maternity leave or time off might begin, when to pack a hospital bag and when to finish preparing at home. Many people plan to be ready by about 36 weeks, since babies can arrive a little early, and treat the weeks after the due date as a flexible period instead of a deadline.

## Twins and other special cases

Twins and higher multiples are usually born earlier, often by around 36 to 37 weeks, so care teams plan around an earlier window. If you conceived with IVF, the dates are counted from the embryo transfer, and the clinic will give you the right date. In both cases, follow your care team's date and use this calculator only as a rough guide.

## What happens during pregnancy

The dates below are typical, and local schedules differ:

- Most people book their first antenatal appointment in the first trimester, ideally before about 10 weeks.
- A dating or early scan is often offered between about 8 and 14 weeks.
- A detailed anatomy scan is usually done around 18 to 22 weeks.
- Many people first feel the baby move between about 16 and 25 weeks.
- Routine checks of blood pressure and urine continue throughout, with more frequent visits late in pregnancy.

The exact schedule depends on where you live and on your health, so ask your midwife or doctor what to expect.

## Healthy habits early on

If you have just found out you are pregnant, a few basics help. Take folic acid daily, since many health services advise 400 micrograms through the first 12 weeks, and ask a pharmacist if you need a higher dose. Check that any prescribed or over-the-counter medicines are safe in pregnancy. Avoid alcohol and smoking. Eat a varied diet and keep up gentle activity if your doctor agrees. Tell your doctor about any existing health conditions early, so your care can be planned.

## When to seek urgent care

Get medical help quickly if you have heavy vaginal bleeding, severe or one-sided abdominal pain, fluid leaking from the vagina, a severe headache with vision changes, sudden swelling of the face or hands, a fever, or a marked drop in your baby's movements once you are used to feeling them. Do not wait for your next appointment.

## What this tool cannot do

This is an estimate for planning. It cannot confirm that you are pregnant, tell you whether your baby is healthy or replace the dating your midwife or doctor gives you. If you have not yet seen a clinician, the next step is to book antenatal care.

If you would like to keep your dates in one place and ask pregnancy questions any time, Ava on Telegram can help with general information. For anything that worries you, contact your midwife or doctor.`,
        faqs: [
          { q: 'How is the due date calculated?', a: 'We add 280 days to the first day of your last menstrual period (Naegele’s rule). It assumes a 28-day cycle with ovulation around day 14.' },
          { q: 'How many babies are born on their due date?', a: 'Only a small share. Most babies arrive within a couple of weeks either side of the estimate, and a scan can refine it.' },
          { q: 'What if my cycles are not 28 days?', a: 'Then the estimate may be off by days. An early ultrasound is the most accurate way to date a pregnancy.' },
          { q: 'Does this replace medical care?', a: 'No. It is an estimate for planning. See a midwife or doctor for confirmation and care.' },
        ],
        cta: 'Ava can answer pregnancy questions any time and keep your dates in one place.',
      },
      es: {
        slug: 'calculadora-fecha-de-parto',
        title: 'Calculadora de Fecha de Parto: Cuándo Nace tu Bebé',
        h1: 'Calculadora de Fecha de Parto',
        description: 'Introduce el primer día de tu última regla para estimar tu fecha probable de parto, tus semanas de embarazo y cuándo empieza cada trimestre.',
        intro: 'Usa el método estándar: tu fecha probable de parto es 280 días (40 semanas) después del primer día de tu última regla.',
        faqs: [
          { q: '¿Cómo se calcula la fecha de parto?', a: 'Sumamos 280 días al primer día de tu última menstruación (regla de Naegele). Supone un ciclo de 28 días con ovulación hacia el día 14.' },
          { q: '¿Cuántos bebés nacen en la fecha prevista?', a: 'Solo una pequeña parte. La mayoría llega en un margen de un par de semanas y una ecografía puede afinar la fecha.' },
          { q: '¿Y si mis ciclos no son de 28 días?', a: 'Entonces la estimación puede variar unos días. Una ecografía temprana es la forma más precisa de datar el embarazo.' },
          { q: '¿Sustituye a la atención médica?', a: 'No. Es una estimación para planificar. Consulta con una matrona o médico para confirmarla y recibir atención.' },
        ],
        cta: 'Ava resuelve tus dudas sobre el embarazo en cualquier momento y guarda tus fechas.',
      },
    },
  },
  ...NEW_TOOLS,
];

export const toolById = (id: ToolId) => TOOLS.find(t => t.id === id);

export function findTool(lang: Lang, slug: string): { tool: Tool; text: ToolText } | null {
  for (const tool of TOOLS) {
    const text = tool.text[lang];
    if (text && text.slug === slug) return { tool, text };
  }
  return null;
}

/** Tools that actually exist in a language (and the language is enabled). */
export function toolsFor(lang: Lang): { tool: Tool; text: ToolText }[] {
  if (!ENABLED_LANGS.includes(lang)) return [];
  return TOOLS.flatMap(tool => (tool.text[lang] ? [{ tool, text: tool.text[lang]! }] : []));
}

/** hreflang group: every enabled language this tool exists in → its path. */
export function toolAlternates(tool: Tool): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const lang of ENABLED_LANGS) {
    const t = tool.text[lang];
    if (t) out[lang] = toolPath(lang, t.slug);
  }
  return out;
}