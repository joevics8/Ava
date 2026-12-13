import type { Tool } from '../types';

export const tool: Tool = {
  id: 'irregular-cycle-predictor',
  category: 'cycle',
  related: ['period-calculator', 'ovulation-calculator', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'irregular-cycle-calculator',
      title: 'Irregular Cycle Calculator: Period and Fertile Window',
      h1: 'Irregular Cycle Calculator',
      description: 'Enter your last few cycle lengths to see your average, your range and a likely window for your next period and fertile days. Free and private.',
      intro: 'Enter the length of your last 3 to 12 cycles and your last period date. You will see a range for your next period instead of a single guess.',
      faqs: [
        { q: 'What counts as an irregular cycle?', a: 'Cycles that vary by more than about 7 to 9 days from month to month, or that are often shorter than 21 days or longer than 35 days.' },
        { q: 'How does the calculator find my fertile window?', a: 'It uses a standard calendar rule: the first fertile day is your shortest cycle minus 18 days, and the last is your longest cycle minus 11 days, counted from the first day of your last period.' },
        { q: 'Can I use this to avoid pregnancy?', a: 'No. With irregular cycles the window is wide and ovulation can be hard to predict. Use a reliable contraceptive method and talk to a clinician.' },
        { q: 'When should I see a doctor about irregular periods?', a: 'If your periods stop for 3 months or more, are very heavy or painful, come more often than every 21 days, or you are trying to conceive and cycles are irregular.' },
      ],
      cta: 'Ava learns your real cycle over time and tells you what is normal for you.',
      article: `## What is an irregular cycle?

A menstrual cycle is counted from the first day of one period to the first day of the next. In many adults a typical cycle lasts between 21 and 35 days. A cycle is called irregular when its length changes a lot from month to month, often by more than 7 to 9 days, or when it is often shorter than 21 days or longer than 35 days. Variation is very common in the first years after periods start, after pregnancy and birth, while breastfeeding, and in the years leading up to menopause. Many people with irregular cycles are otherwise healthy, but a pattern that changes suddenly or comes with other symptoms is worth discussing with a clinician.

## Why a range works better than a date

Most calendar apps give a single predicted date for your next period. That works only if your cycle is about the same length every time. When it varies, a single date is often wrong, and being wrong repeatedly makes people distrust their own body. This tool takes a different approach. You enter the lengths of your most recent cycles, from at least three to up to twelve, and the first day of your last period. The tool then shows:

- your average, shortest and longest cycle,
- how much your cycles vary, which is the longest minus the shortest,
- a range for your next period, from the earliest to the latest date, with a most likely date in the middle, and
- an estimated fertile window using a standard calendar method.

It also labels your pattern as regular, borderline or irregular. A variation of 7 days or less is described as regular, 8 to 9 days as borderline, and 10 days or more as irregular.

## The fertile window estimate

For people with irregular cycles, the calendar method uses the shortest and longest of the last several cycles. Day 1 is the first day of your period. The first fertile day is your shortest cycle minus 18, and the last fertile day is your longest cycle minus 11. The thinking is that ovulation happens about 14 days before the next period, sperm can live for up to 5 days, and the egg lives for about a day, so the window opens earlier and closes later when cycles vary. The more your cycles vary, the wider the window. If your shortest cycle is very short, the rule may not give a sensible start day, and the tool tells you so.

## A worked example

Suppose your last five cycles were 28, 32, 26, 35 and 30 days, and your last period began on 1 June. The average is 30.2 days, the shortest is 26 and the longest is 35, so the variation is 9 days, which the tool calls borderline. Your next period could come as early as 27 June, most likely around 1 July, and as late as 6 July. The fertile window runs from day 8 (26 minus 18) to day 24 (35 minus 11), which is 8 June to 24 June. That window is 17 days long. It is wide because your cycles vary, and it shows why predicting a single day is unreliable.

If instead your cycles were 28, 29, 28 and 30 days, the variation would be 2 days and the window would be about 9 days, which is much narrower and more useful.

## Not a contraception method

This estimate must not be used to prevent pregnancy. With irregular cycles, the fertile window is wide, and ovulation can happen earlier or later than you expect, sometimes more than once in a cycle, or not at all. A reliable contraception method, such as condoms, the pill, an implant, an injection or a coil, protects far better. A clinician can help you choose one.

## Using it when trying to conceive

If you are trying for a pregnancy, the window shows when to focus. Having sex every day or every other day in the window gives the best chance. Ovulation predictor kits and watching changes in cervical mucus can help narrow the days. If you have been trying for a year without success, or six months if you are over 35, or if your periods are very infrequent, ask a clinician for advice earlier.

## Longer cycles, such as 34 days

A cycle of 34 days is longer than the textbook 28 but can still be regular if it repeats from month to month. In that case ovulation often falls later, around day 20, and not on day 14. If your cycle is regular at 34 days, the calculator will work with that length. If it swings from 28 to 40 days, a range is the honest answer, and the tool gives you one.

## Common causes of irregular cycles

Many things can disturb a cycle. These include stress, big changes in weight, intense exercise, not eating enough, thyroid conditions, polycystic ovary syndrome (PCOS), recent hormonal contraception, breastfeeding, some medicines, high levels of the milk hormone prolactin and perimenopause. Illness, travel and shift work can also make a single cycle longer or shorter.

## How many cycles do you need?

The tool asks for at least three cycles and accepts up to twelve. Three cycles can give a rough idea, but they may miss your longest or shortest cycle, so the range will be too narrow. Six or more is better, and twelve gives a clearer picture of the real spread. If you have fewer than three recorded cycles, keep tracking and come back when you have more.

Use only cycles from a time when your body was running its own rhythm. Cycles during hormonal contraception, in the first weeks after birth, or soon after a pregnancy loss do not reflect your usual pattern. If something big changed recently, such as a new medicine or a major illness, you may prefer to use only the cycles since the change.

## Common mistakes and myths

- **Trusting one predicted date.** Use the range.
- **Counting from the end of the period.** Count from the first day of bleeding.
- **Including a cycle from before you were on hormonal contraception.** Use cycles from the time when your body was running its own cycle.
- **Using three cycles when you have more.** More cycles make the range more reliable, up to the last 12.
- **Using the window to avoid pregnancy.** It cannot do this reliably.
- **Ignoring a pattern that changes suddenly.** Tell a clinician.

## When to see a clinician

Book an appointment if your periods stop for 3 months or more and you are not pregnant, if they come more often than every 21 days, last longer than 7 days, are very heavy or painful, or if you bleed between periods or after sex. Also see a clinician if you have signs of excess hair growth, severe acne, unexplained weight change, milk from the breasts when not breastfeeding, or you are trying to conceive and your cycles are irregular. Take a pregnancy test first if there is any chance you could be pregnant, using your longest cycle to decide when a period is late.

## Tips for better tracking

Record the first day of every period, even when it is not what you expected. Add notes on stress, travel, illness and new medicines. After six or more cycles, your range becomes more reliable. An app or a paper calendar will do, and the Telegram bot can keep your dates in one place and learn your pattern over time.

## Limits of this tool

This tool uses only the dates you enter. It is a guide to your pattern, not a medical assessment, and it cannot tell you why your cycles are irregular or when you will ovulate.

## Your privacy

The cycle lengths and dates you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
