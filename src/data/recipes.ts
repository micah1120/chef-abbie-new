import { images } from '@/data/images'

export type Recipe = {
  slug: string
  title: string
  time: string
  serves: string
  image: string
  description: string
  ingredients: string[]
  steps: string[]
  chefNote?: string
}

export const recipes: Recipe[] = [
  {
    slug: 'tandoori-skewers-citrus',
    title: 'Tandoori Skewers with Citrus',
    time: '45 min',
    serves: '4',
    image: images.skewers,
    description:
      'Bay Area farmers market peppers and marinated prawns, finished with charred lemon and fresh herbs — built for an intimate dinner party.',
    ingredients: [
      '1½ lb large shell-on prawns, cleaned',
      '2 red bell peppers, cut into 2-inch pieces',
      '1 red onion, cut into wedges',
      '½ cup plain yogurt',
      '2 tbsp tandoori spice blend',
      '1 tbsp grated ginger',
      '2 cloves garlic, minced',
      '2 tbsp olive oil',
      '2 lemons, halved',
      'Flaky salt, cilantro, and mint to finish',
    ],
    steps: [
      'Toss prawns with yogurt, spice, ginger, garlic, and 1 tbsp oil. Rest 30 minutes in the refrigerator.',
      'Thread prawns, peppers, and onion onto skewers. Brush with remaining oil.',
      'Grill over medium-high heat, turning once, until prawns are opaque and vegetables are blistered, about 8 minutes total.',
      'Grill lemon halves cut-side down until caramelized. Squeeze over skewers and finish with herbs and salt.',
    ],
    chefNote:
      'I marinate prawns the morning of a private booking so flavors deepen without toughening the seafood.',
  },
  {
    slug: 'slow-braised-curry-bowl',
    title: 'Slow-Braised Curry Bowl',
    time: '1 hr 20 min',
    serves: '6',
    image: images.curry,
    description:
      'Warm-spiced, coconut-laced curry with seasonal squash — the kind of one-pot menu I often cook for East Bay home gatherings.',
    ingredients: [
      '2 tbsp ghee or olive oil',
      '1 yellow onion, thinly sliced',
      '3 tbsp curry powder, toasted',
      '1 tbsp tomato paste',
      '1 can (14 oz) coconut milk',
      '2 cups vegetable stock',
      '3 cups butternut squash, cubed',
      '1 can chickpeas, drained',
      '2 cups baby spinach',
      'Basmati rice, yogurt, and lime for serving',
    ],
    steps: [
      'Sweat onion in oil until soft. Stir in curry powder and tomato paste; cook until fragrant.',
      'Add coconut milk, stock, and squash. Simmer partially covered for 35–40 minutes until squash is tender.',
      'Fold in chickpeas and spinach; simmer 5 minutes more. Adjust salt and acid with lime.',
      'Serve over rice with a spoonful of yogurt and extra lime wedges.',
    ],
  },
  {
    slug: 'garden-rolls-herb-oil',
    title: 'Garden Rolls & Herb Oil',
    time: '30 min',
    serves: '4',
    image: images.rolls,
    description:
      'Rice paper rolls packed with Sonoma herbs and avocado — a light first course for warm Peninsula evenings.',
    ingredients: [
      '12 rice paper rounds',
      '1 bundle rice vermicelli, cooked and cooled',
      '1 cucumber, cut into batons',
      '2 carrots, cut into batons',
      '1 ripe avocado, sliced',
      '½ cup fresh mint and basil leaves',
      '¼ cup roasted peanuts, crushed',
      '¼ cup herb oil (see chef note)',
      'Hoisin or nuoc cham for dipping',
    ],
    steps: [
      'Set up a rolling station with a shallow bowl of warm water and all fillings in reach.',
      'Dip one rice paper round briefly in water and lay flat. Layer noodles, vegetables, avocado, and herbs in the center.',
      'Fold bottom edge up, tuck sides in, and roll tightly. Repeat with remaining wrappers.',
      'Slice in half on a bias; drizzle with herb oil and scatter peanuts. Serve with dipping sauce.',
    ],
    chefNote:
      'Herb oil: blend 1 cup mild olive oil with 1 packed cup mixed herbs, a pinch of salt, and lemon zest. Strain before using.',
  },
  {
    slug: 'crispy-wings-chili-glaze',
    title: 'Crispy Wings, Chili Glaze',
    time: '40 min',
    serves: '4',
    image: images.wings,
    description:
      'Twice-cooked wings with honey-chili lacquer — always on my Super Bowl and rooftop party menus in the city.',
    ingredients: [
      '2 lb chicken wings, split',
      '2 tsp kosher salt',
      '1 tsp black pepper',
      '2 tbsp baking powder (aluminum-free)',
      '⅓ cup honey',
      '2 tbsp sriracha or Calabrian chili paste',
      '1 tbsp rice vinegar',
      '2 tbsp butter',
      'Sliced scallions and sesame seeds',
    ],
    steps: [
      'Pat wings dry. Toss with salt, pepper, and baking powder. Arrange on a wire rack set over a sheet pan.',
      'Roast at 425°F for 25 minutes, flip, then roast 15 minutes more until deeply golden.',
      'Simmer honey, chili, vinegar, and butter until glossy. Toss wings in glaze to coat.',
      'Finish with scallions and sesame seeds. Serve immediately.',
    ],
  },
  {
    slug: 'seafood-sliders',
    title: 'Seafood Sliders',
    time: '35 min',
    serves: '4',
    image: images.sliders,
    description:
      'Dungeness-style crab sliders with fennel slaw — a Fisherman’s Wharf favorite reinterpreted for home cooks.',
    ingredients: [
      '1 lb lump crab meat, picked over',
      '¼ cup mayo',
      '1 tbsp Dijon mustard',
      '1 tsp Old Bay seasoning',
      '2 tbsp chives, minced',
      '8 small brioche buns, lightly toasted',
      '1 fennel bulb, shaved thin',
      '1 lemon, juiced',
      'Butter for buns',
    ],
    steps: [
      'Gently fold crab with mayo, mustard, Old Bay, and chives. Season cautiously — crab is delicate.',
      'Toss fennel with lemon juice and a pinch of salt. Rest 10 minutes.',
      'Butter toasted buns. Spoon crab mixture onto bottoms; top with slaw and bun lids.',
      'Secure with a pick if serving passed appetizers at a private dinner.',
    ],
  },
  {
    slug: 'berry-crepe-stack',
    title: 'Berry Crepe Stack',
    time: '25 min',
    serves: '2',
    image: images.crepes,
    description:
      'A shareable dessert I often close wine country suppers with — thin crepes, mascarpone, and macerated berries.',
    ingredients: [
      '1 cup all-purpose flour',
      '2 eggs',
      '1¼ cups whole milk',
      '2 tbsp melted butter, plus more for pan',
      '2 tbsp sugar',
      'Pinch of salt',
      '1 cup mascarpone',
      '2 cups mixed berries',
      '2 tbsp sugar and 1 tbsp orange liqueur (optional)',
    ],
    steps: [
      'Blend crepe batter until smooth; rest 20 minutes. Cook thin crepes in a buttered nonstick pan; stack as you go.',
      'Macerate berries with sugar and liqueur if using, until juicy.',
      'Whip mascarpone lightly with a spoonful of berry syrup to loosen.',
      'Layer crepes with mascarpone and berries. Finish stack with remaining fruit and serve within the hour.',
    ],
  },
]

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug)
}