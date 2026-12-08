import type { Tool } from '../types';

export const tool: Tool = {
  id: 'lab-reference-ranges',
  category: 'labs',
  related: ['widal-test-explainer', 'pregnancy-weeks-to-months', 'irregular-cycle-predictor'],
  text: {
    en: {
      slug: 'blood-test-reference-ranges-explained',
      title: 'Blood Test Ranges: Haemoglobin, PCV, Glucose, HbA1c',
      h1: 'Blood Test Reference Ranges Explained',
      description: 'Enter a haemoglobin, PCV, fasting glucose or HbA1c result in any unit to see where it falls against common reference ranges and what it may mean.',
      intro: 'Pick the test, enter your value and unit. You will see where it sits against common ranges, with unit conversion and when to follow up.',
      faqs: [
        { q: 'What is a normal haemoglobin level?', a: 'Common lab ranges are about 12 to 15.5 g/dL for adult women and 13.5 to 17.5 g/dL for adult men. The WHO defines anaemia as below 12.0 g/dL in non-pregnant women and below 13.0 g/dL in men, and below 11.0 g/dL in most of pregnancy.' },
        { q: 'What is a normal fasting blood sugar?', a: 'Below 100 mg/dL (5.6 mmol/L) is normal. 100 to 125 mg/dL (5.6 to 6.9 mmol/L) is raised and 126 mg/dL (7.0 mmol/L) or above on repeat testing is in the diabetes range.' },
        { q: 'What does HbA1c show?', a: 'It reflects your average blood sugar over about 3 months. Below 5.7% is normal, 5.7% to 6.4% is prediabetes and 6.5% or above is in the diabetes range.' },
        { q: 'Why does my lab report show a different range?', a: 'Reference ranges vary between labs, methods, ages and populations. Use the range printed on your report and ask your clinician what it means for you.' },
      ],
      cta: 'Ava can explain your results in plain language and help you prepare questions for your doctor.',
      article: `## What is a reference range?

A reference range is the span of values that most healthy people have for a blood test. It is usually worked out from a large group of healthy people, and it is set so that most of them fall inside it. That has two consequences. First, a value just outside the range is not automatically a problem, because a small share of healthy people always fall outside any range. Second, a value inside the range does not guarantee that all is well, because your own normal may differ from the average.

Ranges also depend on the laboratory, the method it uses, your age, your sex and sometimes whether you are pregnant. Your own lab report prints the range it used, and that is the range to trust first. This tool uses widely accepted criteria, such as those of the World Health Organization for anaemia and the American Diabetes Association for blood sugar, to give a plain-language reading of four common results.

## How the tool works

You choose one of four tests: haemoglobin, packed cell volume (PCV), fasting blood glucose or HbA1c. You enter your result and its unit, and you say whether you are female or male and, for haemoglobin and PCV, whether you are pregnant. The tool converts the number to a standard unit, compares it with the relevant thresholds, shows the value in the other common unit as well, and displays the range it used. It then gives a short, plain explanation and tells you how urgent it may be. It never gives a diagnosis.

## Haemoglobin

Haemoglobin is the protein in red blood cells that carries oxygen. Low haemoglobin is called anaemia and can cause tiredness, breathlessness, dizziness, headaches and pale skin. The WHO sets the thresholds for anaemia at:

- below 12.0 g/dL in non-pregnant adult women,
- below 13.0 g/dL in adult men,
- below 11.0 g/dL in the first and third trimesters of pregnancy, and
- below 10.5 g/dL in the second trimester.

The tool also describes mild, moderate and severe ranges. Iron deficiency is a common cause, but heavy periods, low vitamin B12 or folate, infections, long-term illness and inherited conditions can also cause anaemia, so a clinician should look for the reason. A severe result, or any anaemia with chest pain, fainting or breathlessness at rest, needs urgent care. In pregnancy, do not start high-dose iron without advice.

## PCV or haematocrit

PCV, also called haematocrit, is the percentage of your blood that is made up of red cells. Typical adult ranges are about 36 to 46% for women and 41 to 53% for men, though labs differ. It usually moves with haemoglobin. A low value often goes with anaemia. A high value can come from dehydration, smoking, living at altitude or other conditions. In pregnancy, PCV normally falls a little as blood volume rises, so the tool explains that the ordinary adult range does not apply.

## Fasting blood glucose

Fasting means no food or caloric drink for at least 8 hours before the sample. The ADA fasting criteria are:

- **Below 100 mg/dL (5.6 mmol/L):** normal.
- **100 to 125 mg/dL (5.6 to 6.9 mmol/L):** impaired fasting glucose, sometimes called prediabetes.
- **126 mg/dL (7.0 mmol/L) or above:** in the diabetes range, usually confirmed with a repeat test.

The tool also marks a low result, below 70 mg/dL (3.9 mmol/L), and a very high result, from 300 mg/dL, which needs same-day medical advice. Random readings use different cut-offs, so the tool applies only to fasting samples.

## HbA1c

HbA1c shows your average blood sugar over about the last three months. It is reported as a percentage or in mmol/mol. Below 5.7% (39 mmol/mol) is normal, 5.7% to 6.4% is the prediabetes range, and 6.5% (48 mmol/mol) or above is in the diabetes range. Some conditions can make HbA1c less accurate, including anaemia, recent blood loss or transfusion, pregnancy and sickle cell trait, so a clinician may use another test in those cases.

## Units and conversions

Labs around the world report results in different units, and this causes real confusion. The tool converts between the common pairs:

- haemoglobin: g/dL and g/L (multiply g/dL by 10 to get g/L),
- PCV: % and L/L (a PCV of 40% is 0.40 L/L),
- glucose: mg/dL and mmol/L (divide mg/dL by about 18 to get mmol/L), and
- HbA1c: % and mmol/mol.

If you get a result that looks impossible, such as a haemoglobin of 120, check the unit first. The tool will warn you when a number is outside a possible range.

## A worked example

Suppose a non-pregnant woman has a haemoglobin of 10.4 g/dL. The WHO threshold for her group is 12.0 g/dL, so she is in the anaemia range. At 10.4 it falls in the moderate band. The tool explains that anaemia has several causes, recommends seeing a clinician to find the cause and discuss treatment, and shows that 10.4 g/dL equals 104 g/L. Another example is a fasting glucose of 5.9 mmol/L. That equals about 106 mg/dL, in the impaired fasting glucose range, so the tool explains that it is above normal but below the diabetes range and suggests discussing risk factors and repeat testing.

## Common mistakes and myths

- **Panicking over one number slightly outside the range.** Retesting and your symptoms usually decide the next step.
- **Taking comfort from a number inside the range when you feel unwell.** Tell your clinician your symptoms.
- **Comparing numbers in different units.** Check the unit first.
- **Using a random glucose as a fasting one.** The cut-offs differ.
- **Starting iron or supplements without finding the cause.** Too much iron can be harmful.
- **Ignoring the range on your own report.** Labs differ.

## Questions to ask your clinician

A few questions can turn a confusing report into a clear plan.

- Is this result outside the range because of a real change, or could it be a normal variation for me?
- Should the test be repeated, and when?
- Which other tests would help find the cause, such as iron studies, vitamin B12, folate or a fasting repeat?
- Could my medicines, recent illness, pregnancy, diet or hydration have affected the result?
- Are there changes in food, activity or sleep that could help?
- What symptoms mean I should come back sooner?

Bring the full report, not just the single number, and write down when and how the sample was taken, for example whether you had eaten.

## What to do with a result

Bring your report to your clinician, along with a list of symptoms and medicines. A single out-of-range value is a reason to talk, not a diagnosis. Repeat testing, other blood tests and your history usually decide what happens next. Seek urgent care for severe breathlessness, chest pain, fainting, a very low glucose with confusion, or very high blood sugar with vomiting, drowsiness or confusion.

## Limits of this tool

This tool uses common reference ranges and international criteria. It covers only four results, it uses adult thresholds, and it does not replace a clinician's interpretation. Children, older adults and people with long-term conditions often have different ranges.

## Your privacy

The numbers you enter stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
