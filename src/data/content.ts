import { images } from '@/data/images'

export const loremShort =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

export const loremMedium = `${loremShort} Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`

export const eventsPageIntro =
  'Pop-up dinners, community market pop-ups, neighborhood gatherings, culinary competitions, TV appearances, podcasts, and chef-led workshops across the Bay Area. New dates are on the way.'

export const mediaPageIntro =
  'As seen on television, podcasts, and in print — from Food Network winnings to Bay Area press, features, and university dining. A sampling of interviews, TV appearances, podcasts, and coverage that reflect Chef Abbie’s acknowledgments and achievements.'

export const homeHeroCopy = {
  eyebrow: 'Multi-Award Winning Bay Area Chef',
  title: 'Classical. Global. Personal.',
  description:
    'Le Cordon Bleu–trained chef Abbie has worked across varied kitchens — from high-profile private clients to large campus operations — and now brings that experience to your Bay Area table. Every menu is built with you, sourced from local markets, and served so you can stay with your guests.',
} as const

export const homeKitchenIntro =
  'A few favorites from Abbie’s private menus — the kind of dishes she cooks for date nights, small celebrations, and long tables of friends. Each one is built on classical technique and Bay Area ingredients, scaled so you can make it at home and still make it feel special.'

/** Saved for a future private-chef / booking page — not used on Recipes today. */
export const recipesPrivateChefIntro =
  'Home versions of what Abbie cooks for private tables — we’re getting the first set ready for you. When you’d rather host than stand at the stove, the chef will come to you — your home, a private event, a public gathering, and more — with a customized menu built around your table, Bay Area markets shopped, and the kitchen left spotless so you can stay with your guests.'

export const recipesPageIntro =
  'A recap of Abbie’s most recent meals, gatherings, holidays, and specialty shares — each one offered as a recipe card for your kitchen. Save them, share them with friends, or print them out and cook at home.'

export const recipesComingSoonCopy = {
  title: 'Recipes coming soon',
  body: 'We’re writing up favorites from Abbie’s kitchen — clear steps, Bay Area ingredients, and portions for a table of people you love. They’ll land here first; thanks for checking in.',
  homeBody:
    'We’re polishing the first batch from Abbie’s private menus — the kind she cooks for friends at home. They’ll show up here soon; thanks for your patience.',
  cta: 'Get notified',
} as const

export const meetChefTaglineLines = ['FOOD', 'IS MY', 'LANGUAGE'] as const

export const meetChefBio = [
  'I grew up in the Philippines, where centuries of travelers left their flavors on seven thousand islands, and I arrived in the United States at nineteen hungry to learn every cuisine on earth. Le Cordon Bleu gave me classical French technique; years in large, award-winning kitchens gave me discipline.',
  'As Executive Chef at Mills College at Northeastern University in Oakland, I cook for a diverse campus community, from Nigerian goat stew to Filipino champorado to a proper French quiche. I bring that same curiosity and rigor into your home, building every menu around you and the best of the Bay Area\u2019s markets.',
] as const

export const newsletterBlurb =
  'Stay in the loop — recipes, event updates, and a heads-up on where Chef Abbie will be next. Only when there’s something worth your inbox.'

export const reserveExperienceCopy = {
  lead:
    'Tell us about your table — a quiet date night, a milestone birthday, or a weeknight when you would rather laugh with your guests than stand at the stove. We shape the menu with you, shop the Bay Area’s best markets, cook in your kitchen, and leave everything spotless.',
  detail:
    'Dishes combine classical technique with what is ripe and beautiful right now in California, with clear choices for dietary needs and preferences. Private chef service is available across the San Francisco Bay Area; share your date, location, and headcount and Chef Abbie will follow up within one business day.',
} as const

