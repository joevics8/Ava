import type { Tool } from '../types';

export const tool: Tool = {
  id: 'missed-pill-calculator',
  category: 'contraception',
  related: ['emergency-contraception-window', 'pregnancy-test-timing', 'period-return-timeline'],
  text: {
    en: {
      slug: 'missed-pill-calculator',
      title: 'Missed Pill Calculator: What to Do Next',
      h1: 'Missed Pill Calculator',
      description: 'Missed a pill? Choose your pill type and how many you missed to see what to do, how long to use condoms and whether you need emergency contraception.',
      intro: 'Choose your pill type, how late you are and which week of the pack you are in. You get clear steps based on standard sexual health guidance.',
      faqs: [
        { q: 'What should I do if I miss one combined pill?', a: 'Take it as soon as you remember, even if that means two pills in one day, and carry on as usual. For a single missed pill you are still protected and do not need extra contraception.' },
        { q: 'What if I miss two or more combined pills?', a: 'Take the most recent missed pill now, keep taking the rest, and use condoms or avoid sex until you have taken pills for 7 days in a row. Depending on the week of the pack and whether you had sex, you may need emergency contraception.' },
        { q: 'How late is too late for the progestogen-only pill?', a: 'It depends on the type. A traditional progestogen-only pill has a 3-hour window, desogestrel pills have a 12-hour window and the drospirenone pill has a 24-hour window. If you are later than that, take the missed pill and use condoms.' },
        { q: 'Do I need a pregnancy test after missing pills?', a: 'If you had sex without a condom after missing pills, take a pregnancy test about 3 weeks later, or sooner if your period is late or unusually light.' },
      ],
      cta: 'Ava can answer your contraception questions and remind you to take your pill.',
      article: `## Why missed pills matter

Birth control pills work by keeping hormone levels steady enough to stop ovulation, which is the release of an egg. They also thicken the mucus at the neck of the womb, which makes it harder for sperm to get through. When a pill is missed or taken late, the hormone level can fall and ovulation may be able to restart. How much risk that creates depends on the type of pill, how late you are, how many pills were missed and where you are in the pack.

This tool follows mainstream guidance from bodies such as the FSRH, the NHS and the CDC, and it is deliberately cautious. When in doubt, the advice is to use condoms and ask a pharmacist or clinician. It asks about the type of pill, how late you are and, for the combined pill, where in the pack the missed pills fell. It then gives a clear set of steps, the number of days of backup protection and whether to ask about emergency contraception.

## Which pill do you take?

There are two main kinds.

- **Combined pill.** It contains oestrogen and progestogen. It comes in 21-day packs with a 7-day break, or 28-day packs with 7 inactive pills.
- **Progestogen-only pill.** It contains only progestogen. The time window to take it is narrower and depends on the type: a traditional pill has a 3-hour window, a desogestrel pill has a 12-hour window and a drospirenone pill has a 24-hour window.

Check the leaflet in your pack if you are not sure which you have. The tool uses these windows to decide whether you are still protected.

## Combined pill: what the tool advises

- **Taken late but inside the window, or one pill missed (less than 48 hours late):** take the pill as soon as you remember, even if that means two pills on the same day, and carry on as usual. You are still protected, and you do not need condoms or emergency contraception.
- **Two or more pills missed (48 hours or more):** take the most recent missed pill now, and leave any earlier ones. Carry on with the pack at your usual time, and use condoms or avoid sex until you have taken pills for 7 days in a row.
- **Week 1 of the pack:** if you had sex without a condom in the pill-free break or since, you may need emergency contraception, so ask a pharmacist or clinic the same day.
- **Week 2:** emergency contraception is not usually needed if you took the previous 7 pills correctly.
- **Week 3:** finish the active pills and start the next pack straight away. With a 28-day pack, skip the inactive pills. With a 21-day pack, skip the 7-day break. You may not have a period until the end of the next pack, and light spotting is common.

## Progestogen-only pill: what the tool advises

If you are later than your pill's window, take one missed pill now. If you missed several, take just one. Take the next pill at your usual time, even if that means two on one day. Then use condoms, or avoid sex, for 2 days with the traditional and desogestrel pills, and for 7 days with the drospirenone pill. If you had sex without a condom since the missed pill, you may need emergency contraception.

## A worked example

Suppose you take a combined pill from a 28-day pack, and you realise that you missed the pills on days 9 and 10, in the second week. You have not missed any pills before. The tool says to take the day 10 pill now, take the rest of the pack as normal, and use condoms for 7 days from today. It adds that emergency contraception is not usually needed in week 2 if the previous 7 pills were taken correctly.

Now suppose the missed pills were days 2 and 3, which is week 1, and you had sex without a condom last night. The tool advises you to take the missed pill now, use condoms for 7 days, and ask a pharmacist or clinic today about emergency contraception. It also suggests a pregnancy test about 3 weeks after the sex.

## When emergency contraception may be needed

Emergency contraception can prevent pregnancy after sex without a condom, and it works best when taken as soon as possible. The copper IUD works for up to 5 days and is the most effective option. A tablet can work for up to 3 days for levonorgestrel or up to 5 days for ulipristal, but it is less effective the later it is taken. A pharmacist, sexual health clinic or doctor can advise which is suitable for you. Do not wait for symptoms.

## Vomiting, diarrhoea and other medicines

If you vomit within 3 hours of taking a pill, or have severe diarrhoea for more than 24 hours, count the pill as missed and use the steps above. Some other medicines, including some medicines for seizures, tuberculosis and HIV, and the herbal remedy St John's wort, can reduce how well the pill works. Tell any prescriber or pharmacist that you use the pill, and ask whether you need extra protection.

## Building habits that make missed pills less likely

Most missed pills come from a break in routine, so a few small habits help.

- **Tie the pill to a daily habit,** such as brushing your teeth, and keep the pack where you will see it.
- **Set a phone alarm** at the same time every day, and ask Ava or your phone to remind you.
- **Keep a spare pack or strip** in your bag for travel or nights away from home.
- **Order your next pack early,** so you do not run out. Ask about getting several months at a time.
- **Plan for time zones.** If you travel across time zones, ask a pharmacist how to adjust.
- **Check your timing after illness.** Vomiting and diarrhoea count as missed pills.

If you often forget pills, talk to a clinician about longer-acting options such as the implant, the injection or a coil, which do not depend on a daily routine.

## Common mistakes and myths

- **Doubling up on every missed pill.** Follow the steps for your pill type, since taking extra pills is not always right.
- **Treating the pill-free break as part of a longer break.** Do not lengthen the break.
- **Assuming a light bleed means you are protected.** Bleeding does not prove the pill is working.
- **Ignoring the pill's window.** A progestogen-only pill has a strict window.
- **Skipping condoms after a missed pill.** Backup is needed for the stated number of days.
- **Waiting for a missed period to test.** Test 3 weeks after sex without a condom.

## When to seek help

Ask a pharmacist, clinic or doctor if you are unsure which advice applies, if you have missed pills more than once, if you have vomited, if you are taking other medicines, or if you think you could be pregnant. Seek urgent medical care for severe one-sided belly pain, heavy bleeding, dizziness or fainting, because these can be signs of an ectopic pregnancy. If you are on the pill and have chest pain, a swollen painful leg, sudden breathlessness or a severe headache with vision changes, seek urgent care.

## Limits of this tool

This tool follows general guidance. Your brand, health conditions and other medicines may change what is right for you. It cannot confirm that you are protected or that you are not pregnant. Check the leaflet in your pack and ask a clinician if you are unsure.

## Your privacy

Your answers stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
