export interface MealItem {
  id: string;
  name: string;
  restaurant: string;
  cuisine: string;
  image: string;
  rating: number;
  match: number;
  tags: string[];
  price: string;
  deliveryTime: string;
  description: string;
  whyItMatches: string;
}

export interface CategoryVibe {
  id: string;
  label: string;
  iconName: string;
  count: string;
}

export const GREETINGS = [
  { text: 'Wetin you dey crave today?', lang: 'Pidgin' },
  { text: 'Ṣé o ti jẹun lónìí?', lang: 'Yorùbá' },
  { text: 'Ị riela nri taa?', lang: 'Igbo' },
  { text: 'Kun ci abinci yau?', lang: 'Hausa' },
  { text: 'What are you craving today?', lang: 'English' },
];

export const VIBES: CategoryVibe[] = [
  { id: 'all', label: 'Top Taste Matches', iconName: 'Sparkles', count: '140+ meals' },
  { id: 'smoky', label: 'Smoky & Bold', iconName: 'Flame', count: '42 meals' },
  { id: 'comfort', label: 'Comfort Classics', iconName: 'UtensilsCrossed', count: '56 meals' },
  { id: 'protein', label: 'High Protein', iconName: 'Award', count: '38 meals' },
  { id: 'umami', label: 'Silky Umami', iconName: 'Star', count: '29 meals' },
  { id: 'late-night', label: 'Late Night Cravings', iconName: 'Clock', count: '31 meals' },
];

export const FEATURED_MEALS: MealItem[] = [
  {
    id: 'smoky-jollof',
    name: 'Smoky Party Jollof & Grilled Chicken',
    restaurant: 'Lagos Kitchen',
    cuisine: 'Nigerian Comfort',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    match: 98,
    tags: ['Smoky', 'Firewood', 'Sweet Plantain'],
    price: '₦4,800',
    deliveryTime: '22 min',
    description: 'Firewood-smoked long-grain jollof rice, seasoned charred chicken, and golden sweet plantain.',
    whyItMatches: 'Your taste profile favors wood-fired savory depth with a bold pepper kick.',
  },
  {
    id: 'truffle-tagliatelle',
    name: 'Truffle & Forest Mushroom Tagliatelle',
    restaurant: 'Casa Nostra',
    cuisine: 'Modern Italian',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    match: 95,
    tags: ['Creamy', 'Vegetarian', 'Earthy'],
    price: '₦9,200',
    deliveryTime: '28 min',
    description: 'Silky handmade egg ribbons tossed in black winter truffle butter and roasted wild forest mushrooms.',
    whyItMatches: 'Pairs with your saved craving for velvety textures and aromatic parmesan.',
  },
  {
    id: 'suya-power-bowl',
    name: 'Charred Beef Suya Power Bowl',
    restaurant: 'Grill Theory',
    cuisine: 'Modern Afro-Fusion',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    rating: 4.7,
    match: 94,
    tags: ['High protein', 'Bold', 'Gluten-free'],
    price: '₦5,500',
    deliveryTime: '25 min',
    description: 'Tender flank steak tossed in yaji pepper, roasted coconut grains, fresh greens, and sweet ginger dressing.',
    whyItMatches: 'Delivers 44g protein with the roasted peanut-chilli profile you repeatedly order.',
  },
  {
    id: 'miso-salmon',
    name: 'Charred Miso Glazed Salmon Bowl',
    restaurant: 'Kōri Kitchen',
    cuisine: 'Japanese Modern',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    match: 92,
    tags: ['Umami', 'Light', 'Omega-3'],
    price: '₦12,500',
    deliveryTime: '30 min',
    description: 'Caramelized sweet miso salmon fillet over sushi rice, steamed sesame bok choy, and crispy nori.',
    whyItMatches: 'Perfect match for clean, umami-rich evening meals that keep you energized.',
  },
  {
    id: 'asun-goat-chops',
    name: 'Smoked Asun Peppered Goat Chops',
    restaurant: 'Boli & Chill',
    cuisine: 'Street Food Elevated',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    match: 96,
    tags: ['Spicy', 'Smoky', 'Habanero'],
    price: '₦6,200',
    deliveryTime: '24 min',
    description: 'Tender goat meat slow-charred over open coals, steeped in habanero, bell peppers, and red onions.',
    whyItMatches: 'Aligns with your top spicy preference index and weekend indulgence frequency.',
  },
  {
    id: 'double-smash-burger',
    name: 'Tastiq Reserve Double Smash Burger',
    restaurant: 'Patty & Co.',
    cuisine: 'Artisan Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    match: 91,
    tags: ['Crispy Edges', 'Caramelized', 'Savory'],
    price: '₦6,800',
    deliveryTime: '20 min',
    description: 'Two grass-fed smashed patties, sharp aged cheddar, smoked bacon jam, and house secret sauce on toasted brioche.',
    whyItMatches: 'High savory balance with smoky undertones matching your comfort filter.',
  },
];