export const menuSections = [
  {
    id: 'discount',
    title: 'Discount Today',
    items: [
      {
        title: 'Special Grilled Squid',
        description: loremShort,
        price: '$25',
        cookTime: '15–20 Min',
        type: 'Hot & Spicy',
        image: images.squid,
      },
      {
        title: 'Crispy Chicken Wings',
        description: loremShort,
        price: '$18',
        cookTime: '12–15 Min',
        type: 'Crispy',
        image: images.wings,
      },
      {
        title: 'Chef Curry Bowl',
        description: loremShort,
        price: '$22',
        cookTime: '18–22 Min',
        type: 'Mild',
        image: images.curry,
      },
    ],
  },
  {
    id: 'main',
    title: 'Our Main Dishes',
    items: [
      {
        title: 'Tandoori Skewers',
        description: loremShort,
        price: '$28',
        cookTime: '20 Min',
        type: 'Grilled',
        image: images.skewers,
      },
      {
        title: 'Seafood Sliders',
        description: loremShort,
        price: '$24',
        cookTime: '15 Min',
        type: 'Fresh',
        image: images.sliders,
      },
      {
        title: 'Garden Rolls',
        description: loremShort,
        price: '$19',
        cookTime: '10 Min',
        type: 'Vegetarian',
        image: images.rolls,
      },
    ],
  },
  {
    id: 'appetizer',
    title: 'Our Appetizer',
    items: [
      {
        title: 'Morning Flatlay',
        description: loremShort,
        price: '$14',
        cookTime: '8 Min',
        type: 'Share',
        image: images.breakfastFlatlay,
      },
      {
        title: 'Crispy Wings Basket',
        description: loremShort,
        price: '$16',
        cookTime: '12 Min',
        type: 'Hot',
        image: images.wings,
      },
      {
        title: 'Shrimp Skewers',
        description: loremShort,
        price: '$21',
        cookTime: '14 Min',
        type: 'Seafood',
        image: images.shrimp,
      },
    ],
  },
  {
    id: 'dessert',
    title: 'Our Dessert',
    items: [
      {
        title: 'Berry Crepe Stack',
        description: loremShort,
        price: '$12',
        cookTime: '5 Min',
        type: 'Sweet',
        image: images.crepes,
      },
      {
        title: 'Panna Cotta Duo',
        description: loremShort,
        price: '$11',
        cookTime: '5 Min',
        type: 'Chilled',
        image: images.dessert,
      },
      {
        title: 'Chocolate Layer Cake',
        description: loremShort,
        price: '$13',
        cookTime: '5 Min',
        type: 'Rich',
        image: images.crepes,
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Our Drinks',
    items: [
      {
        title: 'House Red Wine',
        description: loremShort,
        price: '$9',
        cookTime: '—',
        type: 'Wine',
        image: images.dinnerTable,
      },
      {
        title: 'Citrus Spritz',
        description: loremShort,
        price: '$8',
        cookTime: '—',
        type: 'Cocktail',
        image: images.reservation,
      },
      {
        title: 'Fresh Brew Coffee',
        description: loremShort,
        price: '$5',
        cookTime: '—',
        type: 'Hot',
        image: images.breakfastFlatlay,
      },
    ],
  },
] as const

export const articles = [
  {
    title: 'How to Implement a Contactless Wall in Your Restaurant',
    date: 'July 25, 2022',
    category: 'Insight',
    image: images.wings,
  },
  {
    title: '5 Ways to Elevate Your Brunch Service',
    date: 'July 18, 2022',
    category: 'Insight',
    image: images.breakfastFlatlay,
  },
  {
    title: 'The Art of Plating Curry at Home',
    date: 'July 10, 2022',
    category: 'Recipe',
    image: images.curry,
  },
  {
    title: 'Grill Techniques Every Chef Should Know',
    date: 'June 28, 2022',
    category: 'Kitchen',
    image: images.skewers,
  },
  {
    title: 'Building a Seasonal Vegetable Menu',
    date: 'June 14, 2022',
    category: 'Insight',
    image: images.rolls,
  },
  {
    title: 'Small Bites That Make a Big Impression',
    date: 'June 2, 2022',
    category: 'Menu',
    image: images.sliders,
  },
] as const

export const upcomingEvents = [
  {
    title: 'Napa Valley Supper Club',
    description:
      'A five-course wine country menu for twelve guests — passed bites, family-style mains, and a dessert course built around local fruit.',
    image: images.groupDining,
    day: '12',
    month: 'OCT',
    dateLabel: 'OCT 12, 2025',
    time: '6:00 PM – 9:00 PM',
  },
  {
    title: 'Chef’s Table at Home',
    description:
      'An intimate tasting for up to six at your table. Menu designed around your preferences, seasonality, and what’s best at Bay Area markets that week.',
    image: images.chefsKitchen,
    day: '20',
    month: 'OCT',
    dateLabel: 'OCT 20, 2025',
    time: '6:30 PM – 9:30 PM',
  },
  {
    title: 'Hands-On Pasta Workshop',
    description:
      'Roll, shape, and cook fresh pasta together in a small group setting. Ideal for friends, teams, or a celebration with a shared meal at the end.',
    image: images.contest,
    day: '28',
    month: 'OCT',
    dateLabel: 'OCT 28, 2025',
    time: '11:00 AM – 2:00 PM',
  },
] as const

export const currentEvents = [
  {
    title: 'Holiday Big Meals and Cooking',
    image: images.chefGreens,
    date: '5 Nov 2022',
    time: '8am – 12pm',
  },
  {
    title: '30% Promo Every Dinner',
    image: images.staffBump,
    date: 'Every Fri',
    time: '5pm – 10pm',
  },
  {
    title: 'Monthly Special Cooking Contest',
    image: images.plating,
    date: '15 Nov 2022',
    time: '11am – 3pm',
  },
] as const

export const mediaItems = [
  {
    title: "Guy's Grocery Games",
    description:
      "Fast hands and big flavors in Flavortown's famous aisles.",
    image: '/media/ggg.png',
    href: 'https://www.foodnetwork.com/shows/guys-grocery-games',
    kind: 'video' as const,
    tag: 'Multi-winner',
    outlet: 'Food Network',
  },
  {
    title: 'Chopped',
    description: "Competing in the Julia Child's Kitchen episode.",
    image: '/media/chopped.png',
    href: 'https://www.foodnetwork.com/shows/chopped/episodes/julia-childs-kitchen-part-2',
    kind: 'video' as const,
    tag: 'Contestant',
    outlet: 'Food Network',
  },
  {
    title: 'Cooking for 80 Countries',
    description:
      'A look inside the International House kitchen at UC Berkeley.',
    image: '/media/berkeleyside.png',
    href: 'https://www.berkeleyside.org/2024/05/01/uc-berkeley-international-house-chef-abigail-serbins',
    kind: 'article' as const,
    tag: 'Feature',
    outlet: 'Berkeleyside',
  },
  {
    title: 'Promoting Healthy Eating',
    description:
      'On nourishing students and families with real food.',
    image: '/media/authority.png',
    href: 'https://medium.com/authority-magazine/how-chef-abigail-serbins-of-international-house-is-helping-to-promote-healthy-eating-9693400d59f5',
    kind: 'interview' as const,
    tag: 'Interview',
    outlet: 'Authority Magazine',
  },
  {
    title: 'Celebrating African Cuisines',
    description: 'Black History Month dinners at International House.',
    image: '/media/dailycal.png',
    href: 'https://www.dailycal.org/news/campus/i-house-celebrates-african-cuisines-with-dinners-for-black-history-month/article_97fccb0e-ee7a-11ef-8ac1-833693b86608.html',
    kind: 'article' as const,
    tag: 'Feature',
    outlet: 'The Daily Californian',
  },
  {
    title: 'Culinarian of the Year',
    description: 'Honored for leadership and creativity in the kitchen.',
    image: '/media/compass.png',
    kind: 'award' as const,
    tag: 'Award',
    outlet: 'Compass Group',
  },
] as const

export const galleryImages = [
  { src: images.wings, tall: false },
  { src: images.breakfastFlatlay, tall: false },
  { src: images.curry, tall: true },
  { src: images.skewers, tall: true },
  { src: images.rolls, tall: true },
  { src: images.sliders, tall: true },
  { src: images.crepes, tall: false },
  { src: images.dessert, tall: false },
] as const

export const chefHighlights = {
  title: "Classical technique, cooked with a mother's heart",
  description:
    'From high-profile private events to large campus dining operations, she leads with classical technique, tight kitchen systems, and hospitality that scales — so guests feel cared for and every service runs with confidence.',
  stats: [
    { value: '19+', label: 'Years in hospitality' },
    { value: '80', label: 'Countries cooked for' },
    { value: '2', label: 'Food Network shows' },
  ],
} as const

export const aboutTimeline = [
  {
    year: 'Antonin Carême Medal',
    text: 'Recipient of the Antonin Carême Medal, honoring excellence in classical cuisine.',
  },
  {
    year: 'Mills College',
    text: 'Her current role at Mills College at Northeastern University — cooking for diverse groups of students from around the world.',
  },
  {
    year: 'UC Berkeley',
    text: 'Led the International House kitchen — cooking for students and guests from 80 countries under one roof.',
  },
  {
    year: 'Food Network',
    text: "Multi-winner on Guy's Grocery Games and a contestant on Chopped in the Julia Child's Kitchen episode.",
  },
  {
    year: 'Compass Group',
    text: 'Named Culinarian of the Year for leadership and creativity in the kitchen.',
  },
  {
    year: 'Lucasfilm',
    text: 'At the Presidio campus in San Francisco — cooking for Lucasfilm staff, George Lucas, and various actors.',
  },
  {
    year: 'Le Cordon Bleu',
    text: 'Classical culinary training — technique first, then the freedom to cook with instinct and heart.',
  },
] as const