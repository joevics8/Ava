import type { Tool } from '../types';

export const tool: Tool = {
  id: 'sti-hiv-window-period',
  category: 'sexual-health',
  related: ['emergency-contraception-window', 'pregnancy-test-timing', 'missed-pill-calculator'],
  text: {
    en: {
      slug: 'sti-and-hiv-window-period-calculator',
      title: 'STI and HIV Window Period Calculator',
      h1: 'STI and HIV Window Period Calculator',
      description: 'Enter the date of a possible exposure to see when an HIV, chlamydia, gonorrhoea or syphilis test is reliable and when to retest. Private, no judgement.',
      intro: 'Choose the infection, the type of test and the date of the exposure. You will see when a result can be trusted and when to retest.',
      faqs: [
        { q: 'What is a window period?', a: 'It is the time between an exposure and the point when a test can reliably detect an infection. Testing inside this window can give a false negative.' },
        { q: 'How long should I wait to test for HIV?', a: 'It depends on the test. A lab antigen/antibody test can detect HIV from about 18 days and is conclusive by 45 days. Rapid and self-tests can take up to 90 days to be conclusive.' },
        { q: 'What is post-exposure prophylaxis (PEP)?', a: 'It is a short course of medicine that can prevent HIV after a possible exposure. It must be started within 72 hours, so seek care straight away if this applies to you.' },
        { q: 'Should I test earlier if I have symptoms?', a: 'Yes. If you have symptoms, get tested regardless of the dates, and repeat the test later if it is negative inside the window.' },
      ],
      cta: 'Ava can answer your health questions privately, without judgement.',
      article: `## What is a window period?

After a germ enters your body, it takes time before a test can detect it. Some tests look for the germ itself. Others look for proteins from the germ, or for antibodies, the proteins your immune system makes in response. The time between an exposure and the point when a test gives a reliable answer is called the window period. A negative result inside that window may be wrong, which is why the date of the exposure matters as much as the test you choose.

This tool takes the date of a possible exposure, the infection you are concerned about and, for HIV, the type of test, and shows the date from which a test can detect the infection and the date from which a negative result is conclusive. It also tells you where today falls: too early to test, testable, or past the conclusive date.

## Typical windows used by the calculator

The figures follow commonly published guidance, such as that from the CDC and the NHS.

- **HIV, NAT (RNA) blood test:** can detect HIV from about 10 days, and is conclusive by about 33 days.
- **HIV, lab antigen/antibody blood test:** can detect HIV from about 18 days, and is conclusive by about 45 days.
- **HIV, rapid antigen/antibody finger-prick test:** from about 18 days, with a conclusive result by about 90 days.
- **HIV, antibody-only home self-test:** from about 23 days, conclusive by about 90 days.
- **Chlamydia and gonorrhoea, swab or urine test:** reliable from about 14 days after exposure.
- **Syphilis, blood test:** can take up to about 3 months (90 days) to become conclusive.

The tool uses these numbers for the date maths. Your clinic may use slightly different time frames depending on its test, so follow its advice if it differs.

## How the calculator works

For the test and infection you choose, the tool adds the earliest and conclusive numbers of days to your exposure date. If today is before the earliest date, it says it is too early. If today is between the two dates, it says a test can pick up an infection, but a negative result should be repeated. If today is on or after the conclusive date, it says a negative test is conclusive for that exposure. For syphilis there is no firm earliest date, so the tool shows only the conclusive date.

For HIV, the tool also checks whether the exposure was within about 3 days, and if so it flags that post-exposure prophylaxis, often called PEP, may still work and that you should seek urgent care.

## A worked example

Suppose you had condomless sex 20 days ago and you are worried about HIV. You plan to use a lab antigen/antibody blood test. The tool shows that the earliest reliable date was day 18 and the conclusive date is day 45. Today is day 20, so a test is possible and a positive would be real, but a negative result would not be final. The tool suggests repeating the test on or after day 45. If the test were an antibody-only home kit instead, day 20 would still be too early, because the earliest date for that test is day 23.

## HIV: act within 72 hours

If you think you may have been exposed to HIV in the last 72 hours, go to an emergency department or a sexual health clinic straight away and ask about PEP. It is a short course of medicine that can prevent HIV from taking hold, and it works best the sooner it is started. Do not wait for a test result before asking. Many places also offer PEP through pharmacies or helplines, so ask a local health service where to go.

## Choosing a test and where to go

If you can choose, a lab antigen/antibody blood test is a good option for HIV, because it detects infection earlier and reaches a conclusive result sooner than most rapid and home tests. A NAT test is the earliest, but it is usually used only in particular situations, such as after a high-risk exposure, and a clinician decides when it is needed. Rapid tests and home self-tests are convenient and private, and they are very useful as long as you wait until the conclusive date before treating a negative result as final.

You can usually get tested at a sexual health clinic, a family planning clinic, a general practice, a community health centre, a hospital, or a pharmacy that offers tests. Many services are free or low-cost and confidential. Staff are used to these questions and will not judge you. If you are not sure where to go, phone a local health line and ask where to be tested.

Bring the date of the exposure and, if you can, the type of exposure, such as vaginal, anal or oral sex or a needle injury. This helps the clinician choose which tests and which time frames fit your situation.

## What a result can and cannot tell you

A positive test needs to be confirmed by a clinic, and then treatment can start. A negative test taken after the conclusive date, with no new exposures since, is a reliable result. A negative test taken earlier cannot rule out infection. If you have had other exposures since the first one, count from the most recent. If you have symptoms, test whatever the dates say, and tell the clinician what you are experiencing.

Some infections often cause no symptoms. Chlamydia and gonorrhoea in particular can be silent, so absence of symptoms is not a reason to skip testing.

## Other infections

Hepatitis B and C, herpes, HPV, trichomoniasis and mycoplasma genitalium have different tests and different windows, and some are not part of routine screens. Ask a clinic which tests suit your situation. Vaccines against hepatitis B and HPV are available in many places and are worth asking about.

## Protecting yourself and others while you wait

Until you have a conclusive result, use condoms or avoid sex, and consider telling recent partners if you test positive so they can get tested too. Many clinics can help with partner notification without sharing your name. Treatment is available for most sexually transmitted infections, many of which are cured with a short course of antibiotics, and HIV is now a manageable long-term condition when treated.

## Common mistakes and myths

- **Testing the day after an exposure.** It is far too early for any test.
- **Treating one negative as the final answer.** A negative inside the window should be repeated.
- **Skipping testing because you feel fine.** Many infections cause no symptoms.
- **Waiting for test results before seeking PEP.** PEP is time-critical.
- **Believing home tests are always as early as lab tests.** Antibody-only tests have longer windows.
- **Ignoring new exposures.** The clock restarts from your latest exposure.

## When to seek care

Seek care urgently if you may have been exposed to HIV in the last 72 hours, or have been sexually assaulted. Also see a clinician promptly if you have unusual discharge, pain when passing urine, sores, a rash, lower belly pain, pain during sex or swollen glands. If you are pregnant, tell your clinician about any exposure, because some infections can affect the baby.

## Limits of this tool

This tool lists typical windows only. It cannot tell you whether you are infected, and it does not replace testing or advice from a clinician. Follow the guidance of the service that ordered your test.

## Your privacy

Your dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
