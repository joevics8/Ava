import type { Tool } from '../types';

export const tool: Tool = {
  id: 'blood-group-rh-pregnancy',
  category: 'pregnancy',
  related: ['genotype-compatibility', 'pregnancy-weeks-to-months', 'due-date-calculator'],
  text: {
    en: {
      slug: 'blood-group-compatibility-pregnancy',
      title: 'Baby Blood Group Calculator: ABO and Rh Factor',
      h1: 'Baby Blood Group and Rh Compatibility Calculator',
      description: 'Choose both parents’ blood group and Rh factor to see which blood groups a baby could have, and whether Rh incompatibility matters in pregnancy.',
      intro: 'Pick the mother’s and father’s ABO group and Rh factor. You will see which baby blood groups are possible and whether an Rh-negative mother needs extra care.',
      faqs: [
        { q: 'What blood group will my baby have?', a: 'A baby gets one ABO gene from each parent, so the group depends on the genes behind your blood groups. This calculator shows every group that is possible rather than a single answer.' },
        { q: 'What does Rh negative mean in pregnancy?', a: 'It means your red blood cells do not carry the Rh protein. If your baby is Rh positive, your body can form antibodies after exposure to the baby’s blood. Anti-D injections given by your maternity team prevent this.' },
        { q: 'Is Rh incompatibility a problem in a first pregnancy?', a: 'Usually not. Antibodies normally form during or after birth, so the risk is mainly for later pregnancies. Preventive treatment is offered in the first pregnancy to protect the next.' },
        { q: 'Can two parents with blood group A have a group O baby?', a: 'Yes, if both carry a hidden O gene. A group A parent can be AA or AO. If both are AO, there is a 1 in 4 chance of a group O baby.' },
      ],
      cta: 'Ava can explain your antenatal tests in plain language and keep your dates in one place.',
      article: `## Blood groups in one minute

Everyone has two labels on their red blood cells. The first is the **ABO group**, which can be A, B, AB or O. The second is the **Rh factor**, which is either positive or negative. Together they give names such as A positive or O negative. Both are inherited from your parents, one set of genes from each.

The ABO group depends on three possible versions of a gene: A, B and O. Each person has two copies. A and B are dominant over O, so a person with group A may carry the genes A and A, or A and O. A person with group B may carry B and B, or B and O. Group AB carries A and B. Group O carries two O genes. The important point is that a blood group does not show the hidden genes behind it. That is why two group A parents can have a group O child, if both carry a hidden O gene.

The Rh factor works in a similar way. Rh positive is dominant, so an Rh positive person may carry two positive genes or one positive and one negative gene. An Rh negative person carries two negative genes.

## How the calculator works

You choose the ABO group and Rh factor of the mother and of the father. Since the blood group on its own does not reveal which genes each parent carries, the tool works through every combination that could be passed on, and then lists every blood group the baby could have. It does not give exact percentages. A percentage would need to know whether, for example, a group A parent is AA or AO, and a blood group result cannot show that.

The tool gives you three outputs:

1. The ABO groups that are possible for the baby.
2. The Rh types that are possible for the baby. Two Rh negative parents can only have an Rh negative child. If either parent is Rh positive, the baby could be positive or negative.
3. A plain note about Rh and pregnancy, and a second note if the mother is group O and the baby could be group A, B or AB.

## A worked example

Suppose the mother is group A and the father is group B. The mother may carry A and A, or A and O. The father may carry B and B, or B and O. Taking every combination, the baby could be group A (if the baby gets A and O), group B (B and O), group AB (A and B) or group O (O and O). All four groups are possible, which surprises many couples who expect a baby to match one parent.

Now suppose both parents are group O. Each can only pass on an O gene, so every child is group O. And if both parents are Rh negative, every child is Rh negative.

## Rh factor and pregnancy

Rh is a protein on the surface of red blood cells. Most people in many populations are Rh positive, though the share varies around the world. A concern arises only when the mother is Rh negative and the baby could be Rh positive, which is possible when the father is Rh positive or carries a positive gene.

During pregnancy, and especially around delivery, a small amount of the baby's blood can mix with the mother's. If the baby is Rh positive and the mother is Rh negative, her immune system may make antibodies against Rh positive cells. These antibodies usually do not cause problems in a first pregnancy, because they form late. They can cross the placenta in a later pregnancy and attack the red blood cells of a later Rh positive baby, causing anaemia and jaundice that can be serious.

This is largely preventable. Maternity teams give an injection called anti-D immunoglobulin at set points during pregnancy and after birth when the baby is Rh positive, and after events that can mix blood, such as bleeding, a fall or an abdominal injury, a procedure or a miscarriage. Ask your midwife or doctor when your injections are due. If you are Rh negative, tell your care team promptly about any bleeding or injury during pregnancy.

## Group O mothers and newborn jaundice

If the mother is group O and the baby is group A, B or AB, there is a small increase in the chance of mild newborn jaundice, because the mother's antibodies can cross to the baby. It is common and usually mild, and your baby's team will check for it and treat it if needed. This is the second note the tool may show.

## Finding out your own blood group

If you do not know your blood group, there are several easy ways to find out. Check your antenatal or hospital records, a blood donor card, a previous surgery record or an old pregnancy booklet. If none of these exist, a simple blood test at a clinic or laboratory will tell you. Many clinics offer it at low cost, and some blood donation services will tell you your group after your first donation. Knowing your group, and especially your Rh factor, before you become pregnant means there are no surprises at your first antenatal visit.

## What changes the result

The result depends only on the groups you choose, so accuracy depends on knowing them. Many people think they know their group but have never had it tested, or they remember it from a card that was wrong. A result from a laboratory blood test is the only reliable source. Rare blood group systems other than ABO and Rh are not covered, and neither are very rare variants within ABO or Rh.

## Common mistakes and myths

- **Expecting the baby to match one parent.** All combinations that the genes allow are possible.
- **Thinking two group A parents cannot have a group O baby.** They can, if both carry a hidden O gene.
- **Believing Rh negative is a disease.** It is a normal variation, but it needs care in pregnancy.
- **Thinking Rh problems affect a first pregnancy.** They mainly affect later pregnancies, and the injection protects them.
- **Using blood group to determine paternity.** The groups can only rule some pairings out and cannot prove who a father is.
- **Skipping the injection because you feel well.** Anti-D works only if given at the right time.

## When to talk to a clinician

Your blood group and Rh factor are normally checked at your first antenatal visit. If you do not know your group, ask your clinic to test it early in pregnancy. Speak to your midwife or doctor if you are Rh negative and have bleeding, a fall, abdominal pain or an injury. Seek urgent care for any heavy bleeding in pregnancy, whatever your blood group. Parents who are planning a baby can also ask for a blood group check at a clinic.

## Limits of this tool

This tool helps you understand inheritance. It is not for planning your care. It does not replace a laboratory blood test, and it does not cover rare blood groups. Your maternity team decides which tests and injections you need.

## Your privacy

The groups you choose stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
