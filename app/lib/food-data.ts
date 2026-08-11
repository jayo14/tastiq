export type FoodCard = {
  id: string;
  name: string;
  restaurant: string;
  image: string;
  rating: number;
  match: number;
  tags: string[];
  description: string;
};

export type RestaurantCard = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  image: string;
  price: string;
  match: number;
  /** Walking/driving distance label */
  distance: string;
  /** "Open now" | "Opens at 12:00" | "Closed today" */
  openStatus: string;
  /** Available time slots for today */
  timeSlots: string[];
  /** Max party size */
  capacity: number;
};

export const meals: FoodCard[] = [
  {
    id: 'smoky-jollof',
    name: 'Smoky party jollof',
    restaurant: 'Lagos Kitchen',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    match: 98,
    tags: ['Smoky', 'Spicy'],
    description: 'Firewood-smoked jollof rice, grilled chicken and sweet plantain.',
  },
  {
    id: 'truffle-pasta',
    name: 'Truffle tagliatelle',
    restaurant: 'Casa Nostra',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    match: 95,
    tags: ['Creamy', 'Vegetarian'],
    description: 'Silky handmade pasta with roasted mushrooms and black truffle.',
  },
  {
    id: 'suya-bowl',
    name: 'Suya power bowl',
    restaurant: 'Grill Theory',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    rating: 4.7,
    match: 94,
    tags: ['High protein', 'Bold'],
    description: 'Tender suya beef, greens, coconut rice and peanut chilli.',
  },
  {
    id: 'miso-salmon',
    name: 'Miso glazed salmon',
    restaurant: 'K\u014dri',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    match: 92,
    tags: ['Umami', 'Light'],
    description: 'Charred miso salmon, sesame greens and fragrant steamed rice.',
  },
];

export const restaurants: RestaurantCard[] = [
  {
    id: 'lagos-kitchen',
    name: 'Lagos Kitchen',
    cuisine: 'Nigerian comfort food',
    rating: 4.8,
    image: meals[0].image,
    price: '\u20a6\u20a6',
    match: 98,
    distance: '0.8 km',
    openStatus: 'Open now',
    timeSlots: ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00'],
    capacity: 8,
  },
  {
    id: 'casa-nostra',
    name: 'Casa Nostra',
    cuisine: 'Modern Italian',
    rating: 4.9,
    image: meals[1].image,
    price: '\u20a6\u20a6\u20a6',
    match: 95,
    distance: '1.2 km',
    openStatus: 'Open now',
    timeSlots: ['12:30', '13:30', '19:00', '19:30', '20:00', '21:00'],
    capacity: 6,
  },
  {
    id: 'kori',
    name: 'K\u014dri',
    cuisine: 'Japanese kitchen',
    rating: 4.9,
    image: meals[3].image,
    price: '\u20a6\u20a6\u20a6',
    match: 92,
    distance: '2.1 km',
    openStatus: 'Open now',
    timeSlots: ['12:00', '13:00', '18:30', '19:30', '20:30'],
    capacity: 4,
  },
];

export const cuisines = ['Nigerian', 'Italian', 'Japanese', 'Healthy', 'Burgers', 'Dessert'];

export const recommendationReasons = [
  'You tend to save smoky dishes with a gentle kick.',
  'This fits your preferred dining budget.',
  'People with a taste profile like yours rate it 4.8 on average.',
];
