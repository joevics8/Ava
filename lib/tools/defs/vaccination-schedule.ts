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
  },
};
