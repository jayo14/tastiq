import type { Address, AppNotification, Cart, ChatMessage, Order, Recommendation, Review, TasteProfile, User } from '@/types/models';

/** Screen code depends on these contracts, never on transport details. */
export interface TastiqService {
  getUser(): Promise<User>;
  getTasteProfile(): Promise<TasteProfile>;
  getRecommendations(): Promise<Recommendation[]>;
  sendChatMessage(message: string): Promise<ChatMessage>;
  getCart(): Promise<Cart>;
  getOrders(): Promise<Order[]>;
  getLocation(): Promise<Address | null>;
  getNotifications(): Promise<AppNotification[]>;
  submitReview(review: Omit<Review, 'id' | 'createdAt'>): Promise<Review>;
}

export function createTastiqService(baseUrl: string): TastiqService {
  const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(`${baseUrl}${path}`, init);
    if (!response.ok) throw new Error(`Tastiq service request failed: ${response.status}`);
    return response.json() as Promise<T>;
  };
  return {
    getUser: () => request('/user'), getTasteProfile: () => request('/taste-profile'), getRecommendations: () => request('/recommendations'),
    sendChatMessage: (message) => request('/chat/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) }),
    getCart: () => request('/cart'), getOrders: () => request('/orders'), getLocation: () => request('/location'), getNotifications: () => request('/notifications'),
    submitReview: (review) => request('/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(review) }),
  };
}
