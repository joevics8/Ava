import type { Tool } from '../types';

export const tool: Tool = {
  id: 'genotype-compatibility',
  category: 'pregnancy',
  related: ['blood-group-rh-pregnancy', 'due-date-calculator', 'pregnancy-weeks-to-months'],
  text: {
    en: {
      slug: 'genotype-compatibility-calculator',
      title: 'Genotype Compatibility Calculator: AA, AS, SS, AC',
      h1: 'Genotype Compatibility Calculator',
      description: 'Pick two genotypes (AA, AS, AC, SS, SC, CC) to see the chance a child has sickle cell disease or is a carrier. Free, private and easy to read.',
      intro: 'Choose the genotype of each partner. You will see the chance of each genotype in a child, including sickle cell disease, for every pregnancy.',
      faqs: [
        { q: 'What does it mean if both partners are AS?', a: 'Each pregnancy has a 25% chance of a child with sickle cell disease (SS), a 50% chance of a carrier (AS) and a 25% chance of a child with no sickle gene (AA). The chances are the same every time.' },
        { q: 'Can an AA and AS couple have a child with sickle cell disease?', a: 'No. A child can only have sickle cell disease if both parents pass on a sickle gene. With one AA parent, children are AA or AS, never SS.' },
        { q: 'Is AS the same as having sickle cell disease?', a: 'No. AS is sickle cell trait. Most people with the trait are healthy, but they can pass the gene to their children.' },
        { q: 'How do I find out my genotype?', a: 'A simple blood test called haemoglobin electrophoresis (or HPLC) shows your genotype. Ask a clinic or laboratory. A normal blood count alone does not tell you.' },
      ],
      cta: 'Questions about genetics, pregnancy or testing? Ava can explain it in plain language.',
      article: `## What is a haemoglobin genotype?

Your haemoglobin genotype is the pair of haemoglobin genes you inherited, one from your mother and one from your father. Haemoglobin is the protein inside red blood cells that carries oxygen around the body. Most people have the normal version, called **A**. Some people carry a variant called **S** (sickle) or **C**. Because everyone has two copies, a genotype is written as two letters.

- **AA** means two normal genes. You do not carry a sickle or C gene.
- **AS** means one normal gene and one sickle gene. This is called sickle cell trait. Most people with the trait are well and have no symptoms in daily life.
- **AC** means one normal gene and one C gene. This is HbC trait, and it is usually harmless.
- **SS** means two sickle genes. This is sickle cell disease, sometimes called sickle cell anaemia.
- **SC** means one sickle gene and one C gene. This is also a form of sickle cell disease, and it is often milder than SS, although it can still cause serious problems.
- **CC** means two C genes. This is HbC disease, which is usually mild.

These variants are common in many parts of West and Central Africa, the Middle East, India, the Caribbean and among people of African descent worldwide. That is why many couples are advised to know their genotype before they plan a family.

## How the calculator works

The calculator uses a simple rule of inheritance. Each parent passes one of their two genes to a child, and each of the two genes is equally likely to be the one passed on. That gives four possible combinations for every pregnancy, and each combination has a 25% chance.

You choose the genotype of each parent. The tool then lists the four combinations, groups identical ones together and adds up the chances. It reports the chance that a child has no sickle gene, is a carrier, has sickle cell disease (SS or SC) or has HbC disease (CC). It also shows a plain overall level: no risk of disease, carrier children possible, or a chance of a child with disease.

An important point is that the chances apply to each pregnancy separately. The gene a child receives is like a fresh coin toss each time. If a couple already has a child with sickle cell disease, the chance for the next child is not lower or higher. If a couple has three healthy children, the chance for the fourth is still the same.

## A worked example

Take two parents who are both AS. Each can pass on A or S. The four combinations are:

- A from the first parent and A from the second gives AA.
- A from the first parent and S from the second gives AS.
- S from the first parent and A from the second gives AS.
- S from the first parent and S from the second gives SS.

Two of the four combinations are AS, so the chances in each pregnancy are 25% AA, 50% AS and 25% SS. This means a 1 in 4 chance of a child with sickle cell disease, a 1 in 2 chance of a child who carries the trait, and a 1 in 4 chance of a child with no sickle gene at all. Both parents are healthy, yet together they can have a child with the disease. This is the most common reason couples use a tool like this.

## Common pairings and what they mean

- **AA and AA, AA and AS, AA and AC:** no child can have sickle cell disease. With an AS or AC parent, some children may be carriers.
- **AS and AS:** a 25% chance of SS in each pregnancy.
- **AS and AC:** a 25% chance of SC in each pregnancy, plus a 25% chance each of AA, AS and AC.
- **AC and AC:** a 25% chance of CC, which is usually mild, and a 50% chance of AC.
- **SS and AA:** every child is AS. No child has the disease, but all are carriers.
- **SS and AS:** a 50% chance of SS and a 50% chance of AS in each pregnancy.
- **SS and SS:** every child has SS.
- **SC and AS:** a chance of SS, SC, AS and AC. This pairing has a higher chance of a child with disease.

## What changes the result

The only inputs are the two genotypes, so the quality of those inputs decides everything. A wrong genotype gives a wrong answer. Some people were told a genotype long ago from a card, a rumour in the family or a test that only looked at the blood count. Tests that show a normal blood count cannot separate AA from AS. The most reliable way to know is a haemoglobin test, such as electrophoresis or HPLC, done in a laboratory and reported on paper.

## Common mistakes and myths

- **Thinking AS means you are sick.** AS is a trait, not a disease. Most people with AS never know unless they are tested.
- **Thinking a healthy couple cannot have an affected child.** Two healthy carriers can.
- **Believing the chances change after each child.** They do not. Each pregnancy has the same chance.
- **Thinking one AA partner is not enough protection.** One AA partner does mean no child can have sickle cell disease, though children can still be carriers.
- **Assuming a genotype from your blood group.** Blood group and genotype are not related.
- **Relying on a rumour about your parents.** Your own test result is the only dependable source.

## Which genotypes are compatible?

People often ask which genotype pairs are compatible. The simplest way to see it is by what each partner can pass on:

- AA with AA means no child will have the trait or the disease.
- AA with AS means no child will have the disease, though about half may carry the trait.
- AA with SS means every child will have the trait, AS, but none will have the disease.
- AS with AS means each pregnancy has a 25 percent chance of SS, 50 percent of AS and 25 percent of AA.
- AS with SS means each pregnancy has a 50 percent chance of SS.
- SS with SS means every child will have SS.

Compatible is a social word and not a medical verdict. Many couples with AS and AS have healthy families, and genetic counselling helps them understand testing and options.

## What can couples do with the result?

Knowing your genotype before pregnancy gives you time and choices. A doctor or genetic counsellor can explain what the numbers mean for your family, discuss testing during pregnancy where it is available, and help you plan care. Some couples decide to go ahead with a pregnancy and prepare for specialist care. Others look at options such as prenatal testing or assisted reproduction with testing of embryos where it is available. These are personal decisions, and a counsellor can support you without pressure.

Many people with sickle cell disease now live long lives with regular care, folic acid where advised, vaccinations, prompt treatment of infections and medicines that reduce complications. Care and treatment keep improving, but the disease can still cause pain crises and other serious problems, so the choice to plan ahead is a real one.

## When to speak to a clinician

Speak to a doctor or counsellor if you do not know your genotype, if either of you has a family history of sickle cell disease, if you are planning a pregnancy or are already pregnant, or if a child has symptoms such as repeated pain crises, unusual tiredness, yellow eyes or frequent infections. Also seek care if you or a partner with the trait have unexplained severe symptoms at high altitude or during intense exercise in hot conditions.

## Limits of this tool

The tool covers the A, S and C genes only. Other inherited conditions, such as beta thalassaemia, can combine with these genes and change the outcome, and they are not included. It also does not replace counselling, and it does not predict how severe a condition will be in any one person. Your genotype should always come from a laboratory test.

## Your privacy

The genotypes you choose stay on your device while you use the page. They are not saved or sent anywhere.`,
    },
  },
};
