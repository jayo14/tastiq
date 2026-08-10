import type { Cuisine, Meal, Recommendation, Restaurant, TasteProfile, User } from '@/types/models';

export const mockUser: User = { id: 'user-amara', name: 'Amara Okafor', email: 'amara@tastiq.app', createdAt: '2026-01-12T09:00:00.000Z' };
export const mockCuisines: Cuisine[] = [
  { id: 'nigerian-fusion', name: 'Nigerian / Fusion' }, { id: 'italian', name: 'Italian' }, { id: 'japanese', name: 'Japanese' }, { id: 'levantine', name: 'Levantine' },
];
export const mockTasteProfile: TasteProfile = { userId: mockUser.id, summary: 'Bold, smoky plates with medium heat and generous comfort.', matchScore: 92, updatedAt: '2026-08-10T12:00:00.000Z', preferences: [
  { id: 'smoky', label: 'Smoky', kind: 'flavour', weight: 0.92 }, { id: 'medium-spice', label: 'Medium spice', kind: 'flavour', weight: 0.88 }, { id: 'comfort', label: 'Comfort food', kind: 'occasion', weight: 0.81 }, { id: 'dinner-budget', label: 'Dinner under ₦10,000', kind: 'budget', weight: 0.75 },
] };
export const mockMeals: Meal[] = [
  { id: 'grilled-chicken-suya-bowl', restaurantId: 'bowl-and-flame', name: 'Grilled Chicken Suya Bowl', description: 'Charred chicken thigh, coconut jollof, greens, sweet plantain and roasted groundnut salsa.', imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', price: 7500, currency: 'NGN', rating: 4.8, ingredients: [{ id: 'chicken', name: 'Chicken' }, { id: 'suya-spice', name: 'Suya spice', allergens: ['peanut'] }], tags: ['Smoky', 'High protein', 'Medium spice'] },
  { id: 'ofada-beef-stew', restaurantId: 'ile-by-taste', name: 'Ofada Rice & Beef Stew', description: 'Aromatic local rice, slow-braised beef and a bright, deeply savoury ayamase sauce.', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', price: 6800, currency: 'NGN', rating: 4.7, ingredients: [{ id: 'ofada-rice', name: 'Ofada rice' }, { id: 'beef', name: 'Beef' }], tags: ['Nigerian classic', 'Rich', 'Spicy'] },
  { id: 'miso-salmon-rice', restaurantId: 'kori-kitchen', name: 'Miso Salmon Rice Bowl', description: 'Miso-glazed salmon, sesame greens, avocado and fragrant steamed rice.', imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85', price: 12500, currency: 'NGN', rating: 4.9, ingredients: [{ id: 'salmon', name: 'Salmon', allergens: ['fish'] }, { id: 'miso', name: 'Miso', allergens: ['soy'] }], tags: ['Umami', 'Light', 'High protein'] },
  { id: 'truffle-tagliatelle', restaurantId: 'casa-nostra', name: 'Truffle Tagliatelle', description: 'Silky handmade pasta with roasted mushrooms, parmesan and black truffle.', imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85', price: 9800, currency: 'NGN', rating: 4.9, ingredients: [{ id: 'pasta', name: 'Fresh pasta', allergens: ['gluten', 'egg'] }, { id: 'truffle', name: 'Black truffle' }], tags: ['Creamy', 'Vegetarian', 'Comfort food'] },
];
export const mockRestaurants: Restaurant[] = [
  { id: 'bowl-and-flame', name: 'Bowl & Flame', cuisine: mockCuisines[0], imageUrl: mockMeals[0].imageUrl, rating: 4.8, deliveryMinutes: [25, 35], address: { id: 'bowl-and-flame-address', label: 'Victoria Island', line1: '12 Adeola Odeku Street', city: 'Lagos' } },
  { id: 'ile-by-taste', name: 'Ilé by Taste', cuisine: mockCuisines[0], imageUrl: mockMeals[1].imageUrl, rating: 4.7, deliveryMinutes: [30, 40], address: { id: 'ile-address', label: 'Lekki', line1: '4 Admiralty Way', city: 'Lagos' } },
  { id: 'kori-kitchen', name: 'Kōri Kitchen', cuisine: mockCuisines[2], imageUrl: mockMeals[2].imageUrl, rating: 4.9, deliveryMinutes: [35, 45], address: { id: 'kori-address', label: 'Ikoyi', line1: '18 Awolowo Road', city: 'Lagos' } },
  { id: 'casa-nostra', name: 'Casa Nostra', cuisine: mockCuisines[1], imageUrl: mockMeals[3].imageUrl, rating: 4.9, deliveryMinutes: [30, 40], address: { id: 'casa-address', label: 'Victoria Island', line1: '6 Bishop Oluwole Street', city: 'Lagos' } },
];
export const mockRecommendations: Recommendation[] = [
  { id: 'rec-suya', meal: mockMeals[0], score: 92, reasons: ['Because you like smoky meals', 'Fits your usual dinner budget'], createdAt: '2026-08-10T12:00:00.000Z' },
  { id: 'rec-ofada', meal: mockMeals[1], score: 89, reasons: ['Similar to meals you have loved', 'Popular with people who share your taste'], createdAt: '2026-08-10T12:00:00.000Z' },
];
