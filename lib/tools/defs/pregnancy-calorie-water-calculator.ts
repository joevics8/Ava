import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-calorie-water-calculator',
  category: 'pregnancy',
  related: ['due-date-calculator', 'pregnancy-weeks-to-months', 'blood-group-rh-pregnancy'],
  text: {
    en: {
      slug: 'pregnancy-calorie-water-calculator',
      title: 'Pregnancy Calories and Water Calculator',
      h1: 'Pregnancy Calorie and Water Calculator',
      description: 'How many extra calories and how much water do you need in pregnancy? Get your trimester, daily fluids, key nutrients, foods to avoid and food ideas.',
      intro: 'Enter your week of pregnancy to see how many extra calories you may need, how much to drink, which nutrients matter and which foods to avoid. It also shows what the extra calories can look like in everyday foods, including staples from many parts of the world.',
      faqs: [
        { q: 'How many extra calories do I need when pregnant?', a: 'None in the first trimester. US guidance adds about 340 calories a day in the second trimester and about 450 in the third. UK advice is lower, around 200 in the last trimester only. These are averages, so treat them as upper limits rather than targets.' },
        { q: 'Am I really eating for two?', a: 'No. The extra energy is about one small snack or a modest extra portion, not a second full meal. Quality matters more than quantity, so build meals around beans, eggs, fish, vegetables and a starchy food.' },
        { q: 'How much water should I drink when pregnant?', a: 'Aim for roughly 1.6 to 2.3 litres of drinks a day, which is about 6 to 9 cups of 250 ml. Total water including food is about 2.3 litres by European guidance and 3 litres by US guidance. Drink more in hot weather, when you are active or if you are vomiting.' },
        { q: 'Do tea, coffee and other drinks count towards my fluids?', a: 'Yes, all drinks count, but water is best. Keep caffeine to 200 mg a day, about two mugs of instant coffee, and limit sugary drinks and juice.' },
        { q: 'Which vitamins do I need in pregnancy?', a: 'Folic acid, 400 micrograms a day from before conception until 12 weeks, and vitamin D, 10 micrograms a day in UK advice. Iron and iodine needs also rise. Your midwife or doctor will advise which supplements suit you and which doses to use.' },
        { q: 'What foods should I avoid when pregnant?', a: 'Avoid alcohol, raw or undercooked meat, fish and eggs, unpasteurised milk and soft cheese, liver, shark, swordfish and marlin. Also limit tuna, oily fish and caffeine. Check with your midwife before using herbal mixtures.' },
        { q: 'How many extra calories do I need with twins?', a: 'Needs are higher with twins, but guidelines do not give a standard figure. Ask your midwife, doctor or a dietitian for a plan, because it depends on your size and health.' },
        { q: 'What if I have no appetite or I am vomiting?', a: 'Small, frequent, plain meals and sips of fluid often help. If you cannot keep food or drink down, or you are losing weight, see your midwife or doctor, as treatment is available.' },
        { q: 'Why does the tool show a range of calories and not one number?', a: 'US and UK guidance differ, and individual needs vary with size and activity. A range is more honest than a single target. Treat the top figure as a ceiling and use your appetite and weight gain to guide you.' },
        { q: 'Do I need extra calories if I am underweight or very active?', a: 'You may need more than the average figures, and some people need less. The tool cannot judge this. Ask your midwife, doctor or a dietitian for advice that fits your size, activity and health.' },
      ],
      cta: 'Ava, the Telegram bot, can help you with pregnancy meal ideas and reminders to drink water.',
      article: `## What this pregnancy calorie and water calculator does

This tool shows what changes in your daily needs once you are pregnant. Enter your week of pregnancy and whether you are expecting one baby or twins. You see how many extra calories are generally advised for your trimester, how much to drink, the nutrients that matter most, the foods to avoid and what the extra energy looks like on your plate.

It is general information for a healthy pregnancy. It is not a meal plan, and it does not replace advice from your midwife, doctor or a dietitian.

## How many extra calories do you need in pregnancy?

The figures most often quoted come from US energy requirements, used by ACOG and the Academy of Nutrition and Dietetics:

- **First trimester (to week 13):** no extra calories.
- **Second trimester (weeks 14 to 27):** about 340 extra calories a day.
- **Third trimester (week 28 onwards):** about 450 extra calories a day.

UK advice is more cautious. It suggests no extra calories until the last trimester, and then only about 200 a day. Because sources differ, the tool shows a range, and the US number is best treated as a ceiling. Your own need depends on your weight, how active you are and how you feel.

## What do the extra calories look like?

Not much. About 340 calories is roughly an extra snack or a modest extra portion at a meal, not a second dinner. The tool gives ideas by food group rather than exact counts, because the energy in home cooking depends on portion size, oil and recipe.

- **Starchy foods:** brown or parboiled rice, wholegrain bread, boiled yam, sweet potato or plantain, oats, pap (ogi), millet or maize.
- **Protein foods:** eggs, beans (including moi moi and akara), fish, chicken, groundnuts and groundnut butter.
- **Fruit and vegetables:** pawpaw, banana, orange, mango, avocado, and leafy greens such as ugu, efo or spinach.
- **Dairy and healthy fats:** plain pasteurised yoghurt or milk, a little vegetable oil in cooking, avocado.

A simple second trimester example is a boiled egg with bread and a piece of fruit. In the third trimester, it might be that snack plus an extra scoop of beans at dinner. Fried snacks, sugary drinks and sweets fill you up without giving you much else, so choose them less often.

## How much water should you drink when pregnant?

Your blood volume rises and you need more fluid for the baby and amniotic fluid. Different bodies give slightly different figures:

- NHS-style advice is 6 to 8 glasses, about 1.6 litres, of fluid a day.
- The European Food Safety Authority sets total water at 2.3 litres a day in pregnancy (including food).
- The US Institute of Medicine suggests about 3 litres of total water a day, with roughly 2.3 litres from drinks.

The tool gives about 1.6 to 2.3 litres of drinks a day, which is roughly 6 to 9 cups of 250 ml. In hot weather, when you are active or when you have been vomiting, you will need more. Water is best, but milk, soups, tea and diluted juice count. A simple check is the colour of your urine: pale yellow is a good sign, and dark yellow means drink more.

## Key nutrients in pregnancy

- **Folic acid:** 400 micrograms a day from before conception until 12 weeks lowers the risk of neural tube defects. A higher prescription dose is used if you have diabetes, take epilepsy medicine, have a BMI of 30 or more or have had an affected pregnancy.
- **Vitamin D:** 10 micrograms a day is advised in the UK. Do not take more than 100 micrograms a day. Darker skin and covering clothing lower your own production.
- **Iron:** needs rise as your blood volume grows. WHO advises daily iron with folic acid in antenatal care, but only take the dose you are given. Pair iron-rich foods such as beans, fish, meat and dark leaves with a vitamin C food, and avoid tea and coffee at the same meal.
- **Iodine:** needed for your baby's brain development. Use iodised salt, and eat fish, eggs and dairy.
- **Protein:** about 1.1 g per kg of body weight a day in the second half of pregnancy by US guidance. Most women eating a mixed diet reach this.

Ask your midwife or doctor before taking any other supplement, because too much of some, such as vitamin A, can harm the baby.

## Foods and drinks to avoid in pregnancy

- Alcohol: no safe amount is known.
- Raw or undercooked meat, poultry, fish, shellfish and eggs.
- Unpasteurised milk and fresh cheeses, including any traditional dairy that has not been boiled or pasteurised.
- Liver and liver products, and vitamin A (retinol) or cod liver oil supplements.
- Shark, swordfish and marlin. Limit tuna, and keep oily fish to 2 portions a week.
- More than 200 mg of caffeine a day.
- Herbal mixtures or tonics that have not been checked by your clinician, and herbal teas containing liquorice root.
- Salads, fruit and vegetables that have not been washed, and cooked foods that have been left out at room temperature.

## Worked examples

**Week 10.** This is the first trimester, so the tool shows no extra calories. Drinks are about 1.6 to 2.3 litres, which is 6 to 9 cups of 250 ml. Folic acid is still advised, because you are before week 13 and within the first 12 weeks. If nausea makes eating hard, small plain meals and sips of fluid are a sensible start.

**Week 20.** This is the second trimester, so the tool shows up to about 340 extra calories a day. In food, that is about one extra snack plus a slightly bigger meal portion. If you are very active or the weather is hot, ticking the extra fluid box raises the top of the drinks range by 0.5 litres to about 2.8 litres, or 11 cups.

**Week 30.** This is the third trimester, so the tool shows about 200 to 450 extra calories a day. The lower figure is closer to UK advice and the higher one to US advice. Start at the lower end, and let your appetite and your weight gain guide you.

## Common mistakes

- **Eating for two.** The extra energy is small, and quality matters more than quantity.
- **Cutting back to stay slim.** Skipping meals or dieting in pregnancy is not advised unless your clinician suggests it.
- **Forgetting fluids when it is hot.** Thirst can lag behind need. Check the colour of your urine.
- **Taking extra supplements on your own.** More is not always better, and some vitamins can harm the baby in large amounts.
- **Counting only the number.** Beans, eggs, fish, vegetables and a starchy food do more for you than the same calories from sweets.

## How accurate is it?

The numbers are averages for healthy women with one baby. They do not know your height, weight, activity level, health conditions or how you are feeling. Guidelines also differ between countries, which is why a range is shown.

Weight gain is a more useful check than counting calories. If you are gaining much faster or slower than usual, our pregnancy weight gain calculator can help you see where you are, and your midwife can look at it with you.

## What is normal?

It is normal to be hungrier in the second and third trimesters, to go off some foods early on, to feel full quickly late in pregnancy and to have heartburn. Eating small, regular meals often helps. It is also normal to crave certain foods. Cravings for non-food items such as chalk, clay or ice, which can mean low iron, are worth mentioning to your midwife.

## When to see a doctor or midwife

Talk to your midwife or doctor if you:

- cannot keep food or fluids down, or are losing weight
- have dark urine, dizziness or very little urine
- have severe or constant thirst
- have diabetes, anaemia, a very high or low BMI or any condition that affects eating
- are expecting twins and want a plan for eating

## Wherever you live

Everyday foods from many cuisines meet pregnancy needs well. Beans and lentils, eggs, fish, nuts and groundnuts, leafy greens, fruit such as papaya, and staples such as yam, rice or millet are affordable and nourishing. Boil unpasteurised milk or fresh milk products before use. Cook meat, fish and bush meat until well done. Wash vegetables in clean water. Ask your clinic about iron, folic acid and malaria prevention, as they are all offered in antenatal care. Choose an iodised salt where you can find it.`,
    },
    es: {
      slug: 'calculadora-calorias-agua-embarazo',
      title: 'Calorías y Agua en el Embarazo: Calculadora',
      h1: 'Calculadora de calorías y agua en el embarazo',
      description: '¿Cuántas calorías extra y cuánta agua necesitas en el embarazo? Consulta tu trimestre, los líquidos diarios, los nutrientes clave y qué alimentos evitar.',
      intro: 'Indica tu semana de embarazo para ver cuántas calorías extra podrías necesitar, cuánto conviene beber, qué nutrientes importan y qué alimentos evitar. También muestra cómo se ve ese extra en alimentos cotidianos de muchas partes del mundo.',
      faqs: [
        { q: '¿Cuántas calorías extra necesito en el embarazo?', a: 'Ninguna en el primer trimestre. La guía de EE. UU. añade unas 340 calorías al día en el segundo trimestre y unas 450 en el tercero. El consejo del Reino Unido es menor: unas 200 solo en el último trimestre. Son promedios, así que tómalos como un techo y no como una meta.' },
        { q: '¿De verdad hay que comer por dos?', a: 'No. La energía extra equivale a un tentempié pequeño o a una ración algo mayor, no a una segunda comida completa. La calidad importa más que la cantidad: organiza tus comidas en torno a legumbres, huevos, pescado, verduras y un alimento con almidón.' },
        { q: '¿Cuánta agua beber embarazada?', a: 'Procura beber de 1,6 a 2,3 litros de líquidos al día, es decir, de 6 a 9 tazas de 250 ml. El agua total, contando los alimentos, es de unos 2,3 litros según la guía europea y 3 litros según la de EE. UU. Bebe más si hace calor, si estás activa o si tienes vómitos.' },
        { q: '¿El té, el café y otras bebidas cuentan como líquido?', a: 'Sí, todas las bebidas cuentan, pero lo mejor es el agua. Limita la cafeína a 200 mg al día, unas dos tazas de café instantáneo, y modera las bebidas azucaradas y los zumos.' },
        { q: '¿Qué vitaminas necesito en el embarazo?', a: 'Ácido fólico, 400 microgramos al día desde antes de la concepción hasta la semana 12, y vitamina D, 10 microgramos al día según el consejo del Reino Unido. Las necesidades de hierro y de yodo también aumentan. Tu matrona o tu médico te dirá qué suplementos y qué dosis te convienen.' },
        { q: '¿Qué alimentos debo evitar en el embarazo?', a: 'Evita el alcohol, la carne, el pescado y los huevos crudos o poco cocinados, la leche sin pasteurizar, los quesos blandos, el hígado, el tiburón, el pez espada y el marlín. Limita también el atún, el pescado azul y la cafeína. Consulta con tu matrona antes de usar mezclas de hierbas.' },
        { q: '¿Cuántas calorías extra necesito con gemelos?', a: 'Las necesidades son mayores con gemelos, pero las guías no dan una cifra estándar. Pide a tu matrona, tu médico o un dietista un plan a tu medida, porque depende de tu talla y de tu salud.' },
        { q: '¿Y si no tengo apetito o tengo vómitos?', a: 'Suelen ayudar las comidas pequeñas, frecuentes y sencillas, y los sorbos de líquido. Si no consigues retener comida ni bebida, o estás perdiendo peso, consulta con tu matrona o tu médico: hay tratamiento disponible.' },
      ],
      cta: 'Ava, el bot de Telegram, puede darte ideas de comidas para el embarazo y recordatorios para beber agua.',
      article: `## Qué hace esta calculadora de calorías y agua en el embarazo

Esta herramienta muestra cómo cambian tus necesidades diarias cuando estás embarazada. Indicas tu semana de embarazo y si esperas un bebé o gemelos, y ves cuántas calorías extra se aconsejan en general para tu trimestre, cuánto conviene beber, qué nutrientes importan más, qué alimentos evitar y cómo se ve esa energía extra en un plato de comida.

Es información general para un embarazo sano. No es un plan de comidas y no sustituye el consejo de tu matrona, tu médico o un dietista.

## Calorías en el embarazo: cuántas de más necesitas

Las cifras que más se citan proceden de las necesidades de energía de EE. UU., que usan el Colegio Americano de Obstetras y Ginecólogos (ACOG) y la Academia de Nutrición y Dietética:

- **Primer trimestre (hasta la semana 13):** ninguna caloría extra.
- **Segundo trimestre (semanas 14 a 27):** unas 340 calorías extra al día.
- **Tercer trimestre (desde la semana 28):** unas 450 calorías extra al día.

La guía del Reino Unido es más prudente: no añade calorías hasta el último trimestre y entonces solo unas 200 al día. Como las fuentes difieren, la calculadora de calorías del embarazo muestra un rango, y conviene tomar la cifra de EE. UU. como un techo. Tu necesidad real depende de tu peso, de tu actividad y de cómo te sientes.

## Cómo se ve el extra en el plato

Menos de lo que se suele imaginar. Unas 340 calorías equivalen más o menos a un tentempié o a una ración algo mayor en una comida, no a una segunda cena. Por eso la herramienta ofrece ideas por grupos de alimentos y no recuentos exactos: la energía de la comida casera depende del tamaño de la ración, del aceite y de la receta.

- **Alimentos con almidón:** arroz integral o vaporizado, pan integral, ñame, boniato o plátano macho cocido, avena, mijo o maíz.
- **Alimentos con proteína:** huevos, legumbres, pescado, pollo, cacahuetes y crema de cacahuete.
- **Fruta y verdura:** papaya, plátano, naranja, mango, aguacate y verduras de hoja como espinacas o acelgas.
- **Lácteos y grasas saludables:** yogur natural o leche pasteurizados, un poco de aceite vegetal al cocinar, aguacate.

Un ejemplo sencillo para el segundo trimestre es un huevo cocido con pan y una pieza de fruta. En el tercero, ese mismo tentempié más una cucharada extra de legumbres en la cena. Los fritos, las bebidas azucaradas y los dulces llenan sin aportar mucho más, así que elígelos menos.

## Cuánta agua beber embarazada

Tu volumen de sangre aumenta y necesitas más líquido para el bebé y el líquido amniótico. Las fuentes dan cifras algo distintas:

- El consejo de estilo NHS es de 6 a 8 vasos, unos 1,6 litros, de líquido al día.
- La Autoridad Europea de Seguridad Alimentaria (EFSA) fija el agua total en 2,3 litros al día en el embarazo, contando los alimentos.
- El Instituto de Medicina de EE. UU. sugiere unos 3 litros de agua total al día, con aproximadamente el 70 al 80 por ciento procedente de las bebidas.

La herramienta indica unos 1,6 a 2,3 litros de bebidas al día, es decir, de 6 a 9 tazas de 250 ml. Si hace calor, estás activa o has vomitado, necesitarás más. Lo mejor es el agua, pero también cuentan la leche, las sopas, el té y el zumo diluido. Una comprobación sencilla es el color de la orina: amarillo pálido es buena señal y amarillo oscuro indica que debes beber más.

## Nutrientes clave

- **Ácido fólico:** 400 microgramos al día desde antes de la concepción hasta la semana 12 reducen el riesgo de defectos del tubo neural. Si tienes diabetes, tomas medicamentos para la epilepsia, tienes un IMC de 30 o más o has tenido un embarazo afectado, se receta una dosis mayor.
- **Vitamina D:** en el Reino Unido se aconsejan 10 microgramos al día. No tomes más de 100 microgramos al día. La piel oscura y la ropa que cubre mucho reducen tu producción propia.
- **Hierro:** las necesidades suben al crecer tu volumen de sangre. La OMS aconseja hierro diario con ácido fólico en el control prenatal, pero toma solo la dosis que te indiquen. Combina legumbres, pescado, carne y hojas verde oscuro con un alimento con vitamina C, y evita el té y el café en esa comida.
- **Yodo:** es necesario para el desarrollo del cerebro de tu bebé. Usa sal yodada y come pescado, huevos y lácteos.
- **Proteína:** unos 1,1 g por kg de peso al día en la segunda mitad del embarazo según la guía de EE. UU. La mayoría de las mujeres con una dieta variada llegan a esa cantidad.

Consulta con tu matrona o tu médico antes de tomar otro suplemento, porque un exceso de algunos, como la vitamina A, puede dañar al bebé.

## Alimentos y bebidas que evitar

- Alcohol: no se conoce una cantidad segura.
- Carne, aves, pescado, marisco y huevos crudos o poco cocinados.
- Leche sin pasteurizar y quesos frescos, incluidos los lácteos tradicionales que no se hayan hervido ni pasteurizado.
- Hígado y derivados, y suplementos de vitamina A (retinol) o aceite de hígado de bacalao.
- Tiburón, pez espada y marlín. Limita el atún y mantén el pescado azul en 2 raciones por semana.
- Más de 200 mg de cafeína al día.
- Mezclas de hierbas o tónicos que tu profesional no haya revisado, e infusiones con raíz de regaliz.
- Ensaladas, frutas y verduras sin lavar, y comidas cocinadas dejadas a temperatura ambiente.

## Ejemplos con números

**Semana 10.** Es el primer trimestre, así que la herramienta indica ninguna caloría extra. Las bebidas rondan los 1,6 a 2,3 litros, de 6 a 9 tazas de 250 ml. Todavía se aconseja ácido fólico, porque estás dentro de las primeras 12 semanas. Si las náuseas dificultan comer, empieza con comidas pequeñas y sencillas y sorbos de líquido.

**Semana 20.** Es el segundo trimestre, así que verás hasta unas 340 calorías extra al día. Si estás muy activa o hace calor, marcar la casilla de líquido extra sube el máximo de bebidas 0,5 litros, de 2,3 a 2,8 litros, unas 11 tazas.

**Semana 30.** Es el tercer trimestre, y la herramienta muestra de 200 a 450 calorías extra al día. La cifra baja se acerca al consejo del Reino Unido y la alta al de EE. UU. Empieza por la baja y guíate por tu apetito y por tu aumento de peso.

## Errores frecuentes

- **Comer por dos.** El extra de energía es pequeño y la calidad importa más que la cantidad.
- **Recortar para no engordar.** No se aconseja saltarse comidas ni hacer dieta en el embarazo salvo que tu profesional lo indique.
- **Olvidar los líquidos con calor.** La sed puede ir por detrás de la necesidad; mira el color de la orina.
- **Tomar suplementos extra por tu cuenta.** Más no siempre es mejor.
- **Fijarte solo en el número.** Las legumbres, los huevos, el pescado y las verduras te aportan más que las mismas calorías en dulces.

## Qué precisión tiene

Las cifras son promedios para mujeres sanas con un solo bebé. No conocen tu talla, tu peso, tu actividad, tus enfermedades ni cómo te sientes, y las guías difieren entre países, por eso se muestra un rango. El aumento de peso es una guía más útil que contar calorías, y tu matrona puede revisarlo contigo.

## Qué es normal

Es normal tener más hambre en el segundo y el tercer trimestre, rechazar algunos alimentos al principio, saciarte enseguida al final del embarazo y tener acidez. Las comidas pequeñas y regulares suelen ayudar. También son normales los antojos, pero si te apetece comer tiza, arcilla o hielo, coméntalo con tu matrona, porque puede indicar falta de hierro.

## Cuándo consultar con un profesional

Habla con tu matrona o tu médico si no consigues retener comida o líquidos, estás perdiendo peso, tienes la orina oscura, mareos o muy poca orina, sed intensa y constante, diabetes, anemia o un IMC muy alto o muy bajo, o esperas gemelos y quieres un plan de alimentación.

## Límites de la herramienta

No conoce tu historial médico y no diagnostica. Con gemelos, las necesidades son mayores pero las guías no fijan una cifra, así que la herramienta no la calcula. Tampoco sustituye el control prenatal.

## Privacidad

Los datos que escribes se quedan en tu navegador. No se guardan, no se envían a ningún servidor y no aparecen en la dirección web.`,
    },
  },
};
