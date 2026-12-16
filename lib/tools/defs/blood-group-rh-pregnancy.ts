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
    es: {
      slug: 'calculadora-grupo-sanguineo-bebe-rh-embarazo',
      title: 'Grupo sanguíneo del bebé y Rh en el embarazo',
      h1: 'Calculadora del grupo sanguíneo del bebé y del Rh',
      description: 'Elige el grupo sanguíneo y el Rh de ambos progenitores y verás qué grupos puede tener el bebé y si la incompatibilidad Rh importa en el embarazo.',
      intro: 'Elige el grupo ABO y el factor Rh de la madre y del padre. Verás qué grupos sanguíneos son posibles para el bebé y si una madre Rh negativo necesita cuidados adicionales.',
      faqs: [
        { q: '¿Qué grupo sanguíneo tendrá mi bebé?', a: 'El bebé recibe un gen ABO de cada progenitor, así que el grupo depende de los genes que hay detrás de vuestros grupos. Esta calculadora muestra todos los grupos posibles y no una única respuesta.' },
        { q: '¿Qué significa ser Rh negativo en el embarazo?', a: 'Significa que tus glóbulos rojos no llevan la proteína Rh. Si tu bebé es Rh positivo, tu cuerpo puede formar anticuerpos tras entrar en contacto con su sangre. Las inyecciones de anti-D que pone tu equipo de maternidad ayudan a prevenirlo.' },
        { q: '¿La incompatibilidad Rh es un problema en el primer embarazo?', a: 'Normalmente no. Los anticuerpos suelen formarse durante el parto o después, por lo que el riesgo afecta sobre todo a los embarazos siguientes. El tratamiento preventivo se ofrece ya en el primero para proteger el siguiente.' },
        { q: '¿Dos progenitores de grupo A pueden tener un bebé de grupo O?', a: 'Sí, si los dos llevan un gen O oculto. Un progenitor de grupo A puede ser AA o AO. Si ambos son AO, hay 1 posibilidad entre 4 de que el bebé sea de grupo O.' },
        { q: '¿Hay tipos sanguíneos que no pueden tener hijos juntos?', a: 'No. Ninguna combinación de grupos ABO impide tener hijos. Lo que cambia son los grupos posibles del bebé. Lo que conviene vigilar es que la madre sea Rh negativo y el bebé pueda ser Rh positivo.' },
        { q: '¿Puedo saber el grupo de mi bebé antes de que nazca?', a: 'Esta herramienta solo indica los grupos posibles según los de los progenitores. El grupo real se confirma con un análisis de sangre; pregunta a tu matrona o médico.' },
      ],
      cta: 'Ava puede explicarte tus pruebas prenatales con palabras sencillas y reunir tus fechas en un solo lugar.',
      article: `## Los grupos sanguíneos en un minuto

Todas las personas tienen dos etiquetas en los glóbulos rojos. La primera es el **grupo ABO**, que puede ser A, B, AB u O. La segunda es el **factor Rh**, que es positivo o negativo. Juntos forman nombres como A positivo u O negativo. Ambos se heredan de los progenitores, un conjunto de genes de cada uno.

El grupo ABO depende de tres versiones posibles de un gen: A, B y O. Cada persona tiene dos copias. A y B dominan sobre O, de modo que una persona de grupo A puede tener los genes A y A, o bien A y O. Una persona de grupo B puede tener B y B, o B y O. El grupo AB lleva A y B. El grupo O lleva dos genes O. Lo importante es que el grupo sanguíneo no muestra los genes ocultos que hay detrás. Por eso dos progenitores de grupo A pueden tener un hijo de grupo O si los dos llevan un gen O oculto.

El factor Rh funciona de forma parecida. El Rh positivo es dominante, así que una persona Rh positivo puede tener dos genes positivos o uno positivo y otro negativo. Una persona Rh negativo tiene dos genes negativos.

## Cómo funciona la calculadora

Eliges el grupo ABO y el factor Rh de la madre y del padre. Como el grupo sanguíneo por sí solo no revela qué genes lleva cada progenitor, la herramienta recorre todas las combinaciones que se podrían transmitir y enumera todos los grupos sanguíneos que podría tener el bebé. Si te preguntas qué grupo sanguíneo tendrá mi bebé, la respuesta honesta es una lista de posibilidades. La herramienta no da porcentajes exactos, porque para eso habría que saber, por ejemplo, si un progenitor de grupo A es AA o AO, y un resultado de grupo sanguíneo no lo muestra.

Obtienes tres resultados:

1. Los grupos ABO posibles para el bebé.
2. Los tipos de Rh posibles. Dos progenitores Rh negativo solo pueden tener un hijo Rh negativo. Si alguno de los dos es Rh positivo, el bebé podría ser positivo o negativo.
3. Una nota sencilla sobre el Rh y el embarazo, y una segunda nota si la madre es de grupo O y el bebé podría ser A, B o AB.

## Ejemplos con cuentas

Supón que la madre es de grupo A y el padre de grupo B. La madre puede llevar A y A, o A y O. El padre, B y B, o B y O. Al combinar todas las opciones, el bebé podría ser de grupo A (si recibe A y O), B (B y O), AB (A y B) u O (O y O). Los cuatro grupos son posibles, algo que sorprende a muchas parejas que esperan que el bebé se parezca a uno de los dos.

Otro caso: los dos son de grupo A y los dos llevan un gen O oculto (AO y AO). Cada uno transmite A o O con la misma probabilidad. Hay cuatro combinaciones igual de probables: AA, AO, OA y OO. Tres dan grupo A y una da grupo O, por lo que el riesgo de un bebé de grupo O es de 1 entre 4. Si en cambio uno de ellos es AA, ningún hijo podrá ser O.

Si ambos son de grupo O, cada uno solo puede transmitir un gen O y todos sus hijos serán de grupo O. Y si ambos son Rh negativo, todos sus hijos serán Rh negativo. En cuanto a la pregunta sobre qué tipos sanguíneos no pueden tener hijos juntos, en el sistema ABO no existe ninguna pareja que no pueda tener hijos: lo que cambia es qué grupos son posibles. Lo que sí merece atención es la combinación de madre Rh negativo y bebé Rh positivo.

## El factor Rh y el embarazo

El Rh es una proteína de la superficie de los glóbulos rojos. En muchas poblaciones la mayoría de las personas son Rh positivo, aunque la proporción varía por el mundo. Surge una preocupación solo cuando la madre es Rh negativo y el bebé podría ser Rh positivo, lo que es posible si el padre es Rh positivo o lleva un gen positivo.

Durante el embarazo, y sobre todo en torno al parto, puede pasar una pequeña cantidad de sangre del bebé a la de la madre. Si el bebé es Rh positivo y la madre Rh negativo, el sistema inmunitario de ella puede fabricar anticuerpos contra las células Rh positivo. Estos anticuerpos suelen no causar problemas en un primer embarazo, porque se forman tarde. En un embarazo posterior pueden atravesar la placenta y atacar los glóbulos rojos de un bebé Rh positivo, causando anemia e ictericia que pueden ser graves.

Esto se puede prevenir en gran medida. Los equipos de maternidad ponen una inyección de inmunoglobulina anti-D en momentos fijados durante el embarazo y después del parto si el bebé es Rh positivo, y también tras sucesos que pueden mezclar sangre, como un sangrado, una caída o un golpe en el abdomen, un procedimiento o un aborto espontáneo. Pregunta a tu matrona o médico cuándo te corresponden las inyecciones. Si eres Rh negativo, avisa pronto a tu equipo ante cualquier sangrado o golpe durante el embarazo.

## Madres de grupo O e ictericia del recién nacido

Si la madre es de grupo O y el bebé es de grupo A, B o AB, aumenta un poco la probabilidad de una ictericia leve del recién nacido, porque los anticuerpos de la madre pueden pasar al bebé. Es frecuente y suele ser leve; el equipo que atiende al bebé lo vigilará y lo tratará si hace falta. Es la segunda nota que puede mostrar la herramienta.

## Cómo saber tu grupo sanguíneo

Si no conoces tu grupo sanguíneo, hay varias formas sencillas de averiguarlo. Revisa tu historia clínica de embarazo o del hospital, un carné de donante de sangre, un informe de una cirugía anterior o una cartilla de un embarazo previo. Si no tienes nada de eso, un análisis de sangre sencillo en un centro o laboratorio te lo dirá. Conocer tu grupo, y sobre todo tu Rh, antes de quedarte embarazada evita sorpresas en la primera visita prenatal.

## Errores y mitos frecuentes

- **Esperar que el bebé tenga el grupo de uno de los progenitores.** Son posibles todas las combinaciones que permitan los genes.
- **Creer que dos progenitores de grupo A no pueden tener un bebé de grupo O.** Sí pueden, si ambos llevan un gen O oculto.
- **Pensar que ser Rh negativo es una enfermedad.** Es una variación normal, pero requiere cuidados en el embarazo.
- **Pensar que los problemas de Rh afectan al primer embarazo.** Afectan sobre todo a los siguientes, y la inyección los protege.
- **Usar el grupo sanguíneo para determinar la paternidad.** Los grupos solo pueden descartar algunas combinaciones y no prueban quién es el padre.
- **Saltarse la inyección porque te encuentras bien.** El anti-D solo funciona si se pone en el momento adecuado.

## Cuándo hablar con un profesional

El grupo sanguíneo y el factor Rh se comprueban normalmente en la primera visita prenatal. Si no sabes tu grupo, pide a tu centro que te lo analice al principio del embarazo. Habla con tu matrona o médico si eres Rh negativo y tienes un sangrado, una caída, dolor abdominal o un golpe. Busca atención urgente ante cualquier sangrado abundante durante el embarazo, sea cual sea tu grupo. Si estáis buscando un embarazo, también podéis pedir una comprobación del grupo sanguíneo.

## Límites de esta herramienta

Esta herramienta ayuda a entender la herencia. No sirve para planificar tu atención médica, no sustituye un análisis de sangre de laboratorio y no incluye los grupos sanguíneos raros. Tu equipo de maternidad decide qué pruebas e inyecciones necesitas.

## Tu privacidad

Los grupos que eliges se quedan en tu dispositivo mientras usas la página. No se guardan ni se envían a ningún sitio.`,
    },
  },
};
