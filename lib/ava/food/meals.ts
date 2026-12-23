// Which meal a dish suits. The lists are tagged by nutrient only, so the meal is worked out from the dish name
// with word rules (checked across every list in the tests). A dish can suit more than one slot.

export type Meal = 'breakfast' | 'main' | 'snack' | 'drink' | 'ingredient' | 'side';

const BREAKFAST = /\b(porridge|oat(s|meal)?|muesli|granola|cereal|pancake|crepe|waffle|toast|egg|eggs|omelette|omelet|scrambled|frittata|shakshuka|ful|foul|medames|congee|jook|pap|ogi|akamu|koko|bouillie|uji|kunu|akara|moi moi|moin moin|koose|bean cake|bread|roll|bun|croissant|brioche|bagel|biscuit|scone|muffin|pastry|paratha|chapati|roti|puri|idli|dosa|upma|poha|appam|mandazi|mahamri|injera firfir|genfo|chechebsa|kita|bake|fried dough|doughnut|donut|yoghurt|yogurt|curd|dahi|labneh|lassi|cheese|jam|honey|smoothie|fruit salad|arepa|empanada|tamale|tortilla|huevos|chilaquiles|mangu|tostada|pan con|desayuno|gallo pinto|avocado toast|hash brown|hash|sausage roll|full english|kedgeree|breakfast|tea and|peanut butter)\b/i;
const SNACK = /\b(banana|apple|orange|mango|pawpaw|papaya|guava|pear|plum|peach|grapes?|berries|strawberr\w+|blueberr\w+|watermelon|melon|pineapple|dates?|fig|figs|apricots?|raisins?|nuts?|peanuts?|groundnuts?|cashews?|almonds?|walnuts?|pistachios?|seeds?|popcorn|chips|crisps|plantain chips|puff[- ]?puff|chin chin|kokoro|samosa|spring roll|dumplings?|pakora|bhaji|fritters?|crackers?|rice cake|energy balls?|trail mix|hummus|dip|pickles?|olives?|coconut|sugarcane|tigernut|kilishi|biltong|jerky|cookies?|cake|dessert|pudding|ice cream|sorbet|halva|baklava|chocolate|candy|sweets?|bar|snack|mandazi|bhajia|kebab skewer|roasted corn|boiled corn|corn on the cob|sweet potato fries|fruit)\b/i;
const DRINK = /\b(batido|jugo|papelon|refresco|cafe|colada|aguapanela|chicha morada|tea|chai|coffee|juice|smoothie|water|milk|kefir|ayran|lassi|soda|squash|lemonade|limeade|cordial|kvass|zobo|bissap|kunu|horchata|agua|licuado|mate|rooibos|infusion|broth drink|drink|shake|tisane|cocoa|hot chocolate|ginger beer|coconut water)\b/i;
// A dish that is plainly a meal even if it also names an egg or bread.
const HEARTY = /\b(potato|potatoes|yam|plantain|tofu|tempeh|quinoa|egusi|okro|ogbono|chickpeas?|fish|chicken|beef|goat|lamb|pork|turkey|salmon|mackerel|sardines?|tuna|cod|liver|mince|ham|duck|stew|soup|curry|rice|jollof|pilau|biryani|pasta|noodles?|ramen|pho|pie|roast|grilled|fried (fish|chicken)|steak|casserole|lasagna|risotto|couscous|tagine|fufu|ugali|sadza|nshima|pounded yam|eba|amala|tuwo|garri|stir[- ]fry|paella|goulash|schnitzel|burger|sandwich|sushi|kebab|shawarma|falafel|dal|dhal|sauce|beans and|lentils?|chili|chilli|salad|bowl|platter|meatballs?|dumpling soup)\b/i;

// Seasonings and single flavourings are not a meal on their own.
const INGREDIENT = /^(ginger|garlic|turmeric|lemon|lime|onions?|tomatoes|peppers?|chil(l)?i(es)?|salt|herbs?|spices?|cinnamon|cloves?|nutmeg|parsley|mint|basil|thyme|coriander|cilantro|scent leaf|bitter leaf|vinegar|oil|palm oil|olive oil|sugar|stock cubes?)\b[^,]*$/i;

export function mealsOf(name: string): Meal[] {
  const n = name.toLowerCase().replace(/garden egg|eggplant|egg plant|aubergine/g, 'aubergine');
  if (INGREDIENT.test(n.replace(/\s*\(.*?\)\s*/g, ' ').trim())) return ['ingredient'];
  const out: Meal[] = [];
  const hearty = HEARTY.test(n);
  if (DRINK.test(n) && !hearty && !/ and /.test(n)) return ['drink'];
  if (BREAKFAST.test(n) && !(hearty && !/\b(porridge|oat|toast|pancake|egg|omelette|congee|jook)\b/.test(n))) out.push('breakfast');
  if (SNACK.test(n) && !hearty) out.push('snack');
  const dish = hearty || /\b(with|and|in|on)\b/.test(n) || n.replace(/\s*\(.*?\)\s*/g, ' ').trim().split(/\s+/).length >= 3;
  if (!out.length && !dish) return ['side'];
  if (!out.length || hearty || (out.includes('breakfast') && /\b(egg|eggs|bread|beans?)\b/.test(n) && /\b(and|with)\b/.test(n))) out.push('main');
  return out;
}

export const isMeal = (name: string, meal: Meal): boolean => mealsOf(name).includes(meal);
