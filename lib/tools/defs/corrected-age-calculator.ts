import type { Tool } from '../types';

export const tool: Tool = {
  id: 'corrected-age-calculator',
  category: 'baby',
  related: ['vaccination-schedule', 'pregnancy-weeks-to-months', 'due-date-calculator'],
  text: {
    en: {
      slug: 'corrected-age-premature-baby-calculator',
      title: 'Corrected Age Calculator for Premature Babies',
      h1: 'Corrected Age Calculator for Premature Babies',
      description: 'Enter your baby’s birth date and weeks at birth to find their corrected age, the age to use for comparing growth and milestones after a premature birth.',
      intro: 'A baby born early is measured from the day they were due, not the day they were born. Enter the birth date and weeks at birth to see the corrected age.',
      faqs: [
        { q: 'What is corrected age?', a: 'It is your baby’s age counted from their due date instead of their birth date. A baby born 8 weeks early who is 5 months old has a corrected age of about 3 months.' },
        { q: 'Until what age do I use corrected age?', a: 'Most clinicians use it until about 2 years old. After that, the gap between the two ages matters less for development.' },
        { q: 'Do I use corrected age for vaccines?', a: 'No. Vaccines are usually given by age since birth, even for premature babies. Ask your child’s clinic if you are unsure.' },
        { q: 'What counts as premature?', a: 'A baby born before 37 weeks. Late preterm is 34 to 36 weeks, moderately preterm 32 to 33, very preterm 28 to 31 and extremely preterm below 28 weeks.' },
      ],
      cta: 'Ava can answer your questions about feeding, sleep and development as your baby grows.',
      article: `## What is corrected age?

A baby born at 40 weeks has had a full pregnancy to grow. A baby born at 32 weeks has had 8 weeks less. That baby is not behind in a worrying way: they simply started life outside the womb earlier, so their body and brain are 8 weeks less developed than those of a baby born on the due date. Corrected age, also called adjusted age, makes up for this difference by counting your baby's age from the day they were due instead of the day they were born.

Corrected age is one of the most useful ideas for parents of premature babies. It explains why a baby born early may smile, roll, sit or talk a little later than other babies with the same birthday, and why that is often completely expected.

## How the calculator works

You enter your baby's date of birth and the number of weeks and days of pregnancy at birth, called gestational age. The tool then does four things:

1. It decides whether the baby was premature, which means born before 37 weeks.
2. It works out how many days early the baby arrived by comparing the birth with a full-term pregnancy of 40 weeks, or 280 days.
3. It adds those days to the birth date to find the original due date.
4. It shows your baby's age since birth and, for a premature baby, the corrected age counted from the due date, in months, weeks and days.

If your baby was born at 37 weeks or later, no correction is needed and the tool shows the actual age only. If your baby has not yet reached the due date, the corrected age is not a number of months yet, so the tool shows how many days remain until the due date instead.

## A worked example

Suppose your baby was born at 32 weeks and 0 days. A full-term pregnancy is 40 weeks, so the baby arrived 8 weeks, or 56 days, early. If your baby is now 20 weeks old, which is about 4 to 5 months, subtract the 8 weeks. The corrected age is 12 weeks, or a little under 3 months. When you read a milestone chart that says a baby of 3 months can usually hold their head up for a few moments, this is the age you would compare with.

Another example: born at 35 weeks and 3 days. That is 4 weeks and 4 days early, so the due date is 32 days after the birth date. At 10 weeks since birth, the corrected age is about 5 and a half weeks.

## Premature categories

Gestational age is how many weeks of pregnancy had passed at birth. The tool names the group your baby falls into.

- **Extremely preterm:** below 28 weeks
- **Very preterm:** 28 to 31 weeks and 6 days
- **Moderately preterm:** 32 to 33 weeks and 6 days
- **Late preterm:** 34 to 36 weeks and 6 days
- **Early term:** 37 to 38 weeks and 6 days
- **Full term:** 39 to 40 weeks and 6 days
- **Late term:** 41 weeks to 41 weeks and 6 days
- **Post term:** 42 weeks or more

Only babies born before 37 weeks are called premature, and only they usually need correction. The other labels are descriptive.

## Corrected age, adjusted age and gestational age

You may hear corrected age called adjusted age. They mean the same thing. It is your baby's age counted from the due date and not from the birth date, so a baby born 8 weeks early is 8 weeks younger in corrected terms. Gestational age is different. It is how far along the pregnancy was at birth.

## What corrected age is used for

Corrected age is the fairer age for comparing your baby with milestone charts, such as smiling, rolling, sitting, crawling, walking and first words. It is also often used when looking at growth, and premature babies are often plotted on special growth charts for early babies. Clinicians usually use corrected age until around the second birthday. After that, the few weeks of difference matter much less, although children who were born very early may be followed for longer.

## What corrected age is not used for

Corrected age does not change when vaccines are given. Vaccines are normally given according to the age since birth, even for premature babies, because early babies can be more at risk from some infections. Ask your child's clinic if you are unsure about a particular vaccine.

It also does not give a fixed rule for starting solid foods. Many health services suggest solids from around 6 months, with some premature babies starting between 4 and 6 months corrected age, depending on readiness. Your health visitor or paediatrician should guide you, because signs of readiness matter more than a number.

## What changes the result

The only inputs are the birth date and the gestation at birth, so accuracy depends on those. Check the gestational age on your baby's discharge papers or health card rather than relying on memory. If the due date was changed after an early scan, use the weeks and days written in the hospital records. A difference of a week can shift the corrected age noticeably in the early months.

## Using corrected age in daily life

Parents often ask how to use the number in practice. A few simple ideas help.

- **Milestone charts:** look up your baby's corrected age, not the birthday age, when you read what most babies do at a given age. Treat the chart as a wide range, not a deadline.
- **Sleep and play:** a baby who was born early may stay sleepy and need shorter periods of play for longer. This is normal and often follows the corrected age.
- **Family comments:** well-meaning relatives may compare your baby with a cousin born the same month. It can help to say your baby was due later and should be compared from the due date.
- **Appointments:** clinics often write both ages in your baby's notes. Ask which one applies to each check so you are not confused by two numbers.
- **Celebrating:** many parents like to celebrate both the birthday and the due date. Both are real milestones.

If your baby is a long way behind even after correcting for early birth, or loses skills they had before, ask your clinician to review their development.

## Common mistakes and myths

- **Using corrected age for vaccines.** Vaccines follow the age since birth.
- **Correcting for babies born at 37 weeks or later.** Correction is for premature babies.
- **Correcting forever.** Most clinicians stop around 2 years.
- **Thinking later milestones always mean a problem.** A few weeks of difference is common in early babies, but ask if you are worried.
- **Comparing only with other children.** Every baby develops at their own pace, and the range of normal is wide.
- **Counting weeks born early from 38 or 39 weeks.** The tool uses 40 weeks, or 280 days, as full term.

## When to talk to a clinician

Seek advice if your baby has trouble feeding, is not gaining weight, seems unusually floppy or stiff, does not seem to respond to sounds or to people's faces, or if you are worried about their development. Babies born early are often followed in a clinic, and these visits are a good place to ask questions. If your baby has breathing difficulty, a fever, is very sleepy or is not feeding, seek urgent care straight away.

## Limits of this tool

This tool is a guide to dates. It cannot assess your baby's health or development and it is not a diagnosis. Your clinician may use a slightly different approach for babies with other conditions.

## Your privacy

Your baby's dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