export const AI_SUGGESTIONS = [
  { prompt: 'Craving firewood jollof with spicy grilled suya', label: 'Smoky Nigerian Feast' },
  { prompt: 'Silky pasta date night under ₦10,000 for two', label: 'Date Night Pasta' },
  { prompt: 'High protein lunch with low sodium and no nuts', label: 'Clean Post-Workout' },
  { prompt: 'Something warm and comforting within 20 minutes', label: 'Quick Comfort Craving' },
];

export const STATS = [
  { value: '45,000+', label: 'Personal taste profiles learned' },
  { value: '98.4%', label: 'Taste match accuracy rating' },
  { value: '24 mins', label: 'Average doorstep delivery' },
  { value: '4.9 ★', label: 'App store satisfaction rating' },
];

export const TESTIMONIALS = [
  {
    name: 'Amara Okafor',
    role: 'Product Designer, Lekki Phase 1',
    tasteTags: ['Smoky', 'Spicy lover', 'Plantain loyalist'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    quote:
      'Other delivery apps show me 500 identical burgers. Tastiq opens and immediately knows I want smoky firewood jollof with peppered turkey. The match score is never wrong.',
    matchScore: 99,
  },
  {
    name: 'Tobi Adeleke',
    role: 'Software Engineer, Victoria Island',
    tasteTags: ['High protein', 'Umami', 'Under ₦6,000'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    quote:
      'The AI voice assistant is incredible. I literally said "Find me something warm and high in protein from an open kitchen within 2 km" and within 3 taps it was at my gate.',
    matchScore: 97,
  },
  {
    name: 'Dr. Chidinma Eze',
    role: 'Pediatrician, Ikeja GRA',
    tasteTags: ['Gluten-free', 'Group dining host', 'Clean food'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    quote:
      'The group dining compatibility tool saved our Friday office lunches. It calculates a single compatibility score across 6 dietary preferences in 5 seconds. Game changer.',
    matchScore: 95,
  },
];

export const FAQS = [
  {
    q: 'How does Tastiq learn what I like?',
    a: 'During a 60-second onboarding quiz or natural chat, Tastiq analyzes your preferred flavor profiles (smoky, spicy, umami, creamy, sweet), dietary constraints, dining budgets, and texture preferences. As you order, rate dishes, or save favorites, Tastiq refines your personalized Taste Profile in real time.',
  },
  {
    q: 'What does the "Match Score" mean?',
    a: 'Every dish and restaurant is scored from 0% to 100% against your personal Taste Profile. When you see a 98% Match, it means ingredients, culinary techniques, flavor notes, and spice thresholds directly correlate with what you love.',
  },
  {
    q: 'Can I order delivery and book dine-in table reservations?',
    a: 'Yes! Tastiq seamlessly handles fast doorstep delivery with live courier tracking, as well as instant table reservations with time slots and party sizing at top curated partner restaurants.',
  },
  {
    q: 'How does Group Dining compatibility work?',
    a: 'Invite friends or coworkers to a Group Dining session via link. Tastiq cross-references everyone\'s taste profiles, filters out communal allergens, and surfaces spots with the highest mutual satisfaction score so no one compromises.',
  },
  {
    q: 'How fast is delivery?',
    a: 'Our dispatch network prioritizes kitchens with optimized prep times and nearby couriers. In Lagos and Abuja, the average delivery takes 24 minutes from kitchen fire to your doorstep.',
  },
];

export const LOCATIONS = [
  'Victoria Island',
  'Lekki Phase 1',
  'Ikoyi',
  'Ikeja GRA',
  'Yaba & Surulere',
  'Wuse 2, Abuja',
  'Maitama, Abuja',
  'Garki, Abuja',
];
