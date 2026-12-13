import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-weeks-to-months',
  category: 'pregnancy',
  related: ['due-date-calculator', 'pregnancy-test-timing', 'ovulation-calculator'],
  text: {
    en: {
      slug: 'pregnancy-weeks-to-months-calculator',
      title: 'Pregnancy Weeks to Months Calculator',
      h1: 'Pregnancy Weeks to Months Calculator',
      description: 'Convert weeks of pregnancy to months. Enter your weeks and days or your last period date to see your month, trimester and time left to 40 weeks.',
      intro: 'Pregnancy is counted in weeks, but most people think in months. Enter your weeks, or your last period date, to see where you are.',
      faqs: [
        { q: 'How many months is 20 weeks pregnant?', a: '20 weeks is about 4 months and 3 weeks, so you are in your fifth month. It is the halfway point of a 40-week pregnancy.' },
        { q: 'Why does a pregnancy take 9 months if it is 40 weeks?', a: 'Calendar months average about 4.35 weeks. Forty weeks divided by 4.35 is 9.2, which is 9 months and about 1 week. Pregnancy is counted from the last period, so it covers a little over 9 months from conception.' },
        { q: 'How many weeks is each trimester?', a: 'The first trimester runs from week 1 to the end of week 12, the second from week 13 to the end of week 26, and the third from week 27 until birth.' },
        { q: 'Which month am I in at 36 weeks?', a: '36 weeks is 8 months and 1 week, so you are in your ninth month. A baby born from 37 weeks is called early term or term depending on the exact week.' },
      ],
      cta: 'Ava keeps your pregnancy dates in one place and answers questions week by week.',
      article: `## Weeks or months?

Doctors and midwives count pregnancy in weeks, starting from the first day of your last period. A full-term pregnancy lasts 40 weeks, or 280 days. Friends, relatives, employers, forms and apps often ask for months instead, and the two systems do not line up neatly. That mismatch is the reason so many people end up asking, "Am I seven months or eight months pregnant?" and getting different answers from different people.

This calculator converts between the two. You can enter weeks and days of pregnancy directly, or enter the first day of your last period and let the tool work out the weeks from today's date. It shows how many months you have completed, any extra weeks, which month you are in, which trimester you are in and how long is left until 40 weeks.

## Why 40 weeks is nine months and a week

A calendar month is not exactly four weeks. Months have between 28 and 31 days, and on average a month is about 30.4 days, or about 4.35 weeks. To change weeks into months, the tool counts the days of pregnancy and divides by 30.4. At 40 weeks, which is 280 days, that gives about 9.2 months, which is 9 months and about 1 week.

People often say pregnancy lasts nine months, and that is roughly true. The reason it feels like ten months if you count in four-week blocks is that 40 weeks divided by four gives ten blocks. Neither count is wrong. They just use different units.

Another detail: pregnancy is dated from the first day of your last period, which is about two weeks before conception. So at "4 weeks pregnant" you have only just missed a period, and the baby is about two weeks old from conception. This is why the count in weeks always looks two weeks ahead of the baby's true age.

## How the calculator works

The tool turns your input into a total number of days. Then it:

1. Divides by 30.4 to get an exact number of months.
2. Takes the whole months as the completed months and turns what is left into extra weeks.
3. Adds one to find the month you are currently in, up to month 9.
4. Finds the trimester: the first trimester runs to the end of week 12, the second from week 13 to week 26, and the third from week 27 to birth.
5. Counts the weeks and days remaining until 40 weeks.
6. Flags if you are at 40 weeks or more, and again at 42 weeks or more.

## A worked example

Suppose you are 20 weeks and 0 days pregnant. That is 140 days. Divided by 30.4, it gives about 4.6 months, so you have completed 4 months with about 2 and a half extra weeks, and you are in your fifth month. You are in the second trimester, and there are 20 weeks left until 40 weeks. This is the halfway point of the pregnancy.

Another example is 36 weeks and 0 days, which is 252 days. That is about 8.3 months, so you have completed 8 months and a little over a week, and you are in your ninth month, in the third trimester, with 4 weeks left.

## Quick guide

- Weeks 1 to 4: month 1
- Weeks 5 to 8: month 2
- Weeks 9 to 13: month 3
- Weeks 14 to 17: month 4
- Weeks 18 to 21: month 5, with week 20 as the halfway point
- Weeks 22 to 26: month 6
- Weeks 27 to 30: month 7
- Weeks 31 to 35: month 8
- Weeks 36 to 40: month 9

These are approximations. Different websites divide the weeks in slightly different ways, so if your midwife's numbers differ slightly from the tool, follow your midwife.

## Common weeks-to-months conversions

People most often search for a handful of weeks. Using the same method as the calculator (days divided by 30.4), here is how they come out:

- 12 weeks: about 2.8 months, so nearly 3 months
- 20 weeks: about 4.6 months, or 140 days
- 24 weeks: about 5.5 months
- 28 weeks: about 6.4 months, or 6 months and 2 weeks
- 30 weeks: about 6.9 months, or nearly 7 months
- 32 weeks: about 7.4 months
- 36 weeks: about 8.3 months
- 39 weeks: about 9 months, just short of full term
- 40 weeks: about 9.2 months, or 9 months and 1 week

If you only know your days, divide them by 7 to get weeks first. For example, 140 days pregnant is exactly 20 weeks. If you know your due date, you can count back 40 weeks to find the start date, and the tool will do the rest.

## Trimesters

Trimesters divide the pregnancy into three stages. The first runs to the end of week 12, the second covers weeks 13 to 26 and the third runs from week 27 until birth. Care is often planned around them: early scans and blood tests in the first, the detailed anatomy scan in the middle and monitoring of growth and position near the end. The tool shows your trimester next to the month.

## Talking about your pregnancy with other people

Because everyday conversation uses months and clinics use weeks, it helps to know which to use where.

- **At appointments and in your notes,** use weeks and days. Scans, blood tests and screening are timed by gestational week, so a single week matters.
- **At work and with family,** months are usually fine. You can say you are in your fifth month, or about halfway.
- **On forms and for leave,** check what is asked. Employers and benefit offices often ask for the due date or the expected week of birth instead of months.
- **For baby classes and courses,** the organiser will usually give a week range, such as 28 to 34 weeks.
- **For travel,** airlines have rules by week, so convert months to weeks before you book and ask your clinician if travel is wise.

If two people give you different months for the same week, check the week. The week is the fixed number, and the month is only a way of describing it.

## Why your dates may change

If your cycles are longer or shorter than 28 days, or you are not sure when your last period began, your weeks may differ from your true stage. Many clinics check the dating with an early ultrasound and adjust the due date if the scan and the dates differ by more than a few days. When that happens, use the weeks given to you by your clinic and enter them directly into the tool.

Also remember that only a small share of babies arrive exactly on the due date. A normal birth can happen between 37 and 42 weeks, so the date is a guide and not a deadline.

## Common mistakes and myths

- **Counting four weeks as a month.** A month is about 4.35 weeks, so counting four-week blocks puts you one month ahead.
- **Starting the count at conception.** Pregnancy weeks are counted from the last period.
- **Treating the due date as a fixed day.** It is an estimate.
- **Mixing weeks from different sources.** Use the number your clinic gives you.
- **Thinking month 9 means you are overdue.** Month 9 runs from about week 36 to week 40.
- **Ignoring the trimester.** Many tests and checks are planned by trimester.

## When to talk to a clinician

Seek urgent care for heavy bleeding, severe or constant pain, fluid leaking from the vagina, a severe headache with blurred vision, or a big change in your baby's movements. If you go beyond 40 weeks, talk to your midwife or doctor about the plan, and at 42 weeks or more you should be under close care.

## Limits of this tool

This tool converts dates only. It does not estimate a due date from a scan, it does not check your health or your baby's growth and it is not a substitute for antenatal care.

## Your privacy

The dates you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
