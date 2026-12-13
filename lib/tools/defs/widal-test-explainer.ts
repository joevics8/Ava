import type { Tool } from '../types';

export const tool: Tool = {
  id: 'widal-test-explainer',
  category: 'labs',
  related: ['lab-reference-ranges', 'sti-hiv-window-period', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'widal-test-result-explained',
      title: 'Widal Test Result Explained: O and H Titres',
      h1: 'Widal Test Result Explained',
      description: 'Enter your Widal O and H titres to see what the numbers can and cannot tell you about typhoid fever, with clear warning signs and next steps.',
      intro: 'Pick the O and H titres from your Widal report. You will see a plain-language reading, why the test is hard to interpret, and when to seek care.',
      faqs: [
        { q: 'What does a positive Widal test mean?', a: 'It means your blood has antibodies that react with typhoid germs. This can happen with a current typhoid infection, but also after past infection, vaccination or other illnesses, so a single result cannot confirm typhoid.' },
        { q: 'What titre is considered significant?', a: 'Many laboratories treat 1:160 or higher as suggestive, but the right cut-off varies by region and population. A rise in titres between two tests a week or so apart is more meaningful than one result.' },
        { q: 'What is the best test for typhoid?', a: 'A blood culture, ideally taken before antibiotics, is the more reliable test. Your clinician may also use other tests along with your symptoms.' },
        { q: 'Can I treat typhoid at home with antibiotics?', a: 'No. Taking antibiotics without a diagnosis can hide the infection, make cultures negative and cause resistance. See a clinician who can decide what you need.' },
      ],
      cta: 'Ava can help you prepare questions for your doctor and explain your results in plain language.',
      article: `## What is the Widal test?

The Widal test is a blood test that looks for antibodies against Salmonella Typhi, the bacteria that cause typhoid fever. Antibodies are proteins your immune system makes when it meets a germ. In the test, the laboratory mixes your blood serum with typhoid antigens and dilutes it step by step to see how far it can be diluted before the reaction fades. The last dilution that still reacts is reported as a titre, written as a ratio such as 1:80, 1:160 or 1:320. A bigger second number means more antibodies were present.

The report usually lists two sets of results. The **O titre** looks at antibodies to the body (somatic) antigen of the bacteria. The **H titre** looks at antibodies to the flagellar antigen, the tail-like part. Some reports also list A and B antigens for paratyphoid. This tool focuses on the O and H titres, which are the ones most people are given.

## Why it is hard to interpret

The Widal test has been used for more than a century and it is still common in many places, but it has real limits.

- **Old infection or vaccination.** Antibodies can stay in the blood for months or years after typhoid or a typhoid vaccine.
- **Background levels.** In areas where typhoid or related germs are common, many healthy people have titres that look raised.
- **Cross-reactions.** Some other infections can make the test react.
- **Early illness.** Antibodies usually take about a week to rise, so the test can be negative or low in the first days of a fever.
- **Differences between labs.** Cut-offs vary by laboratory, region and population.

Because of these limits, a single result almost never settles the question. A clear rise between two tests taken several days apart is more meaningful than one number.

## How the calculator works

You choose your O titre and your H titre from the usual steps, from 1:20 up to 1:640, and you can add how many days you have had a fever. The tool does not diagnose. It sorts the result into one of three plain bands and explains what that band usually means:

- **Raised:** an O titre of 1:160 or higher. Many labs treat this as suggestive of typhoid exposure. It does not confirm typhoid.
- **Borderline:** an O titre of 1:80, or an H titre of 1:160 or higher with a lower O titre. A raised H titre alone often reflects an old infection or a vaccine, and an O titre of 1:80 can be a low background level or an early rise.
- **Low:** both titres below those levels. Recent typhoid is less likely, though not ruled out.

If you enter that your fever has lasted under a week, the tool adds a reminder that the test can still be negative early on and that a repeat test 5 to 7 days later is more useful. If you enter a fever of more than 3 days, it reminds you to see a clinician. It also reminds you that blood culture taken before antibiotics is the more reliable test.

## A worked example

Suppose your report shows an O titre of 1:160 and an H titre of 1:80, and you have had a fever for four days. The O titre is at the level many labs treat as raised, so the band is raised. The tool explains that this is suggestive but not conclusive, notes that the fever has lasted more than 3 days and recommends a clinician review. A doctor might take a blood culture and compare the Widal result with your symptoms and where you live.

In a second example, the O titre is 1:40 and the H titre is 1:160, with no fever. The H titre is raised on its own, which often reflects an old infection or a vaccination, and the O titre is low. The tool shows a borderline band and explains that this combination is hard to read and often not a sign of current illness.

## What is a titre in the Widal test?

A titre is the highest dilution of your blood serum at which the test still shows clumping, called agglutination. A result of 1:80 means the serum still reacted after being diluted 80 times. A higher second number means more antibodies, so 1:320 is a stronger reaction than 1:80.

There is no single significant titre. Many laboratories treat an O titre of 1:160 or higher as worth attention, but the cut-off depends on the lab and on how common typhoid is where you live. People in areas with a lot of typhoid often carry some antibodies already, which is why a single result can mislead. Rising titres on two samples taken days apart are more convincing.

You may also see the phrase O positive. In this test, O means the O antigen of the Salmonella bacteria, not your blood group.

## How doctors confirm typhoid

Blood culture, taken before antibiotics are started, is the more reliable test, because it finds the bacteria themselves. Stool, urine or bone marrow cultures and some newer rapid tests may also be used. A clinician combines these with your symptoms, how long you have had fever, any travel or exposure and the results of other blood tests. Typhoid usually causes a fever that rises slowly over days, with headache, tiredness, belly discomfort, constipation or diarrhoea, but symptoms vary and several other illnesses, including malaria, can look similar.

## Common mistakes and myths

- **Treating a positive Widal as proof.** It is a clue, not a diagnosis.
- **Treating a negative Widal as proof of no typhoid.** Early illness can still show a negative or low result.
- **Starting antibiotics at home.** This can hide the infection, make cultures negative and add to antibiotic resistance.
- **Comparing results from different laboratories.** Methods and cut-offs differ.
- **Ignoring symptoms because the test looks low.** Seek care if you are unwell.
- **Assuming the H titre alone shows current illness.** It often reflects a past infection or vaccine.

## Questions to ask your clinician

A short list can make the appointment more useful.

- Which tests do you recommend for me, and should a blood culture be done before any treatment?
- Does my Widal result fit my symptoms, and would a repeat test in about a week help?
- Could something else, such as malaria, be causing the fever?
- What warning signs mean I should come back or go to the emergency department?
- How can I protect the rest of my household while someone is ill?
- Do I need a typhoid vaccine in the future, and how long does it protect?

Bring your lab report, the date your fever began, a list of any medicines you have taken and notes about recent travel or unsafe food or water. If you took antibiotics before the blood was drawn, say so, because this can affect culture results.

## Warning signs

Seek medical care promptly for fever lasting more than 3 days, severe belly pain, repeated vomiting or dehydration, confusion, blood in the stool, black stools or extreme weakness. Typhoid can cause serious complications if untreated, and early treatment is effective. Children, older adults, pregnant women and people with other health conditions should be seen early.

## What you can do while you wait for care

Drink plenty of safe fluids, rest, and take fever medicine only as directed on the label or by a clinician. Wash your hands often with soap and clean water, especially before preparing food, and avoid preparing food for others while you are ill. Drink safe water and eat food that has been well cooked. Do not share eating utensils.

## Limits of this tool

This tool explains how to read a Widal result in general terms. It does not diagnose typhoid and does not replace a clinician. The cut-offs it uses are common ones, but your own laboratory's reference ranges and your doctor's judgement take priority.

## Your privacy

The numbers you choose stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
