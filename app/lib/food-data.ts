export type FoodCard = {
  id: string;
  name: string;
  restaurant: string;
  image: string;
  price: string;
  rating: number;
  match: number;
  time: string;
  tags: string[];
  description: string;
};

export const meals: FoodCard[] = [
  { id: 'smoky-jollof', name: 'Smoky party jollof', restaurant: 'Lagos Kitchen', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', price: '₦6,500', rating: 4.8, match: 98, time: '25–35 min', tags: ['Smoky', 'Spicy'], description: 'Firewood-smoked jollof rice, grilled chicken and sweet plantain.' },
  { id: 'truffle-pasta', name: 'Truffle tagliatelle', restaurant: 'Casa Nostra', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85', price: '₦9,800', rating: 4.9, match: 95, time: '30–40 min', tags: ['Creamy', 'Vegetarian'], description: 'Silky handmade pasta with roasted mushrooms and black truffle.' },
  { id: 'suya-bowl', name: 'Suya power bowl', restaurant: 'Grill Theory', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', price: '₦7,200', rating: 4.7, match: 94, time: '20–30 min', tags: ['High protein', 'Bold'], description: 'Tender suya beef, greens, coconut rice and peanut chilli.' },
  { id: 'miso-salmon', name: 'Miso glazed salmon', restaurant: 'Kōri', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85', price: '₦12,500', rating: 4.9, match: 92, time: '35–45 min', tags: ['Umami', 'Light'], description: 'Charred miso salmon, sesame greens and fragrant steamed rice.' },
];

export const restaurants = [
  { id: 'lagos-kitchen', name: 'Lagos Kitchen', cuisine: 'Nigerian comfort food', rating: 4.8, time: '25–35 min', image: meals[0].image, price: '₦₦', match: 98 },
  { id: 'casa-nostra', name: 'Casa Nostra', cuisine: 'Modern Italian', rating: 4.9, time: '30–40 min', image: meals[1].image, price: '₦₦₦', match: 95 },
  { id: 'kori', name: 'Kōri', cuisine: 'Japanese kitchen', rating: 4.9, time: '35–45 min', image: meals[3].image, price: '₦₦₦', match: 92 },
];

export const cuisines = ['Nigerian', 'Italian', 'Japanese', 'Healthy', 'Burgers', 'Dessert'];

export const recommendationReasons = [
  'You tend to save smoky dishes with a gentle kick.',
  'This fits your preferred dinner budget and delivery time.',
  'People with a taste profile like yours rate it 4.8 on average.',
];
