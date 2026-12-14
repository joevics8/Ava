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
    es: {
      slug: 'calculadora-de-compatibilidad-de-genotipos',
      title: 'Compatibilidad de Genotipos: AA, AS, SS y AC',
      h1: 'Calculadora de Compatibilidad de Genotipos',
      description: 'Elige el genotipo de cada persona (AA, AS, AC, SS) y mira la probabilidad de anemia falciforme en cada hijo. Gratis, privada y sin registro.',
      intro: 'Elige el genotipo de hemoglobina de cada persona para ver qué genotipos podría tener un hijo y con qué probabilidad. Es información general, no un diagnóstico.',
      faqs: [
        { q: '¿Qué significa que las dos personas sean AS?', a: 'Que cada embarazo tiene un 25 % de probabilidad de anemia falciforme (SS), un 50 % de que el hijo sea portador (AS) y un 25 % de que sea AA. Es la misma probabilidad en cada embarazo.' },
        { q: '¿Puede una pareja AA y AS tener un hijo con anemia falciforme?', a: 'No. La persona AA solo transmite el gen A, así que ningún hijo puede tener SS. Alrededor de la mitad de los hijos serán AS, portadores.' },
        { q: '¿Tener el rasgo AS es lo mismo que tener anemia falciforme?', a: 'No. Quien es AS suele estar sano y no tiene síntomas. La enfermedad aparece cuando se heredan dos genes alterados, por ejemplo SS o SC.' },
        { q: '¿Cómo puedo saber mi genotipo?', a: 'Con un análisis de sangre llamado electroforesis de hemoglobina, que pide un médico. No se deduce del grupo sanguíneo.' },
        { q: '¿Cuáles son los genotipos compatibles?', a: 'Las combinaciones sin probabilidad de enfermedad falciforme son AA con AA, AA con AS y AA con AC. Compatible no es un veredicto médico: muchas parejas AS y AS tienen familias sanas, y un asesor genético puede explicar las opciones.' },
      ],
      cta: 'Ava puede ayudarte a resolver dudas sobre el embarazo y a preparar las preguntas para tu médico.',
      article: `## Qué es el genotipo y por qué importa

El genotipo de la hemoglobina indica qué tipos de hemoglobina lleva una persona. La mayoría tiene el tipo AA y la hemoglobina normal. Algunas personas heredan un gen distinto, el S (falciforme) o el C, de uno de sus progenitores. Quien tiene un solo gen S, es decir, el genotipo AS, es portadora del rasgo drepanocítico y normalmente está sana. Quien hereda dos genes S, o un S y un C, puede tener una enfermedad: anemia falciforme (SS) o enfermedad HbSC.

Esta calculadora de compatibilidad de genotipos muestra, para cada embarazo de una pareja, qué probabilidad hay de que el hijo o la hija tenga cada genotipo. Elige el genotipo de cada persona y pulsa el botón. Es una herramienta informativa, no un diagnóstico.

## Cómo funciona la calculadora

Cada progenitor transmite a su hijo uno de sus dos genes de hemoglobina, al azar. La herramienta combina las posibilidades de ambos y calcula los porcentajes de cada resultado. Por ejemplo, una persona AS puede transmitir el gen A o el gen S, cada uno con un 50 % de probabilidad.

Los porcentajes se aplican a cada embarazo por separado. Que un hijo tenga un genotipo concreto no cambia la probabilidad del siguiente, como al lanzar una moneda.

## Ejemplos prácticos

Si ambas personas son AS, cada embarazo tiene un 25 % de probabilidad de AA, un 50 % de AS y un 25 % de SS. Es decir, uno de cada cuatro embarazos podría dar lugar a un hijo con anemia falciforme.

Si una persona es AA y la otra AS, no hay probabilidad de anemia falciforme. Cada hijo tiene un 50 % de ser AA y un 50 % de ser AS, es decir, portador.

Si una persona es AS y la otra SS, cada embarazo tiene un 50 % de probabilidad de AS y un 50 % de SS.

## Combinaciones frecuentes y qué significan

- AA con AA: ningún hijo tendrá el rasgo ni la enfermedad.
- AA con AS: ningún hijo tendrá la enfermedad, y alrededor de la mitad serán portadores del rasgo.
- AA con SS: todos los hijos serán AS, portadores, y ninguno tendrá la enfermedad.
- AS con AS: en cada embarazo, un 25 % de probabilidad de SS.
- AS con SS: en cada embarazo, un 50 % de probabilidad de SS.
- SS con SS: todos los hijos serán SS.
- AS con AC: en cada embarazo, un 25 % de probabilidad de SC, una forma de enfermedad falciforme.

Cuando hablamos de genotipos compatibles, lo que se quiere decir es que la pareja no tiene probabilidad de tener un hijo con enfermedad falciforme. La palabra compatible no es un veredicto médico, y muchas parejas con AS y AS tienen familias sanas. La calculadora te ayuda a entender el riesgo para tomar decisiones informadas.

## Qué puede cambiar el resultado

La herramienta solo considera los genes A, S y C. Otras condiciones hereditarias, como la betatalasemia, pueden combinarse con estos genes y cambiar el cuadro clínico. Además, el genotipo que conoces debe haberse confirmado con una prueba de laboratorio, normalmente una electroforesis de hemoglobina. Un resultado dado de memoria, o por la familia, puede no ser exacto.

## Cómo saber tu genotipo

La forma de saber tu genotipo es con un análisis de sangre llamado electroforesis de hemoglobina. Lo pide un médico y se hace en un laboratorio. No se deduce del grupo sanguíneo ni de cómo te encuentras. Muchas personas portadoras del rasgo no han tenido nunca síntomas. Si no conoces tu genotipo y estás planeando tener hijos, pregunta en tu centro de salud.

## Errores y mitos frecuentes

- Pensar que el rasgo AS es una enfermedad. Por lo general, las personas AS no tienen síntomas.
- Creer que los genotipos incompatibles impiden tener hijos. No afectan a la fertilidad, solo a la probabilidad de que un hijo tenga la enfermedad.
- Pensar que el grupo sanguíneo y el genotipo son lo mismo. Son pruebas distintas.
- Dar por hecho que, si ya tienes un hijo sano, el siguiente también lo estará. Cada embarazo es independiente.
- Usar la calculadora en lugar de una prueba de laboratorio.

## Qué pueden hacer las parejas con el resultado

Si el resultado muestra un riesgo, hay varias opciones y ninguna es obligatoria. Muchas parejas hablan con un asesor genético para entender el riesgo con calma. Existen pruebas prenatales, como la biopsia de vellosidades coriales o la amniocentesis, que permiten saber si un embarazo concreto está afectado. En algunos países también se ofrece el diagnóstico genético preimplantacional junto con la fecundación in vitro. Algunas parejas deciden seguir adelante con el embarazo con el apoyo de un equipo especializado, y otras buscan otras opciones, como la adopción. Es una decisión personal que corresponde a la pareja.

Si ya tienes un hijo con anemia falciforme, el seguimiento especializado mejora la calidad de vida: vacunas, antibióticos preventivos en los primeros años, buena hidratación y vigilancia médica regular.

## Cuándo hablar con un profesional

Habla con tu médico o con un asesor genético si tu pareja y tú tenéis riesgo de transmitir una enfermedad falciforme, si estáis planeando un embarazo, si no conocéis vuestro genotipo o si hay antecedentes familiares. Busca atención urgente si una persona con anemia falciforme tiene fiebre, dolor intenso, dificultad para respirar o debilidad repentina.

## Límites de esta herramienta

La calculadora trabaja con probabilidades y solo con los genes A, S y C. No sustituye una prueba de laboratorio ni el consejo de un profesional. La información es general y de bienestar, no un diagnóstico.

## Los genotipos AC, SC y CC

Además del gen S existe el gen C, que produce otra hemoglobina variante. Una persona AC es portadora del rasgo de hemoglobina C y normalmente no tiene síntomas. La enfermedad por hemoglobina C (CC) suele ser leve y puede causar un poco de anemia. Una persona SC tiene una forma de enfermedad falciforme, la enfermedad HbSC, que puede ser más leve que la SS pero que también necesita seguimiento médico. Para una pareja formada por AS y AC, el riesgo está en que el hijo reciba un S de un progenitor y un C del otro, y ese resultado tiene un 25 % de probabilidad en cada embarazo.

## Vivir con el rasgo AS

Tener el rasgo AS es muy común en muchas regiones del mundo, en particular en África, el Mediterráneo, Oriente Medio, la India y entre las personas de ascendencia africana en América. Quien lo tiene suele hacer una vida completamente normal. En situaciones extremas, como un esfuerzo físico muy intenso en un calor fuerte o a gran altitud, puede ser conveniente beber mucho y tomarse las cosas con calma. Si tienes dudas sobre tu caso, pregunta a tu médico.

## Cómo hablar del resultado en pareja

Conocer el riesgo no tiene por qué ser una fuente de tensión. Una conversación tranquila, mejor con ayuda de un profesional, sirve para entender qué significa cada resultado y cuáles son las opciones. Tener el rasgo no es culpa de nadie, y ninguna de las dos personas es responsable de lo que transmite.

## Tu privacidad

Los genotipos que eliges se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
