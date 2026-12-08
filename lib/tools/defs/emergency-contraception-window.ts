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
  },
};
