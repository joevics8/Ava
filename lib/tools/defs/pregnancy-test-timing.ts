import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-test-timing',
  category: 'pregnancy',
  related: ['ovulation-calculator', 'period-calculator', 'irregular-cycle-predictor'],
  text: {
    en: {
      slug: 'when-to-take-a-pregnancy-test',
      title: 'When to Take a Pregnancy Test: Date Calculator',
      h1: 'When to Take a Pregnancy Test',
      description: 'Enter the date of unprotected sex or your last period to find the earliest day a test can show positive and when a negative result can be trusted.',
      intro: 'Testing too early gives a false negative. Add the date of unprotected sex, or your last period and cycle length, to see when to test.',
      faqs: [
        { q: 'How soon after sex can I take a pregnancy test?', a: 'A very sensitive test may show positive from about 10 days after sex, but a negative then is not reliable. The NHS advises waiting 3 weeks (21 days) after unprotected sex for a trustworthy result.' },
        { q: 'Can I test before my missed period?', a: 'Some tests can pick up pregnancy a few days before the period is due, but they miss many early pregnancies. Testing from the first day of a missed period is more reliable.' },
        { q: 'What if my periods are irregular?', a: 'Use your longest recent cycle length when you calculate your expected period. If a test is negative but your period has not come, retest after 3 to 7 days.' },
        { q: 'Can a pregnancy test be wrong?', a: 'A false negative from testing too early or a diluted sample is common. A false positive is rare but can happen with some medicines, a recent pregnancy loss or certain medical conditions.' },
      ],
      cta: 'Ava can answer your questions about early pregnancy and keep your dates in one place.',
      article: `## How a pregnancy test works

A home pregnancy test looks for hCG, a hormone that your body begins to make once a fertilised egg attaches to the womb lining. This attachment is called implantation, and it usually happens about 6 to 12 days after ovulation, most often around days 8 to 10. Only after that does hCG start to appear in your blood, and then in your urine a little later. The level roughly doubles every couple of days in early pregnancy, which is why a test that is negative on one day can be positive a few days later.

Because the hormone rises only after implantation, the timing of the test matters more than the brand. Testing too early is the most common reason for a false negative. This tool helps you work out the dates so you can test when the result can be trusted.

## What the calculator does

There are two ways to use it. Which you choose depends on the information you have.

**From a date of unprotected sex.** Sperm can survive for up to 5 days, so conception can happen on the day of sex or several days later. The tool counts forward in two steps. About 10 days after sex is the earliest a very sensitive test might show a positive, and a negative before that means nothing. About 21 days after sex, which is 3 weeks, is the date when a negative result can be trusted, following NHS advice.

**From your last period and cycle length.** Ovulation usually happens about 14 days before the next period. The tool works out the expected period date from your last period and the length of your cycle, then counts back to estimate ovulation. About 10 days after ovulation, roughly 4 days before the period is due, a very sensitive test might pick up a pregnancy. From the first day of a missed period, most home tests are reliable.

In both cases the tool also gives a retest window. If the first test is negative but your period has still not arrived, test again 3 to 7 days after the reliable date. It tells you whether today is too early, early but possible, or a day when a negative result can be trusted.

## A worked example

Suppose your last period began on 1 March, your cycle is usually 28 days and today is 20 March. The expected period date is 29 March. Ovulation is estimated at 15 March, so the earliest a sensitive test might show a positive is 25 March, and a negative on 20 March means nothing yet. The reliable day is 29 March. If you test on 29 March and get a negative result but no period appears, the retest window is 1 to 5 April.

For the sex-based method, say unprotected sex happened on 10 March. The tool gives 20 March as the earliest possible positive and 31 March as the day a negative becomes trustworthy. A negative on 24 March is encouraging but not final.

## Irregular cycles

If your cycles vary, you may not know when your period is due, and a test taken on the wrong day can mislead you. Use your longest recent cycle length when you work out the expected period so that a normal long cycle is not wrongly called late. Another option is to use the sex-based method, which does not depend on your cycle. The irregular cycle tool on this site can help you see the range of your recent cycles.

## Getting the best result

- Use first-morning urine, which is usually more concentrated.
- Read the instructions on the box, including the waiting time.
- Do not drink large amounts of fluid beforehand, as it can dilute the sample.
- Do not read the result after the time stated on the pack, because an evaporation line can look like a faint positive.
- Check the expiry date.
- If a result is faint, repeat the test in two days rather than guessing.

## Understanding early symptoms

Many people reach for a test because they notice changes in their body. Early pregnancy symptoms can include a missed period, tender or swollen breasts, tiredness, nausea, needing to pass urine more often, a metallic taste, mild cramping and mood changes. None of these proves pregnancy, because the same symptoms can come before a period, with stress or with illness. Equally, some people feel nothing at all in the first weeks.

Mild cramping and a little spotting can occur around the time of implantation, though many people notice neither. If you have light spotting and you wonder whether it is implantation or a period, the implantation quiz on this site can help you describe the pattern.

While you wait, it is sensible to avoid alcohol and smoking, to eat a balanced diet and to check with a pharmacist before taking new medicines if there is a chance you are pregnant. A positive test is the starting point for these steps, and waiting for a reliable test does not harm you.

## What can make a test wrong

A false negative is common when testing too early, with diluted urine, or when you misread the timing. A false positive is rare. It can occur with some fertility medicines that contain hCG, shortly after a pregnancy loss, with certain medical conditions or if you read the result late. If something does not add up, a blood test at a clinic can measure hCG more precisely.

## After a positive result

A positive result is almost always correct. Book an appointment with a midwife or doctor to confirm and start antenatal care. If you take medicines regularly, ask whether they are safe in pregnancy before you stop or change anything. Starting a folic acid supplement is commonly advised in early pregnancy, so ask your clinician about the right type. If the pregnancy was not planned, you can ask a clinician or a sexual health service about all your options without pressure.

## Common mistakes and myths

- **Testing the day after sex.** It is far too early.
- **Taking a negative result before the missed period as final.** Retest if no period comes.
- **Assuming the line must be dark to count.** A faint line can still be positive.
- **Counting from the wrong date.** Use the first day of your last period, not the end.
- **Skipping a retest in an irregular cycle.** Retest after 3 to 7 days.
- **Ignoring symptoms of ectopic pregnancy.** See below.

## When to seek urgent help

Get urgent medical care for severe one-sided pain in the lower belly, heavy bleeding, pain at the tip of the shoulder, dizziness or fainting, especially if you have a positive test or might be pregnant. These can be signs of an ectopic pregnancy. Also seek care if you have a positive test and vomiting that you cannot keep fluids down.

## Limits of this tool

This tool estimates timing from dates. It cannot tell you whether you are pregnant, and it cannot tell when you actually ovulated. If you are unsure about your dates, wait until 21 days after sex or take a test from the first day of a missed period.

## Your privacy

Your dates stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
